# Martin & Lisa wedding website — Cloudflare Worker package

This repository is structured for a Cloudflare Worker with static assets and a D1 database.

## Repository structure
- `worker.js` — API router and static-asset fallback
- `wrangler.toml` — Worker, static asset and D1 configuration
- `public/` — website files served to visitors
- `functions/` — API handlers and shared authentication code (not publicly served)
- `migrations/` — D1 schema migrations

## Cloudflare deployment settings
- Build command: leave empty (or use `exit 0` if the dashboard requires a command)
- Deploy command: `npx wrangler deploy`
- Root directory: `/` (repository root)

## Required Worker secrets
Set these in the Worker settings as encrypted secrets:
- `ADMIN_PASSWORD` — choose a strong, unique admin password
- `ADMIN_SESSION_SECRET` — a separate long random secret, not the admin password

Do not put either secret in this repository or in `wrangler.toml`.

## D1
The existing D1 binding is configured as `DB` in `wrangler.toml`. Apply the SQL files in `migrations/` to the existing database, in numeric order, if they have not already been applied:
1. `0001_create_rsvps.sql`
2. `0002_guest_management.sql`

Do not apply a migration twice if its tables/columns already exist. Check the D1 migration history or database schema first.

## Domain
After a successful deployment, attach `lisamartin2027.com` to the Worker through Cloudflare's Domains & Routes settings. Confirm DNS and HTTPS are active before sharing the address.
