# Development and deployment

## Local setup

Use Node.js 24 and the [quick start](../README.md). Install from both lockfiles. Run the API and Vite in separate terminals. The default ports are 5000 and 5173. Use a separate development database. Check [local readiness](http://localhost:5000/health) before testing the form.

| Location | Settings |
| --- | --- |
| `backend/.env` | `MONGODB_URL` is a server secret. `FRONTEND_ORIGINS` defaults to `http://localhost:5173`. `PORT` defaults to 5000. `TRUST_PROXY_HOPS` defaults to 0. |
| `frontend/.env.development.local` | Set `VITE_BASE_URL=http://localhost:5000` to override any shared remote value during development. |
| Frontend environment | `VITE_GITHUB`, `VITE_LINKEDIN` and optional `VITE_CONTACT_EMAIL` are public. Leave `VITE_PUBLISH_CV` disabled pending review. |

Use exact origins without trailing slashes. Separate multiple frontend origins with commas. Never put credentials in `VITE_*` variables. Check build-time values separately from development overrides. A preview serves an existing build.

## MongoDB Atlas

1. Choose the intended cluster or [create a development cluster](https://www.mongodb.com/docs/atlas/tutorial/deploy-free-tier-cluster/). Use separate credentials and databases for development and production.
2. Create a [database user](https://www.mongodb.com/docs/atlas/security-add-mongodb-users/) with `readWrite` scoped to the intended database, for example `portfolio`.
3. Add the developer IP or the API service's [outbound ranges](https://render.com/docs/outbound-ip-addresses) to the appropriate [Atlas access list](https://www.mongodb.com/docs/atlas/security/ip-access-list/). Avoid global access.
4. In Connect, select Drivers and Node.js. Set the database path before the query string and percent-encode reserved characters in credentials. Store the resulting URI only in `MONGODB_URL`.
5. For an SRV URI, use a resolver that supports SRV and TXT lookups. Diagnose DNS failures before changing application settings.

## Render settings observed on 2026-12-15

Both services use `main`, repository root as working directory and manual deploys. Commands below include the directory change.

| Service | Build | Output or start |
| --- | --- | --- |
| [dipesh-portfolio](https://dipesh-portfolio-e8g5.onrender.com/) static site | `cd frontend && npm ci && npm run build` | `frontend/dist` |
| [portfolio-api](https://portfolio-api-adti.onrender.com/health) Node web service | `cd backend && npm ci` | `cd backend && npm start` |

- Use Node.js 24. Let Render provide `PORT`. Set the backend secret and allow the exact live site origin. Verify limits with two clients in staging before trusting a proxy count. The old setup suggestion of one hop remains unverified.
- Set `VITE_BASE_URL` to the API origin without `/api`. Rebuild for any public setting change. Use the assigned hostname even if a service is renamed.
- After approval, add a [static site rewrite](https://render.com/docs/redirects-rewrites) from `/*` to `/index.html`. Select **Rewrite**. Direct page requests currently fail. The API exposes `/health`, but Render reported an empty health check path. Evaluate configuring it separately.
- [Static sites](https://render.com/docs/static-sites) and [web services](https://render.com/docs/web-services) deploy separately. Allow time for a [free instance](https://render.com/docs/free) to wake if applicable. Avoid repeated form submissions during startup.

## CV privacy and prior exposure

The original PDF was removed from tracking and is ignored. Earlier commits still contain it. Keep any private copy outside public assets. The tracked public copy also needs review before further publication. Check rendered pages, searchable text, metadata and embedded links. The build flag controls distribution through the site only.

With explicit approval, replace or remove any sensitive public copy, rebuild, and verify prior asset URLs no longer return PDF bytes. A successful SPA response can be HTML. Check content type and file signature. If old copies persist, request host cache removal or take the affected service offline with approval. A normal commit leaves history intact. Obtain separate authorization for any history cleanup and consult [GitHub's removal guidance](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) for cached references.

## Verification and rollback

Only release with approval. Record prior deploys, settings and commits first. Follow [testing](TESTING.md), verify readiness and CORS, hard-refresh each public route and compare the deployed cards and CV state. Use synthetic writes only in an isolated test database.

For an approved rollback, select the last known safe deploy of the affected service in Render or redeploy its verified commit. Review environment and rewrite settings separately. Avoid restoring an exposed CV or a vulnerable dependency. Repeat the checks. Application rollback does not reverse database writes.
