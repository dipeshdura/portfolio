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

Education, experience, and projects live in `frontend/src/portfolio.js`. In development, the download uses `frontend/src/assets/dipesh-dura-cv.pdf` when present. Default production builds exclude it. The ignore rule protects untracked copies only. If the private PDF is already tracked, remove it from the repository and address any copies in Git history and live builds. To publish a CV, use a redacted copy, remove the matching ignore entry, and set `VITE_PUBLISH_CV=true` at build time.

## Deploy to Render

1. Create a Node Web Service for the API. Use root directory `backend`, build command `npm ci`, start command `npm start`, Node 24, and health check path `/health`. Let Render provide `PORT`.
2. Add `MONGODB_URL` as a secret and set `FRONTEND_ORIGINS` to the exact public frontend origins. Configure the database to accept connections from the backend service. For Render's normal public proxy path, start with `TRUST_PROXY_HOPS=1` and confirm clients are limited independently if your ingress has additional proxies. The limiter is stored in memory per API instance.
3. Create a Static Site named `portfolio`. Use root directory `frontend`, build command `npm ci && npm run build`, and publish directory `dist`. Add a **Rewrite** from `/*` to `/index.html`. Set `VITE_BASE_URL` to the HTTPS API origin and add the public profile variables before building.
4. Check the exact hostname Render assigns. Rename the existing service separately if you only need to change its Dashboard name. For a stable public address, you can also attach a custom domain you control. Keep the current service and URL live for previously shared CVs. If both origins serve the revised site, list both in `FRONTEND_ORIGINS`.
5. On the new hostname, test a direct visit to `/about`, `/projects`, and `/contact`. Check `/health` on the API and verify a contact submission in a test database before sharing the URL.

[Render Static Sites](https://render.com/docs/static-sites) · [SPA rewrites](https://render.com/docs/redirects-rewrites) · [Render Web Services](https://render.com/docs/web-services) · [Custom domains](https://render.com/docs/custom-domains)
