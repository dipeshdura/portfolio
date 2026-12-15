# Project status

Verified 2026-12-15 from the local checkout, Render service records, public HTTP responses and local tests. All code is committed and pushed. The backend is deployed at `0a910ed` and the frontend at `ebaf18f`. Two items remain open: the API health check path could not be verified, and the CV copies in Git history. See the audit findings below.

## What works

The four pages share navigation and metadata. Home features DURAX, DURAX AI Dashboard and Personal Portfolio. Projects preserves all six earlier entries and adds the dashboard second. Education, internship details, profile copy and skills remain unchanged. No conflicting qualification or work history was established.

The new card describes task tracking, evidence review and manual handoffs based on the hosted entry point, interface code and signed-out screen. Its preview contains no operator data. Authenticated operations were not exercised.

| Service | Live evidence | Local difference |
| --- | --- | --- |
| Portfolio | Render live at `ebaf18f` (deploy `dep-dcggtio473hc73a9up4g`, 2026-12-15 09:56 UTC, build cache cleared) with `VITE_PUBLISH_CV=false`. The bundle contains the dashboard card, the production API origin and no PDF. The Download CV button is hidden. | None |
| Contact API | Render live at `0a910ed` (deploy `dep-dcggb4ss728c73cumtj0`, 2026-12-15 09:17 UTC) on Node.js 24.24.0 with Mongoose 9.13.5 and MongoDB driver 7.9.1. `/health` returned 200 `{"status":"ready"}`, which includes a database ping. CORS allowed only the live site origin. | None |
| DURAX AI Dashboard | Render live. Public entry returned 200 and required sign-in. | External service unchanged. No public demo link. |

## Audit findings

- **Earlier public CV removed from hosting.** CV publication is disabled and the public PDF is no longer tracked. After the `580761c` deploy the host still served the earlier hashed asset. A "clear build cache" deploy of `ebaf18f` removed it. The one known URL, `/assets/dipesh-dura-cv-public-BRTiVbOs.pdf`, and the other CV paths now return 404 and not PDF bytes. A final recheck at 10:18 UTC confirmed 404 with no PDF signature for eight CV and old-asset URLs, including a cache-busted one. The private original was removed before the first Render static deploy and was never in a published build. See [CV handling](DEPLOYMENT.md).
- **Open: CV copies remain in Git history.** The public repository still holds the private original (`cb87e50`, removed in `068d69b`) and the public PDF (`7134e77`, removed in `ebaf18f`) in older commits, and they stay downloadable from GitHub. Verified 2026-12-15: the repository is public, and raw requests for both files at those commits returned HTTP 200. Removing the tracked file did not change this, and neither did the Render cleanup. Fixing it needs a separately approved history rewrite and force-push, plus a request to GitHub to purge cached views. Consider the files already exposed until then. The public PDF contains personal information.
- **Deep links fixed.** Direct requests for `/about`, `/projects`, `/contact` and an unknown path return 200 HTML without a redirect, and a refresh keeps the page. This indicates the `/*` to `/index.html` Rewrite is active. The connected Render tools cannot read route rules, so the rule itself was not inspected.
- **Dependency update released.** The initial backend audit reported two critical package entries via the MongoDB driver. The Mongoose 9.13.5 upgrade cleared the report and is now deployed. The Render build reported zero vulnerabilities. No evidence of exploitation was established.
- **One failed backend deploy.** The first deploy of `0a910ed` (`dep-dcgg60mgekts73et2nm0`) was recorded as `update_failed` 12 s in, with an empty failure reason and no server failure event, while the build succeeded. The earlier 2026-12-02 failures differed: they carried `nonZeroExit: 1`. A single retry succeeded with no change to code or settings, so the first failure is treated as a transient Render-side fault. The cause was not independently confirmed.
- **Environment drift.** The ignored frontend configuration pointed to a different API than the live bundle and contained an unused `VITE_MAP_LOCATION` setting. A local development override selects localhost. For production builds, explicitly use the verified API origin.
- **Other limits.** LinkedIn could not be verified automatically. The lazy Three.js chunk exceeds Vite's warning threshold. The API health check path is **not verified**. The owner reported setting `/health` in the dashboard, but at 10:18 UTC the service record still showed an empty path with its last update at 09:17 UTC and no new deploy. Confirm that the setting was saved. The connected tools can read the path but cannot set it. `/health` itself returns 200 `{"status":"ready"}`. The static site environment does include `VITE_BASE_URL`, and the live bundle points to the production API, not localhost. Live proxy count, Atlas settings and multi-client rate limits were not independently verified.
- **Maintenance.** No clearly unused tracked preview, duplicate card implementation or removable runtime dependency surfaced. Field limits appear in both the form and controller. Initial metadata also appears in HTML and route defaults. Keep these in sync.

## Latest checks

Rechecked on 2026-12-15: lint, the production build, nine backend tests and both dependency audits (zero findings) passed. A disposable-database integration run passed 16 of 16 checks. A Chrome run against production at four widths passed 47 of 47 checks after the cleanup. The cold-start test timeout had a measured cause and was fixed. See [test evidence](TESTING.md) and the [prioritized roadmap](ROADMAP.md).
