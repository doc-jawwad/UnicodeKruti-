# UnicodeKruti Cloudflare Free recovery

Production: https://unicodekruti.com/ — Cloudflare Worker `unicodekruti-recovery`, static assets only. Existing URL structure and analytics IDs preserved. Preview hostname is noindex. HTTPS enforcement and www redirect live in the Cloudflare zone, not in the asset build.

## Repeatable release procedure

1. Run the Cloudflare static export GitHub Actions workflow on the intended commit. The workflow uses Node 24, installs the lockfile and builds an isolated Next.js static export. It verifies all 18 canonical pages, robots.txt, the 12-URL sitemap and 404 page.
2. Download the `unicodekruti-static` artifact from that exact successful run into an empty `out/` directory in a checkout of the same commit. The artifact already includes generated Cloudflare `_headers` and `_redirects`.
3. Check account and worker identity using authenticated Wrangler (`npx --yes wrangler@4.147.0 whoami`). Do not print or store credentials.
4. Preview the candidate locally or on a separate approved noindex staging deployment. Test all converters, links, sitemap, legacy redirects, static downloads and service worker behavior before production.
5. With owner approval, deploy the verified artifact using `npx --yes wrangler@4.147.0 deploy --config wrangler.recovery.jsonc` from the repository root. This config explicitly preserves the apex custom domain; do not add other domains or enable paid products.
6. Verify production TLS, 18 canonical pages, 53 legacy redirect checks, robots, sitemap, analytics, eight converters and TXT download. Preserve existing Cloudflare DNS and GSC verification.

Do not use an unreviewed automatic production deployment. CI is credential-free. Authenticated deployment remains a separate release step; no Cloudflare token is stored in this repository. Before enabling unattended deployment, configure narrowly scoped credentials and a protected deployment environment, and verify the first run.

Rollback: use the prior successful Cloudflare Worker version, not the disabled Vercel site; do not modify DNS.
