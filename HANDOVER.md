# NOVA Building Solutions: project handover for Hermes Agent
Prepared 28 December 2026 (Australia/Perth). Contains no passwords or tokens.

## 0. Read first
1. **Customer data:** the public list of enquiries was removed on 28 December 2026. Do not add any route that returns enquiries without authentication. Read them from D1 instead.
2. **No enquiry notifications:** submissions are only saved to the D1 `enquiries` table. Nobody is emailed. Until this exists, check the table regularly.
3. **The live site is behind the code** (section 5).
4. **Never publish to Cloudflare without the owner's explicit instruction.**
5. The GitHub repository is **public**. Never commit secrets or customer data.

## 1. Client and owner preferences
- Business: NOVA BUILDING SOLUTIONS PTY LTD, ACN 702 355 833, Perth, Western Australia. Residential building, renovation and landscaping.
- Domain: www.novabuildingsolutions.com.au
- Contacts: Yash 0414 500 006, Harsh 0426 058 700, info@novabuildingsolutions.com.au. Show Yash and Harsh equally.
- Footer's last line, centred: "This website is designed and maintained by Midland Computers", linking to https://www.midlandcomputers.com.au in a new window.
- After every update: push to GitHub and give the update commands.
- Fonts: the saved preference says Helvetica everywhere. The later request was to avoid Arial and use other fonts, so the site now uses Plus Jakarta Sans with DM Sans as fallback (Windows shows Arial for Helvetica).
- Style: "Warm Limestone After Dark". Dark is the default, light mode must stay, and it must work on iPhone, Android and tablets.

## 2. Code
- Repository: https://github.com/imuneeshkumar/nova-building-solutions (branch `main`)
- pnpm workspace, Node 24, TypeScript. Use pnpm only.

| Path | Contents |
|---|---|
| `artifacts/nova-web` | React + Vite site. Pages in `src/pages`, header/footer/quote form in `src/components/Site.tsx`, styles in `src/index.css`, images in `public/images` |
| `artifacts/api-server` | Express 5 API for Replit development; seed data in `src/lib/seed.ts` |
| `lib/db` | Drizzle + PostgreSQL schema (development) |
| `lib/api-spec/openapi.yaml` | API contract; generates `lib/api-client-react` and `lib/api-zod` |
| `cloudflare/` | Production Worker (`worker.js`) and `wrangler.jsonc` |
| `artifacts/mockup-sandbox` | Design mockups only, not part of the site |
| `exports/social-media` | Social images; rebuild with `bash exports/social-media/make.sh` |

Routes: `/`, `/services`, `/services/:slug` (10 trades), `/blog`, `/blog/:slug`, `/contact`.
API: `/api/healthz`, `/api/services[/:slug]`, `/api/projects[/:slug]`, `/api/enquiries` (POST only).

**The API exists twice.** Express serves development and `cloudflare/worker.js` (hand-written) serves production. Change both.

## 3. Run and check
**Works on Windows too (laptop Hermes, 28 Dec 2026):** win32-x64 platform binaries are allowed in `pnpm-workspace.yaml` overrides; `pnpm install && pnpm run typecheck` and the nova-web production build all pass on Windows 11 with pnpm 12. GitHub access on the laptop is the `gh` CLI (account imuneeshkumar).
```bash
pnpm install
pnpm run typecheck
pnpm --filter @workspace/api-spec run codegen   # after editing openapi.yaml
pnpm --filter @workspace/db run push            # development database only
pnpm --filter @workspace/api-server run dev     # needs DATABASE_URL and PORT
PORT=18228 BASE_PATH=/ pnpm --filter @workspace/nova-web run dev
```
On Replit, the configured workflows run these, and `/api` is routed to the API server. Outside Replit, the Vite config has no `/api` proxy, so you must add one. There is no automated test suite. `replit.md` is still a template.

## 4. Production (Cloudflare)
| Item | Value |
|---|---|
| Account | Muneesh Kumar, `2c440c210b9c074b6fc78bd87125176b` |
| Zone | novabuildingsolutions.com.au, `7d2be90065b743b474c46d99ac0dc005` |
| Worker | `nova-building-solutions` (static assets + `/api/*`, SPA fallback) |
| D1 database | `nova-building-solutions-db`, `67b59b7c-d420-4a50-8d23-3243daa30b4f`, Oceania |
| Bindings | `DB` (D1), `ASSETS` |
| Custom domains | apex and www |

- D1 on 28 Dec: 10 services, 4 projects.
- D1 is separate from the development database. It was created and seeded by one-off API calls, and no migration or D1 seed file is in the repository. Back it up first:
  `npx wrangler d1 export nova-building-solutions-db --remote --output nova-d1.sql --config cloudflare/wrangler.jsonc`
  Keep that file out of Git; it can contain customer details.
- D1 columns are snake_case. `sub_services` and `trades_used` are JSON text; `featured` is 0 or 1.
- DNS also has Google Workspace mail records (MX, DKIM, TXT) and DMARC. Do not remove them. Mail delivery was not tested.
- The earlier apex and www A records (103.42.108.46) were deleted when the Worker domains were attached.

