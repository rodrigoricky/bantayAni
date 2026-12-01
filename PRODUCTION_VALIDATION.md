# BantayAni production validation snapshot

Date: 2026-12-01 (Asia/Manila)

## Verified

- Git working tree was audited before changes; existing uncommitted user
  changes were preserved.
- New Supabase PostgreSQL connection succeeded over TLS.
- Project database was initially empty of application tables.
- PostgreSQL 17.12 and PostGIS 3.3.7 are active.
- Migrations `001_initial_schema` and `002_production_security` are recorded.
- Event, municipality, farm, satellite, assessment, job, claim, notification,
  and user tables were created.
- Spatial indexes and farm-boundary validation were verified with valid
  EPSG:4326 geometry.
- Historical Kristine rows are classified `historical_case_study`; no user
  accounts were seeded.
- Production FastAPI startup against the new database returned healthy.
- Earth Engine initialized with the configured project in the local production
  runtime test.
- Invalid login returned 401.
- A synthetic MAO login returned 200, read the event catalogue, read owned
  farms, received 403 for another municipality, created/read a synthetic farm,
  and the synthetic records were removed afterward.
- Next.js production build and Cloudflare static export succeeded.
- Cloudflare Pages project `bantayani-web` was created and deployed.
- Render Blueprint configuration was added for the existing FastAPI Docker
  service on the Free plan.
- `https://bantayani-web.pages.dev`, `/login`, and `/verify` returned 200.
- The deployed frontend bundle contains the official API URL and no
  `demo123` or localhost API fallback.
- Wrangler production Worker configuration type-checks successfully.

## Not verified until Render authorization and DNS configuration are completed

- `https://api.bantayani.cloud` serving the real FastAPI backend.
- Official apex and `www` frontend DNS resolution.
- End-to-end browser calls through the production domains.
- Production claim creation, PDF generation, QR verification, and long-running
  job persistence through the deployed host.
- Production restart/outage behavior on the deployed host.

## Remaining manual actions

1. Create/sync the Render service from `render.yaml`, enter the secret values,
   and upload `earth-engine-key.json` as a Render Secret File.
2. Add the Render custom domain `api.bantayani.cloud` and complete its DNS
   validation.
3. The current Wrangler OAuth token lacks DNS write scope, so the Pages custom
   domains remain pending until DNS records are added or permission is granted.

## Scientific/data limitations

The existing Kristine satellite values are retained as a historical product
case study and marked unvalidated. They must not be represented as official
crop-loss estimates. No Davao del Norte event was selected or fabricated.
