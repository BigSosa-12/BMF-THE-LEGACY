import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const objects = execFileSync("git", ["rev-list", "--objects", "--all"], { encoding: "utf8" })
  .trim().split(/\r?\n/).filter(Boolean).map(line => {
    const [oid, ...parts] = line.split(" ");
    return { oid, path: parts.join(" ") || "(unnamed object)" };
  });
const secretRules = [
  ["private-key", /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/],
  ["aws-key", /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/],
  ["github-token", /\b(?:gh[pousr]_[A-Za-z0-9_]{30,}|github_pat_[A-Za-z0-9_]{20,})\b/],
  ["stripe-secret", /\b(?:sk|rk)_(?:live|test)_[A-Za-z0-9]{16,}\b/],
  ["stripe-webhook-secret", /\bwhsec_[A-Za-z0-9]{16,}\b/],
  ["credential-assignment", /\b(?:CLOUDFLARE_API_TOKEN|CF_API_TOKEN|api[_-]?token|access[_-]?token|secret[_-]?key|password)\b\s*[:=]\s*["']?[A-Za-z0-9_./+=-]{12,}/i]
];
const personalRules = [
  ["email-address", /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i],
  ["phone-number", /(?:\+?1[-.\s]?)?(?:\(\d{3}\)|\d{3})[-.\s]?\d{3}[-.\s]?\d{4}/]
];
const findings = [];
const seen = new Set();
for (const item of objects) {
  if (seen.has(item.oid)) continue;
  seen.add(item.oid);
  const kind = execFileSync("git", ["cat-file", "-t", item.oid], { encoding: "utf8" }).trim();
  if (kind !== "blob" || item.path.endsWith("audit-public-release.mjs")) continue;
  const bytes = execFileSync("git", ["cat-file", "blob", item.oid], { maxBuffer: 32 * 1024 * 1024 });
  if (bytes.includes(0)) continue;
  const content = bytes.toString("utf8");
  for (const [label, regex] of secretRules) if (regex.test(content)) findings.push({ type: "secret", label, path: item.path });
  for (const [label, regex] of personalRules) if (regex.test(content)) findings.push({ type: "personal-data", label, path: item.path });
}
const unique = [...new Map(findings.map(f => [JSON.stringify(f), f])).values()];
console.log(`Scanned ${seen.size} reachable Git objects across all refs.`);
if (unique.length) {
  for (const f of unique) console.log(`FINDING ${f.type}: ${f.label} in ${f.path}`);
  process.exitCode = 1;
} else {
  console.log("No credential or contact-data patterns found in reachable text history.");
}
console.log("Image provenance must be reviewed separately; this script never prints matched values.");