## 5. Publishing and current state
Only with the owner's approval:
```bash
git pull origin main
pnpm install
PORT=18228 BASE_PATH=/ pnpm --filter @workspace/nova-web run build
npx wrangler deploy --config cloudflare/wrangler.jsonc
```
**The Wrangler route is TESTED and working (28 Dec 2026, laptop Hermes):** `pnpm dlx wrangler login` OAuth completed on the laptop (Workers/D1/Pages scopes), deploys succeed. `workers_dev: false` is set in wrangler.jsonc so deploys do not expose a duplicate *.workers.dev URL. D1 read/write via `pnpm dlx wrangler d1 execute ... --remote` also verified. The cloudflare_mcp connector in Hermes remains as an API fallback. **Replit is no longer needed for anything.**
A D1 backup exists at `Documents\nova-d1-backup-2026-12-28.sql` (outside Git — contains customer PII).

The live site is current with repo commit `513dc35` (deployed 28 Dec 2026, laptop Hermes, version `faff0528`, with the owner's explicit approval). That deploy published everything previously listed as pending: the 5-image auto-scrolling hero, the new fonts (Plus Jakarta Sans + DM Sans), the larger footer company/ACN text, the larger contact phone numbers, and the footer Facebook link.

After publishing, check the home page on a phone, `/blog`, a service page, `/api/healthz` and one test enquiry (then delete it).

## 6. Open work
1. Add email notification for new enquiries.
2. ~~Publish the unpublished changes~~ (DONE 28 Dec evening — live site matches `main`).
3. ~~Favicon~~ (DONE 28 Dec — real brand mark, N + gold roof on dark tile; files in `public/`, links in index.html; the mobile drawer also links Facebook now).
4. Project Blog redesign: three mockups exist in `artifacts/mockup-sandbox/src/components/mockups/nova-blog/` (Editorial Magazine, Architectural Portfolio, Split Case Dossier). The owner has not chosen.
5. Blog stories (Applecross, Cottesloe, Subiaco, Claremont) were written as sample content. Confirm they are real jobs, or replace or remove them.
6. Website photos are not confirmed NOVA jobs (at least the bathroom is AI-generated). Get real photos.
7. No sitemap: ~~`/sitemap.xml` returns the app's HTML.~~ DONE 28 Dec — the Worker generates `/sitemap.xml` from D1 (always current); robots.txt points to it.
7a. Search Console: not yet set up — owner to verify the property (the Workspace domain verification may already cover it), then submit the sitemap.
8. Optional, discussed only: password-protected blog admin with R2 photo uploads.
9. Google Business Profile link (footer + mobile drawer, like Facebook/Instagram) once Google finishes verification — Instagram (@novabuildingperth) went live 28 Dec.
10. Facebook advertising action plan agreed 28 Dec (not yet built): enquiry email notifications, privacy page, honeypot, /thank-you page, Meta Pixel + Conversions API via the Worker, UTM capture, per-service ad sets deep-linking to /contact?service=…

## 6a. Security state (28 Dec 2026)
- Analytics: Google Tag Manager container **GTM-PBR52STP** embedded in index.html (proper GTM snippet, not the gtag paste). CSP allows googletagmanager + google-analytics + facebook/connect.facebook.net endpoints in BOTH `public/_headers` and worker.js SECURITY_HEADERS (Meta Pixel via GTM will pass when added).
- Zone: Always Use HTTPS **on**, min TLS **1.2**; HTTP now redirects to HTTPS.
- HSTS 6 months — set by the Worker + `public/_headers` (the zone-level HSTS API patch would not apply via the connector; the header has the same effect).
- Security headers on every response: CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy. Static assets get them from `_headers` (because `run_worker_first` only covers `/api/*`); `/api/*` gets them from `json()` in the Worker.
- DMARC: `p=quarantine; rua=mailto:info@novabuildingsolutions.com.au; pct=25` — ramped; raise pct toward 100 once email sending is confirmed clean, then consider p=reject. Reports land in the info@ mailbox.
- Enquiry POST has length caps (400 on oversized fields). GET enquiries stays removed.
- Bots: robots.txt allows everything — owner policy, bots may scan for AI training. Do not enable AI-bot blocking.
- Repo audited: no secrets tracked, React renders D1 text safely (no dangerouslySetInnerHTML on data).

## 7. Credentials for Hermes
No secret values are in this file. Create new ones for Hermes and put them in its secret store, not in this file or Git.

| Needed for | What to create |
|---|---|
| Code | GitHub fine-grained token for `imuneeshkumar/nova-building-solutions` only, with Contents read and write (github.com, Settings, Developer settings) |
| Publishing and database | Cloudflare API token from the "Edit Cloudflare Workers" template, plus Account D1 Edit, limited to this account and zone (dash.cloudflare.com, My Profile, API Tokens). Set it as `CLOUDFLARE_API_TOKEN`, with `CLOUDFLARE_ACCOUNT_ID` from section 4 |
| Local development only | `DATABASE_URL` for Hermes's own PostgreSQL database, and `PORT` |

The website needs no other secrets. The Replit project has a `SESSION_SECRET`, but no API or Worker code reads it.
