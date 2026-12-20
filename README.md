# Martin & Lisa — Wedding website v3

## Included
- Existing multilingual wedding website and visual assets.
- Zola registry: https://www.zola.com/registry/martinandlisa2027
- Secure personal invitations using random 192-bit tokens (`/?invite=...`).
- Server-side invitation validation and maximum-attendee enforcement.
- One updatable RSVP per invitation household.
- Private administration at `/admin/`, with invitation creation, link copying, response overview, CSV export and deletion.
- Cloudflare Pages Functions and D1 storage.

## Deploy to Cloudflare Pages

1. Register `lisamartin2027.com` with a domain registrar. This project does not register or purchase the domain.
2. Create a private GitHub repository and upload the contents of this folder (not the enclosing ZIP directory).
3. In Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git, select the repository. Set the project root to the repository root, build command to `exit 0`, and build output directory to `.`.
4. Create a D1 database named `martin-lisa-rsvps`. Copy its database ID into `wrangler.toml` in place of `REPLACE_WITH_D1_DATABASE_ID`.
5. From this project directory, install Wrangler and apply migrations: `npm install -D wrangler` then `npx wrangler d1 migrations apply martin-lisa-rsvps --remote`. The migration runner applies both `0001` and `0002` in order.
6. In the Pages project → Settings → Functions → D1 database bindings, add binding `DB` and select `martin-lisa-rsvps`. Redeploy.
7. In Pages → Settings → Variables and Secrets, add encrypted secrets `ADMIN_PASSWORD` (a long unique password) and `ADMIN_SESSION_SECRET` (at least 32 random bytes, e.g. generated with `openssl rand -base64 48`). Redeploy after adding secrets.
8. Add `lisamartin2027.com` and `www.lisamartin2027.com` under Custom Domains. Follow Cloudflare's DNS instructions. Choose one canonical hostname and configure redirect if desired.
9. Open `/admin/`, sign in, create each household invitation and copy its personal link. The dashboard can export CSV.
10. Test on the deployed domain: create a test household with limit 1, submit a solo RSVP, verify a +1 is rejected by the API, update the RSVP, and test CSV export. Delete the test household afterwards.

## Invitation and RSVP behaviour

- Guests must arrive with a valid token. Plain public visits cannot submit an RSVP.
- Invitation tokens are random, unguessable and are not derived from guest names.
- The guest limit is checked by the server, not trusted from browser fields.
- One RSVP row is maintained per invitation, so resubmission updates the existing response.
- `max_guests` is the maximum total attendees in that invitation (including the primary invitee). A limit of 1 disallows a +1.

## Administration security

The dashboard is protected by an HttpOnly, Secure, SameSite=Strict signed session cookie. Keep `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` private and never commit them to Git. Use a unique password and enable Cloudflare account MFA. `/admin/` is not a public guest feature; its API endpoints require the signed session. For an additional layer, restrict `/admin/*` and `/api/admin/*` with Cloudflare Access.

## Important operational notes

- This is a deployable project, not a live deployment. No domain registration, Cloudflare account, D1 database, GitHub repository, DNS changes or secrets have been created by this build.
- The dashboard does not yet include bulk CSV guest import or edit existing guest details. It supports creating, deleting, copying invitation links, viewing responses and exporting CSV.
- Guest dietary restrictions may reveal health information. Restrict dashboard access, limit exports, and delete personal data when no longer needed.
- Configure a Cloudflare rate-limit/WAF rule for `/api/rsvp` and `/api/admin/login` before sending invitations widely.
- The RSVP form includes a honeypot, but no email notifications are configured.
