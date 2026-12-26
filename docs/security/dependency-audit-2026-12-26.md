# Dependency security review — 26 December 2026

Issue: https://github.com/sighmoan1/bathos/issues/143

The website registry audit reported nine findings (one high, eight moderate),
including seven Next.js advisories, an HTML parser advisory and a semver advisory.
Both Worker toolchain audits reported four affected packages (three high, one
moderate), tracing to ws and semver. These are scanner results, not evidence of
exploitation.

- Next.js 16.4.1 → 16.5.3, which includes the December security release (16.5.2).
- parse5 7.3.0 → 8.1.1 (GHSA-wp8c-jm64-5g84); the outbound Webmention parser
  uses its named `parse` API and is covered by the existing outbound tests.
- semver 7.8.5 → 7.8.6 (GHSA-rfgr-cjwv-66j6), preserving the 7.x major version.
- Both Worker toolchains override ws to 8.23.4 (GHSA-37g9-w4hg-h9qr) and semver
  to 7.8.6, preserving existing Wrangler and Miniflare versions.

The Next upgrade also refreshes its matching platform/compiler packages and
optional Sharp dependency. Bathos serves a static export; it does not deploy a
Next server or image optimizer. Worker ws/semver dependencies are development
and deployment tooling, not application code changes.

After updates, `pnpm audit --json` and both Worker `npm audit --json` checks
reported **zero findings**, with no audit suppressions. This does not constitute
a penetration test or verify account-level configuration or access controls.
The previously tracked Cloudflare MFA (#57) and OAuth scope (#59) issues are
separate from dependency updates.

References:
- https://nextjs.org/blog/december-2026-security-release
- https://github.com/vercel/next.js/releases/tag/v16.5.3
- https://github.com/advisories/GHSA-wp8c-jm64-5g84
- https://github.com/advisories/GHSA-rfgr-cjwv-66j6
- https://github.com/advisories/GHSA-37g9-w4hg-h9qr

Release validation results are recorded in the linked pull request.
