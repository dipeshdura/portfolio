# Project status

Verified 2026-12-15 from the local checkout, Render service records, public HTTP responses and local tests. All code is committed and pushed. The backend is deployed at `0a910ed` and the frontend at `580761c`. The release is **not complete**: the earlier CV file is still served at its old hashed URL and the API health check path is unset. See the audit findings below.

## What works

The four pages share navigation and metadata. Home features DURAX, DURAX AI Dashboard and Personal Portfolio. Projects preserves all six earlier entries and adds the dashboard second. Education, internship details, profile copy and skills remain unchanged. No conflicting qualification or work history was established.

The new card describes task tracking, evidence review and manual handoffs based on the hosted entry point, interface code and signed-out screen. Its preview contains no operator data. Authenticated operations were not exercised.

| Service | Live evidence | Local difference |
| --- | --- | --- |
| Portfolio | Render live at `580761c` (deploy `dep-dcggiv3l550s73f1heog`, 2026-12-15 09:34 UTC) with `VITE_PUBLISH_CV=false`. The bundle contains the dashboard card, the production API origin and no PDF. The Download CV button is hidden. | None |
| Contact API | Render live at `0a910ed` (deploy `dep-dcggb4ss728c73cumtj0`, 2026-12-15 09:17 UTC) on Node.js 24.24.0 with Mongoose 9.13.5 and MongoDB driver 7.9.1. `/health` returned 200 `{"status":"ready"}`, which includes a database ping. CORS allowed only the live site origin. | None |
| DURAX AI Dashboard | Render live. Public entry returned 200 and required sign-in. | External service unchanged. No public demo link. |

## Audit findings

- **Open: earlier public CV still served.** CV publication is disabled and the current build has no PDF. However, the origin still serves files from earlier deploys at their hashed URLs. The earlier CV asset, `/assets/dipesh-dura-cv-public-BRTiVbOs.pdf`, returned 200 `application/pdf` with a PDF signature after the `580761c` deploy. The replaced bundle `index-DllNCPWL.js` is also still served. Redeploying does not remove these. That file contains personal information and no reviewed replacement exists. Removing it needs a host-side cache or asset removal, or an approved overwrite. See [CV handling](DEPLOYMENT.md). The private original is absent from the current index but exists in older history.
- **Deep links fixed.** Direct requests for `/about`, `/projects`, `/contact` and an unknown path return 200 HTML without a redirect, and a refresh keeps the page. This indicates the `/*` to `/index.html` Rewrite is active. The connected Render tools cannot read route rules, so the rule itself was not inspected.
- **Dependency update released.** The initial backend audit reported two critical package entries via the MongoDB driver. The Mongoose 9.13.5 upgrade cleared the report and is now deployed. The Render build reported zero vulnerabilities. No evidence of exploitation was established.
- **One failed backend deploy.** The first deploy of `0a910ed` (`dep-dcgg60mgekts73et2nm0`) was recorded as `update_failed` 12 s in, with an empty failure reason and no server failure event, while the build succeeded. The earlier 2026-12-02 failures differed: they carried `nonZeroExit: 1`. A single retry succeeded with no change to code or settings, so the first failure is treated as a transient Render-side fault. The cause was not independently confirmed.
- **Environment drift.** The ignored frontend configuration pointed to a different API than the live bundle and contained an unused `VITE_MAP_LOCATION` setting. A local development override selects localhost. For production builds, explicitly use the verified API origin.
- **Other limits.** LinkedIn could not be verified automatically. The lazy Three.js chunk exceeds Vite's warning threshold. Render still reports an empty health check path for the API. Set it to `/health` in the dashboard, because the connected tools cannot. The static site environment does include `VITE_BASE_URL`, and the live bundle points to the production API, not localhost. Live proxy count, Atlas settings and multi-client rate limits were not independently verified.
- **Maintenance.** No clearly unused tracked preview, duplicate card implementation or removable runtime dependency surfaced. Field limits appear in both the form and controller. Initial metadata also appears in HTML and route defaults. Keep these in sync.

## Latest checks

Rechecked on 2026-12-15: lint, the production build, nine backend tests and both dependency audits (zero findings) passed. A disposable-database integration run passed 16 of 16 checks. A Chromium run against production at four widths passed except the old CV URL. The cold-start test timeout had a measured cause and was fixed. See [test evidence](TESTING.md) and the [prioritized roadmap](ROADMAP.md).
