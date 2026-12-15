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
- Keep the [static site rewrite](https://render.com/docs/redirects-rewrites) from `/*` to `/index.html` set to **Rewrite**. Direct page requests work while it is active. The API exposes `/health`. Set it as the service's health check path and confirm that the saved value reads back, because it was still empty on 2026-12-15 at 10:18 UTC.
- [Static sites](https://render.com/docs/static-sites) and [web services](https://render.com/docs/web-services) deploy separately. Allow time for a [free instance](https://render.com/docs/free) to wake if applicable. Avoid repeated form submissions during startup.

## CV privacy and prior exposure

The original PDF was removed from tracking and is ignored. Earlier commits still contain it. Keep any private copy outside public assets. The tracked public copy also needs review before further publication. Check rendered pages, searchable text, metadata and embedded links. The build flag controls distribution through the site only.

With explicit approval, replace or remove any sensitive public copy, rebuild, and verify prior asset URLs no longer return PDF bytes. A successful SPA response can be HTML. Check content type and file signature. If old copies persist, request host cache removal or take the affected service offline with approval. A normal commit leaves history intact. Obtain separate authorization for any history cleanup and consult [GitHub's removal guidance](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) for cached references.

## Release record, 2026-12-15

| Service | Live deploy | Notes |
| --- | --- | --- |
| dipesh-portfolio | `ebaf18f`, `dep-dcggtio473hc73a9up4g`, manual with the build cache cleared, live 2026-12-15 09:56 UTC | Bundle `index-Bg5F4qOD.js`, no PDF, Download CV hidden, `VITE_PUBLISH_CV=false`. Previous deploys are deactivated. Do not roll back to `0a910ed`, `d4334f2` or `7134e77`, because those builds published the public PDF. Deploy a newer commit instead. |
| portfolio-api | `0a910ed`, `dep-dcggb4ss728c73cumtj0`, manual, live 2026-12-15 09:17 UTC | Node.js 24.24.0, `npm ci` with 88 packages and zero vulnerabilities. The log shows startup configuration, then "listening on port 10000". The previous deploy, `3194474` (`dep-dc82gsdg1s2s738haor0`), is deactivated and is the rollback target. |

A first deploy of `0a910ed` (`dep-dcgg60mgekts73et2nm0`, 09:06 UTC) built successfully but was recorded as `update_failed` 12 s in. The failure reason was empty and no server failure event exists. Render kept the previous deploy live. One retry with no changes succeeded, so the fault is treated as transient. When a deploy fails, read the `deploy_ended` and `server_failed` events first. A `nonZeroExit` reason points to the application. An empty reason does not.

Hosted state after the release:

- The `/*` to `/index.html` Rewrite is behaviorally active. Direct requests to `/about`, `/projects`, `/contact` and an unknown path return 200 HTML without a redirect. The rule itself is not readable through the connected tools.
- `VITE_PUBLISH_CV=false` is saved on the static site and built into the live bundle. Set `VITE_PUBLISH_CV=true` only after a reviewed public PDF replaces the tracked file.
- The API health check path is `/health`. It read back from Render at 10:43 UTC, and saving it triggered no deploy. Render now verifies readiness before switching traffic.
- The earlier hashed CV URL was removed by a build-cache-clearing deploy. See the next section.

### Earlier assets persist on the host

Observed 2026-12-15 after the `580761c` deploy. The origin keeps files from earlier deploys under their hashed names. `/assets/dipesh-dura-cv-public-BRTiVbOs.pdf` still returned 200 `application/pdf` with a PDF signature, and the replaced bundle `index-DllNCPWL.js` still returned 200 with the earlier deploy's modification time. An unknown asset name returned 404. Disabling publication and an ordinary redeploy therefore do not retract a file that was already published. Render documents this: it keeps assets from earlier builds so older clients keep working, and the supported removal is **Clear build cache & deploy**, which the API exposes as the `clearCache` option when triggering a deploy. There is no per-file purge. Applying it to `ebaf18f` on 2026-12-15 09:56 UTC removed the file: the hashed CV URL, `/assets/index-DllNCPWL.js` and the other CV paths all returned 404 with `text/plain` and a `BYPASS` cache status. Any future retraction should use the same step, then request the path with a fresh query string and confirm the response is neither a PDF signature nor `application/pdf`. This does not remove copies in Git history or in third-party caches. For the history, see the next section.

### Git history rewrite, 2026-12-15

Both CV PDFs were removed from all commits with `git-filter-repo --sensitive-data-removal --invert-paths`. It ran on a fresh clone of the GitHub repository, so local checkpoint refs could not be published. Only `main` was pushed, with `git push --force-with-lease=main:<old sha> origin main` and never `--mirror`. `main` went from `f95bbdd` to `f65e46d`, and the history went from 32 commits to 30. The current file tree is unchanged, so Render builds the same output. The first changed commit is `cb87e50`, rewritten as `b150793`. The local repository was then reset to the new `main`, and its old objects were pruned.

GitHub Support cleanup is **pending**. Support reported the request as confirmed, but at 11:30 UTC on 2026-12-15 the old commits, raw file URLs, blob pages and blob API endpoints still returned HTTP 200. Until the purge takes effect, the old commits stay reachable by SHA. Recheck `raw.githubusercontent.com/dipeshdura/portfolio/<old sha>/<path>`, `github.com/dipeshdura/portfolio/commit/<old sha>` and `api.github.com/repos/dipeshdura/portfolio/git/blobs/<blob sha>` until they return 404. Use header-only requests for the files.

Render deploy records keep the SHAs they built. The commits cited in these docs map as follows:

| Built or cited as | Rewritten history |
| --- | --- |
| `0a910ed` | `3c79486` |
| `ebaf18f` | `99099ee` |
| `580761c` | `7fd4482` |
| `d4334f2` | `008f981` |
| `7134e77` | `3fe2eb1` |
| `3194474` | `460e366` |
| `cb87e50`, `068d69b` | Removed: they only added or removed the private original. |

Use the rewritten SHAs to deploy a specific commit. Old SHAs are history only and will stop resolving once GitHub purges them.

## Verification and rollback

Only release with approval. Record prior deploys, settings and commits first. Follow [testing](TESTING.md), verify readiness and CORS, hard-refresh each public route and compare the deployed cards and CV state. Use synthetic writes only in an isolated test database.

For an approved rollback, select the last known safe deploy of the affected service in Render or redeploy its verified commit. Review environment and rewrite settings separately. Avoid restoring an exposed CV or a vulnerable dependency. Repeat the checks. Application rollback does not reverse database writes.
