import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const file = path.resolve(process.argv[2] ?? "public/assets/demetrius-flenory-tuxedo.jpg");
const input = fs.readFileSync(file);
if (input[0] !== 0xff || input[1] !== 0xd8) throw new Error("Expected a JPEG file");
const retained = [input.subarray(0, 2)];
let offset = 2;
let scanStart = -1;
let removed = 0;
while (offset < input.length) {
  const start = offset;
  if (input[offset++] !== 0xff) throw new Error("Malformed JPEG marker");
  while (input[offset] === 0xff) offset++;
  const marker = input[offset++];
  if (marker === 0xda) {
    const length = input.readUInt16BE(offset);
    const end = offset + length;
    if (end > input.length) throw new Error("Truncated JPEG scan header");
    retained.push(input.subarray(start, end));
    scanStart = end;
    break;
  }
  if (marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
    retained.push(input.subarray(start, offset));
    continue;
  }
  const length = input.readUInt16BE(offset);
  if (length < 2) throw new Error("Invalid JPEG segment length");
  const end = offset + length;
  if (end > input.length) throw new Error("Truncated JPEG segment");
  const payload = input.subarray(offset + 2, end);
  const keepJfif = marker === 0xe0 && (payload.subarray(0, 5).toString("ascii") === "JFIF\0" || payload.subarray(0, 5).toString("ascii") === "JFXX\0");
  const keepIcc = marker === 0xe2 && payload.subarray(0, 12).toString("ascii") === "ICC_PROFILE\0";
  const keepAdobe = marker === 0xee && payload.subarray(0, 5).toString("ascii") === "Adobe";
  const metadataSegment = marker === 0xfe || (marker >= 0xe0 && marker <= 0xef && !keepJfif && !keepIcc && !keepAdobe);
  if (metadataSegment) removed++;
  else retained.push(input.subarray(start, end));
  offset = end;
}
if (scanStart < 0) throw new Error("JPEG scan not found");
const scan = input.subarray(scanStart);
const cleaned = Buffer.concat([...retained, scan]);
const hash = bytes => crypto.createHash("sha256").update(bytes).digest("hex");
if (hash(scan) !== hash(cleaned.subarray(cleaned.length - scan.length))) throw new Error("JPEG image data changed");
const temp = file + ".clean";
fs.writeFileSync(temp, cleaned);
fs.renameSync(temp, file);
console.log(`Removed ${removed} metadata segment(s); preserved compressed image data SHA-256 ${hash(scan)}.`);
