# Dipesh Dura's portfolio

React, Vite, and SCSS serve the portfolio. A small Express and MongoDB API stores contact submissions.

## Local setup

Use Node.js 24 LTS and npm. In `backend/.env`, set `MONGODB_URL` to a development MongoDB database. Set `FRONTEND_ORIGINS` to a comma-separated list of browser origins. The default is `http://localhost:5173`. `PORT` defaults to 5000 and `TRUST_PROXY_HOPS` defaults to 0 for local use. List origins without trailing slashes.

In `frontend/.env.development.local`, set `VITE_BASE_URL=http://localhost:5000`. This overrides any shared frontend `.env` API setting for local development. Set `VITE_GITHUB` and `VITE_LINKEDIN` to the public profile URLs and optionally set `VITE_CONTACT_EMAIL` to a public contact address. Vite exposes these values to every visitor. Keep credentials in the backend environment.

Run each service from its own directory.

| Directory | Commands |
| --- | --- |
| `backend` | `npm ci`, then `npm run dev` |
| `frontend` | `npm ci`, then `npm run dev` |

Open `http://localhost:5173`. Run `npm run lint` and `npm run build` from `frontend`. Run `npm test` from `backend`. The automated API tests stub MongoDB operations. To check a real development database, start the API and request `GET http://localhost:5000/health`.

Education, experience, and projects live in `frontend/src/portfolio.js`. The development server can use the original `frontend/src/assets/dipesh-dura-cv.pdf`. Production builds only look for `frontend/src/assets/dipesh-dura-cv-public.pdf` and require `VITE_PUBLISH_CV=true`. Put a reviewed, redacted PDF at that separate path when it's ready. The browser saves it as `Dipesh-Dura-CV.pdf`.

## Prepare MongoDB Atlas

1. In Atlas, open the project that owns the existing cluster. Confirm it is running. If it needs replacement, choose **Create** → **Free (M0)** and select an available region near the Render API.
2. Under **Database & Network Access** → **Database Users**, create a password-authenticated user for this API. Grant it the `readWrite` role scoped to the `portfolio` database. Use a unique password.
3. In **IP Access List**, add your current public IP for local testing. After creating the API service, open its Render **Connect** → **Outbound** tab and add every listed CIDR to Atlas. Use the service's outbound ranges rather than an allowlist for the whole internet.
4. In Atlas, open the cluster's **Connect** → **Drivers**, select **Node.js**, and copy the generated `mongodb+srv` URI. Insert the database username and password, percent-encode reserved characters in the credentials, and put `portfolio` in the database path before the query string. Keep the URI in Render's `MONGODB_URL` secret and the ignored local `backend/.env`.
5. For local testing, use a system DNS resolver that can resolve Atlas SRV and TXT records. If the lookup is refused, fix the local DNS resolver and retry the Atlas driver URI. The application does not require a DNS override.

[Atlas Free clusters](https://www.mongodb.com/docs/atlas/tutorial/deploy-free-tier-cluster/) · [Database users](https://www.mongodb.com/docs/atlas/security-add-mongodb-users/) · [Atlas IP access list](https://www.mongodb.com/docs/atlas/security/ip-access-list/) · [Render outbound ranges](https://render.com/docs/outbound-ip-addresses)

## Deploy to Render

1. Create a Static Site on branch `main`. Try the names `portfolio`, `dipesh-portfolio`, then `dipesh-dura-portfolio`. Use root directory `frontend`, build command `npm ci && npm run build`, and publish directory `dist`. In **Redirects/Rewrites**, add a **Rewrite** from `/*` to `/index.html`. Record the actual hostname Render assigns. Renaming an existing service only updates its Dashboard name.
2. Create a **Free** Node Web Service named `portfolio-api` on branch `main`. Use root directory `backend`, build command `npm ci`, start command `npm start`, Node 24, and health check path `/health`. Let Render set `PORT`. Set `MONGODB_URL` as a secret and `FRONTEND_ORIGINS` to the exact HTTPS origin of the new site, with no trailing slash. Add another origin only if that site also uses the API.
3. Begin with `TRUST_PROXY_HOPS=1` as a one-proxy test configuration. Before sharing the URL, confirm from two client networks that their rate limits are independent. Set the hop count to match the observed ingress path. The limiter is in memory per API instance.
4. Set `VITE_BASE_URL` to the API's assigned public HTTPS origin, without `/api`. Set `VITE_GITHUB` and `VITE_LINKEDIN` for the profile links. `VITE_CONTACT_EMAIL` is optional. Leave `VITE_PUBLISH_CV` unset until the redacted PDF is ready, then rebuild the static site. All `VITE_*` values are public.
5. Check `/health`, direct visits to `/about`, `/projects`, and `/contact`, and one synthetic contact submission in a test database. Render Free web services can take about a minute to wake after 15 minutes idle. Wait for the test submission result before resending.

### Remove the exposed CV

Keep a private local copy. With approval, remove the original from Git tracking while preserving the local file, then publish that removal in a normal commit. The ignore rule only protects untracked copies. A normal commit leaves older copies in Git history. Get separate approval before any history rewrite or force-push and contact GitHub Support about cached references as needed.

Update the old Render site with a clean build that excludes the original. Verify the previously exposed file path no longer serves a PDF. If it still does, contact Render support for help removing the stale asset, or take the old service offline with approval. Use the final hostname in the new CV after the live checks pass.

[Render Static Sites](https://render.com/docs/static-sites) · [SPA rewrites](https://render.com/docs/redirects-rewrites) · [Render Web Services](https://render.com/docs/web-services) · [Free plan](https://render.com/docs/free) · [GitHub sensitive-data removal](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
