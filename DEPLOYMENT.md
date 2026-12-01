# BantayAni deployment runbook

## Current architecture

- Frontend: Next.js 14 static export deployed to Cloudflare Pages project
  `bantayani-web`.
- Backend: existing FastAPI application packaged as `backend/Dockerfile` and
  deployed as the Render Free Docker web service `bantayani-api`.
- Database: the approved Supabase project identified by
  `SUPABASE_URL` in the local environment; SQL connects through the
  PostgreSQL URL in `backend/.env` with TLS.
- Satellite and AI providers remain external integrations. A provider outage
  returns unavailable/error state; it must not be replaced with fabricated
  observations.

## Database deployment

Run from the repository root on a trusted machine:

```bash
DATABASE_URL='postgresql://...' ./scripts/migrate_database.sh
```

The migration files are transactional and repeatable:

- `database/migrations/001_initial_schema.sql`
- `database/migrations/002_production_security.sql`

PostGIS is enabled in the `extensions` schema. The historical Kristine seed
is optional and is classified as `historical_case_study`; it is not
scientifically validated operational data:

```bash
DATABASE_URL='postgresql://...' psql -Xv ON_ERROR_STOP=1 \
  -f database/seed.sql \
  -f database/seed_satellite.sql
```

Do not seed user accounts. Provision an administrator interactively:

```bash
cd backend
python scripts/create_admin.py --email admin@example.gov.ph
```

## Frontend deployment

```bash
cd frontend
NEXT_PUBLIC_API_URL=https://api.bantayani.cloud/api \
NEXT_PUBLIC_SHOW_DEMO_CREDENTIALS=false \
CLOUDFLARE_PAGES=1 npm run build:cloudflare
npx wrangler pages deploy out --project-name bantayani-web --branch main
```

The temporary Pages URL is `https://bantayani-web.pages.dev`.

## Backend deployment on Render Free

The root `render.yaml` defines the existing FastAPI Docker service. Render
must use the repository root as the Blueprint location and `backend` as the
service root directory. The service is configured for the Singapore region,
the Free plan, and `/api/health` health checks.

Required Render environment variables:

| Variable | Configuration |
| --- | --- |
| `PORT` | `10000` |
| `APP_ENV` | `production` |
| `APP_URL` | `https://bantayani.cloud` |
| `API_URL` | `https://api.bantayani.cloud` |
| `CORS_ORIGINS` | `https://bantayani.cloud,https://www.bantayani.cloud` |
| `VERIFY_BASE_URL` | `https://bantayani.cloud` |
| `DEEPSEEK_MODEL` | `deepseek-chat` |
| `GOOGLE_APPLICATION_CREDENTIALS` | `/etc/secrets/earth-engine-key.json` |
| `DATABASE_URL` | Secret; new Supabase PostgreSQL URL with TLS |
| `JWT_SECRET_KEY` | Secret; application signing key |
| `VERIFY_SECRET` | Secret; report verification signing key |
| `DEEPSEEK_API_KEY` | Secret; if DeepSeek is enabled |
| `OPENROUTER_API_KEY` | Secret; fallback provider key |
| `SENTINEL_HUB_CLIENT_ID` | Secret; Sentinel Hub client ID |
| `SENTINEL_HUB_CLIENT_SECRET` | Secret; Sentinel Hub client secret |

Upload the existing Earth Engine service-account JSON as a Render Secret File
named `earth-engine-key.json`. Render exposes Docker secret files at
`/etc/secrets/earth-engine-key.json`. Do not paste that JSON into Git,
`render.yaml`, a Dockerfile, or a frontend variable.

`SUPABASE_URL`, Supabase API keys, and Google Maps browser keys are not needed
by the FastAPI container. Configure browser-visible Maps keys only in the
frontend provider configuration if the map requires them.

Create the service from the Blueprint, enter the `sync: false` values in
Render's Environment panel, upload the secret file, and deploy. Render then
provides an `onrender.com` hostname for health testing before the custom domain
is attached.

## Domains

The Cloudflare zone `bantayani.cloud` is active. The Pages custom domains
`bantayani.cloud` and `www.bantayani.cloud` have been requested but remain
pending until their CNAME records are present. The current Wrangler OAuth
token has no DNS write scope.

Required DNS intent:

- Apex `bantayani.cloud` -> Cloudflare Pages project `bantayani-web`.
- `www.bantayani.cloud` -> `bantayani-web.pages.dev`, with redirect to apex.
- `api.bantayani.cloud` -> the Render `bantayani-api` web service custom domain.

Preserve unrelated records. Do not point the API hostname at the demo Worker.

## Backups and rollback

Use Supabase's project backup/PITR controls for database recovery. Before a
schema change, record the migration version and take an export from the
database dashboard or with `pg_dump` using a migration-only credential.

Rollback application code by deploying the previous Git commit to Pages and
Render. Roll back database changes with a forward migration; do not use
destructive `DROP` statements against production.

## Validation

The production validation snapshot is recorded in
`PRODUCTION_VALIDATION.md`. Re-run the real checks after every deployment.
