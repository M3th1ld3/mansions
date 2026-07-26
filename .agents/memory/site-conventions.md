---
name: Site conventions
description: Durable decisions for the Mansions of the Moon Next.js site (SEO, email capture, RPC proxy)
---

- Production URL is `https://mansions.replit.app` — hardcoded as `metadataBase` in `app/layout.tsx`. If a custom domain is added, update it there.
- Canonicals are set per-page (layout-level canonical was rejected in review: it made every route canonicalize to `/`). **Why:** layout metadata cascades to all routes.
- Email capture writes to the `newsletter_signups` table (built-in Postgres) via `/api/subscribe`, with a `source` column tagging where the signup came from (footer vs. per-mansion page). Endpoint has in-memory rate limiting + honeypot field `website`.
- Blockchain reads go through the `/api/rpc` proxy (server-side `RPC_URL` secret) so no RPC key is exposed client-side; wallets still need public RPC URLs for `addEthereumChain`.
- Data note: `data/nfts.ts` ids run 1–27 but names run "Mansions #02"–"#28"; routes use the numeric id, not the name.
