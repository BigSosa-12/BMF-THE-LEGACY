# BMF THE LEGACY — Build, Security Audit, and Validation Report

**Date:** December 9, 2026 (America/Detroit)
**Repository:** BigSosa-12/BMF-THE-LEGACY (public)
**Audited history:** all reachable commits through c2519b8
**Cloudflare project:** bmf-the-legacy
**Production URL:** https://bmf-the-legacy.pages.dev/
**Latest source commit:** c2519b8
**Status:** Public static proposal site deployed; visual desktop check passed after repairing a stray markup artifact.

## Delivered site

- Built the cinematic black-and-gold responsive proposal site in public/index.html and public/style.css.
- Included the user-provided tuxedo portrait, used as-is, and retained the approved premium direction.
- Added the five gateways: entrepreneur network, business showcase, partnership center, Presidential Auto Care, and The Legacy Collection.
- Added B's Supa Clean Cars LLC as presenter and linked the Google Business listing supplied by the owner.
- Presented Presidential Auto Care as a proposal, not an existing service arrangement.
- Added concept visuals for the plaque, membership card, scroll, presentation box, Detroit skyline, and two matching SUVs. These are CSS illustrations; no external stock imagery is loaded.
- Added independent-project, privacy, terms, content-submission, moderation, and contact disclosures.
- The page currently accepts no applications, payments, messages, registrations, or booking requests. No backend or authentication is implemented, and the page says so.

## Public launch and indexing

- GitHub visibility was confirmed as PUBLIC.
- The production URL https://bmf-the-legacy.pages.dev/ is publicly reachable without Cloudflare Access. The unique per-deployment URL remains behind the previously configured Cloudflare Access policy; the production URL is the public handoff.
- Search indexing is disabled with a noindex,nofollow meta tag and an X-Robots-Tag response header.
- Wrangler deployed the corrected production build; the new deployment URL is https://6397b29a.bmf-the-legacy.pages.dev/ (this unique alias is Access-gated).

## Security and content audit

- Added scripts/audit-public-release.mjs to inspect reachable Git history for private keys, common cloud/GitHub/payment credentials, credential assignments, email addresses, and phone numbers without printing matched values.
- Re-ran the audit across 45 reachable Git objects after the corrected deployment commit. No credential or contact-data patterns were found.
- GitHub Secret Scanning is disabled for this repository; the repository history audit was run locally instead.
- Reviewed tracked files and reachable project history. No environment files, Wrangler state, private configuration, or external photo downloads are tracked.
- The only raster asset is the clean portrait provided in the project materials. No external stock imagery or generated portrait is used.
- The original historical image blob contained EXIF capture-date and comment fields, but no GPS, email, phone, or credential pattern. The current site asset has been losslessly stripped of EXIF/XMP/comment metadata; the compressed image data checksum was preserved. The older Git blob remains available in the public commit history.
- The portrait was supplied and approved by the project owner. The image's copyright owner is not independently verified.
- The project intentionally identifies Brian Dodd-Battle Jr. and B's Supa Clean Cars LLC as presenter, and links to the owner-supplied public business listing.

## Tests performed

- Existing static validation passed: 16 unique IDs, 26 links, five gateways, two local resources, no forms, responsive/reduced-motion rules, and security-header directives.
- node --check public/app.js passed.
- git diff --check passed.
- Live production checks after deployment: homepage HTTP 200; X-Robots-Tag is `noindex, nofollow, noarchive`; meta noindex present; CSS, JavaScript and portrait each return HTTP 200; stray markup artifact absent.
- Security response headers observed on production include no-store, Content-Security-Policy, X-Frame-Options DENY, Permissions-Policy, Referrer-Policy, and nosniff.
- Visually inspected the live homepage in desktop browser, found a literal markup artifact, repaired it in c2519b8, redeployed, and confirmed it is gone. The project validator checks responsive/reduced-motion CSS rules, but an actual iPhone/mobile viewport was not available for visual device testing in this session.

## Remaining functionality

- No D1 database, Worker/API, schema migrations, authentication/session system, roles, or server-side authorization exists yet.
- Entrepreneur/business submissions, moderation queues, partnership inquiry tracking, booking/membership workflows, communications, founder dashboard, and audit-log UI remain unimplemented.
- Full sourced biography, verified credentials, and historical image-rights review remain outstanding.
- Before those workflows open, implement and test privacy/data-retention and deletion controls, rate limiting, validation, server-side authorization, and audit logging.

## Visual restoration update — December 10, 2026

- Updated the hero description to the requested operational platform statement and changed the two calls to action to “Discover Entrepreneurs” and “Join the Network.” The join action currently leads to the access-status disclosure because secure registration is not implemented.
- Replaced the CSS-drawn SUV shapes with two equally sized uses of the owner-supplied, cropped black SUV photograph; the second is mirrored for a symmetrical composition. Both images are responsive and use the original photo as a visual reference.
- The provided SUV photo cannot verify its model year or trim. The visual direction is identified as a 2027 Cadillac Escalade Platinum Sport based on Cadillac’s official 2027 lineup description; the website explicitly says the photo’s year and trim are unverified. Official source: https://www.cadillac.com/suvs/escalade.
- Replaced all four CSS-drawn Legacy Collection objects with individual photorealistic concept render files. They are labeled as design concepts; no product availability or endorsement is implied.
- Replaced the historical placeholder and prominent DOJ call-to-action with a concise editorial summary and expandable citations to DEA, AP and STARZ. The STARZ drama is explicitly distinguished from verified history. No archival portraits were added because usage rights for available historical photographs were not verified.
- The user-approved original tuxedo JPG remains unchanged. A conservative 2x denoise/upscale test was compared against it; enlargement did not recover detail, so the derivative was not used.
- Added responsive styling that removes the tall blank auto-care region and keeps both photographs fully visible at phone and desktop widths. Existing CSS illustration rules remain dormant in the stylesheet but are hidden; the visible auto-care vehicle markup uses only the supplied photographic asset.

### Checks completed for this update

- node scripts/validate.mjs: passed (16 unique IDs, 27 links, 8 local image assets, five gateways, no data-collecting forms).
- node --check public/app.js: passed.
- git diff --check: passed.
- The static validator does not exercise browser layout, forms, D1, authentication, authorization or administrative workflows. Visual viewport inspection is required after the updated deployment.
- This update does not implement the missing D1/API/authentication stack. Applications, booking intake, member sign-in and founder administration remain unavailable and are disclosed as such.

## Licensed skyline and map update — December 10, 2026

- Replaced the abstract CSS skyline with a real Detroit River night skyline photograph by KOCHESSE80, licensed CC BY-SA 4.0. The production WebP is a resized and color-adjusted derivative; the site includes the required creator, source, license, and modification credit.
- Replaced the incorrect Michigan outline with the Lower Peninsula silhouette icon by Pinhead Map Icons from Wikimedia Commons, CC0. The site links to the source.
- Repositioned the title, meta description, and hero eyebrow around the entrepreneurship platform. The footer and About disclosure retain the independent-project and no-endorsement statement. Service/partnership disclosures remain clear where the relationship is only proposed.
- Source review: DEA records describe the documented Detroit origins and legal outcomes; AP reports the 2024 residential reentry transfer and the then-projected sentence completion date; STARZ provides the series and cast information. The page does not treat television dramatizations as verified history and avoids unverified current-status claims.

The project remains non-indexed with no public forms or account access. Full directory, submissions, booking, D1 persistence, sign-in and founder administration still require implementation and security review.
