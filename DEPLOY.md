# Paper Crane Wellness — Deployment Guide

This site is deployed to **Cloudflare Pages** as a single-file static SPA
(`dist/index.html` + `og-image.png`). Two deployment methods are supported:

1. **Automatic** — GitHub Actions triggers on push to `main`
2. **Manual** — using the `wrangler` CLI locally

## Prerequisites

- Node.js 22+ (Vite 7 requirement; 20.19+ also works)
- Wrangler CLI (via `npx wrangler`, or `npm install -g wrangler`)
- Cloudflare account with Pages access
- GitHub repository with a `CLOUDFLARE_API_TOKEN` secret (automatic deploys)

## Build

```bash
npm ci          # install exact lockfile dependencies
npm run build   # → dist/ (single self-contained index.html + og-image.png)
npx tsc --noEmit   # type check
```

The build inlines all JS, CSS, and images into one `dist/index.html`
(~1 MB, ~590 KB gzipped). `public/og-image.png` is copied alongside.

## Automatic deployment (GitHub Actions)

When a commit is pushed to `main`, `.github/workflows/deploy.yml`:

1. Checks out the code
2. Sets up Node 22 and runs `npm ci`
3. Builds the SPA (`npm run build` → `dist/`)
4. Deploys `dist/` to the `papercranewellness` Pages project on branch
   `main` using the `CLOUDFLARE_API_TOKEN` secret, attaching the commit
   hash and message

### Manual trigger

Go to **Actions** → **Deploy to Cloudflare Pages** → **Run workflow**.

## Manual deployment (local)

```bash
npm run build

npx wrangler pages deploy dist \
  --project-name papercranewellness \
  --branch main \
  --commit-hash $(git rev-parse --short HEAD) \
  --commit-message "$(git log -1 --pretty=%s)"
```

### Verify

```bash
# site serves the SPA shell
curl -s -o /dev/null -w "%{http_code} %{size_download}\n" \
  https://papercranewellness.pages.dev/

# broad QA sweep (routes, errors, overflow, fonts, SEO head, assets)
node scripts/prod-qa.mjs

# live SimplePractice widget suite against production
BASE_URL=https://papercranewellness.pages.dev npm test
```

## Content CMS (Cloudflare Worker + D1)

The site's editable content (announcement bar, FAQ, contact details) is
served by a separate **Worker** (`papercrane-cms`) backed by a **D1**
database (`papercrane-content`). It is deployed and updated independently
of the Pages site.

- Worker URL: `https://papercrane-cms.vqh9mnrdbp.workers.dev`
- Local worker config: `cms/wrangler.toml`

### Deploying the worker (or after changes to `cms/worker.ts`)

```bash
cd cms
npx wrangler deploy                # pushes the worker, keeps the D1 binding
cd ..
```

### Provisioning (first time only)

```bash
# 1. Create the D1 database
npx wrangler d1 create papercrane-content
# → note the database_id, put it in cms/wrangler.toml under [[d1_databases]]

# 2. Apply the schema + seed data
npx wrangler d1 execute papercrane-content \
  --remote --file cms/schema.sql
npx wrangler d1 execute papercrane-content \
  --remote --file cms/seed.sql

# 3. Set the admin token secret on the worker (generate a 48-char hex value)
cd cms && npx wrangler secret put CMS_ADMIN_TOKEN
```

Put the same token in the local, gitignored `.env.cms` as
`CMS_ADMIN_TOKEN=...` so the admin UI and the Playwright round-trip test
can use it.

### Rotating the admin token

```bash
cd cms && npx wrangler secret put CMS_ADMIN_TOKEN   # paste the new value
cd ..   # and update .env.cms with the same value
```

### Restoring content from an export

```bash
npx wrangler d1 export papercrane-content --remote --output cms/content-backup.json
# ...re-apply schema + backup as needed...
npx wrangler d1 execute papercrane-content --remote --file <restore.sql>
```

### Verifying the CMS

```bash
curl -s https://papercrane-cms.vqh9mnrdbp.workers.dev/api/health
curl -s https://papercrane-cms.vqh9mnrdbp.workers.dev/api/content | head -c 300
BASE_URL=https://papercranewellness.pages.dev npm test   # includes cms.spec.ts
```

Note: the SPA reads `VITE_CMS_API` at build time to know the worker URL
(defaults to the production worker above). Changing the worker URL
requires a rebuild of the SPA.

## Configuration

### wrangler.toml

```toml
name = "papercranewellness"
compatibility_date = "2024-01-01"

[pages]
production_branch = "main"

[build]
command = "npm ci && npm run build"
pages_build_output_dir = "dist"
```

The `[build]` section is used by Cloudflare Pages CI builds; the GitHub
Actions workflow runs the same steps itself and deploys the local `dist/`.

### GitHub secrets

The workflow needs **one** repository secret:

- `CLOUDFLARE_API_TOKEN` — a fine-grained Cloudflare API token with the
  **"Edit Cloudflare Pages"** permission.

Create it once (dashboard only — it cannot be minted via API/CLI):

1. Cloudflare dashboard → **My Profile → API Tokens → Create Token**
2. Use the **"Edit Cloudflare Pages"** template
3. Choose the account that owns the `papercranewellness` Pages project
   (`f94ced49d897e59303c8e1f292985182`)
4. Copy the token → GitHub repo → **Settings → Secrets and variables →
   Actions** → new secret `CLOUDFLARE_API_TOKEN`

> ⚠️ **Known issue (2026-08-16):** this secret was never set, so
> push-triggered deploys fail with
> `The 'CLOUDFLARE_API_TOKEN' environment variable is required but was not set`
> — the site keeps serving the last local deploy until it is set. Until then,
> deploy locally (see *Manual deployment*); that is what has been in use.

## URLs

| Environment | URL |
|-------------|-----|
| Production (Pages) | https://papercranewellness.pages.dev |
| Custom domain (apex) | https://papercranewellness.com — **live since 2026-12-06** |
| Custom domain (www) | https://www.papercranewellness.com — **live since 2026-12-06** |
| Preview deployments | https://\<deployment-id\>.papercranewellness.pages.dev |

### Custom domains (live since 2026-12-06)

Both `papercranewellness.com` (apex) and `www.papercranewellness.com` are
attached to the Pages project; Cloudflare provisions the certificates
automatically (Google Trust Services, ~90-day lifetimes, renewed by Pages).
Routing is hash-based, so no rewrite rules are needed on any host. Legacy
file URLs 301-redirect to the matching hash routes (e.g.
`/faq.html` → `https://papercranewellness.com/#/faq`).

The zone's nameservers were moved off Squarespace to Cloudflare on
2026-12-06 (`amy.ns.cloudflare.com` + `dakota.ns.cloudflare.com`).
DNS record inventory for the zone:

| Type | Name | Value | Proxy |
|------|------|-------|-------|
| CNAME | `papercranewellness.com` (apex) | `papercranewellness.pages.dev` | Proxied (Cloudflare flattens the apex CNAME to A records — a `CNAME` query on the apex returning NODATA is expected) |
| CNAME | `www.papercranewellness.com` | `papercranewellness.pages.dev` | Proxied |
| MX ×5 | `papercranewellness.com` | Google Workspace (`aspmx.l.google.com` prio 1, `alt1/alt2` prio 5, `alt3/alt4` prio 10) | — |
| TXT | `papercranewellness.com` | `google-site-verification=…` (see zone) | — |
| TXT | `papercranewellness.com` | `v=spf1 include:_spf.google.com ~all` (SPF) | — |

Do not delete or retype the MX/TXT records — they carry the client's
Google Workspace email. Email was verified unaffected by the cutover
(all 5 MX records answer authoritatively from the Cloudflare nameservers).

## Troubleshooting

### Build fails on CI

1. Check the Actions run logs — the build step output shows the Vite error.
2. `npm ci` fails only if `package.json`/`package-lock.json` are out of sync;
   run `npm install` locally to refresh the lockfile and commit both.

### Deployment not triggering

1. Confirm the push reached `main` (the only branch with automatic deploys).
2. Check the Actions tab for a failed/skipped run.
3. Verify `CLOUDFLARE_API_TOKEN` still exists and has Pages write access.

### Old content still served

1. Cloudflare Pages serves immutable assets by deployment; hard-refresh
   (the single-file build name never changes, so verify with
   `curl -s https://papercranewellness.pages.dev/ | wc -c` and compare to
   the local `dist/index.html` size).
2. For the custom domain, confirm DNS switched over and your browser isn't
   caching the old origin (check response headers with `curl -sI`).

### SimplePractice modals don't open in QA

1. The suite and `prod-qa.mjs` require live network access to
   `simplepractice.com`; headless runs with blocked egress will fail.
2. Check the scope/app IDs in `index.html` still match the SP account
   (see the "To update scope/app IDs" note in `README.md`).
3. SP's own console noise (render-mode rehydrate warnings) is expected and
   filtered — only site-origin errors should fail the suite.

### Custom domain stuck on "CNAME record not set"

Learned during the 2026-12-06 cutover:

1. **A stale attachment caches the error.** If a domain was attached
   *before* its CNAME existed in the zone, Pages can keep reporting
   "CNAME record not set" forever even after the record is added. Fix:
   delete the attachment and re-add it. Note the API endpoint takes the
   **hostname**, not the attachment UUID:
   `DELETE /accounts/<account>/pages/projects/<project>/domains/<hostname>`.
2. **The zone must be Active before validation finishes.** After a
   nameserver switch the zone can stay `pending` for 1–3 hours (this
   cutover: ~2h48m) while the site already resolves via the Cloudflare
   nameservers. Validation completed within ~10 minutes of the zone
   going active.
3. **Validate DNS-only, then proxy.** Attach with the CNAMEs set to
   DNS-only; once the domain shows `active`, flip `proxied` on (PATCH the
   DNS record). Enabling the proxy before validation can re-trigger
   "CNAME record not set".
4. The attachment's real error lives in `verification_data.error_message`
   (a string), not an `errors` list — check that field when debugging.
