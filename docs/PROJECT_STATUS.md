# Project status

Verified 2026-12-15 from the local checkout, Render service records, public HTTP responses and local tests. All work is committed and pushed: `origin/main` is `0a910ed`. The backend is deployed at `0a910ed`. The release is **not complete**: the SPA rewrite and the CV setting below are still pending.

## What works

The four pages share navigation and metadata. Home features DURAX, DURAX AI Dashboard and Personal Portfolio. Projects preserves all six earlier entries and adds the dashboard second. Education, internship details, profile copy and skills remain unchanged. No conflicting qualification or work history was established.

The new card describes task tracking, evidence review and manual handoffs based on the hosted entry point, interface code and signed-out screen. Its preview contains no operator data. Authenticated operations were not exercised.

| Service | Live evidence | Local difference |
| --- | --- | --- |
| Portfolio | Render live at `0a910ed` (deploy `dep-dcga06g473hc739i48i0`, 2026-12-15 02:04 UTC). Home returned 200. The bundle contains the dashboard card and the production API origin. | None |
| Contact API | Render live at `0a910ed` (deploy `dep-dcggb4ss728c73cumtj0`, 2026-12-15 09:17 UTC) on Node.js 24.24.0 with Mongoose 9.13.5 and MongoDB driver 7.9.1. `/health` returned 200 `{"status":"ready"}`, which includes a database ping. CORS allowed only the live site origin. | None |
| DURAX AI Dashboard | Render live. Public entry returned 200 and required sign-in. | External service unchanged. No public demo link. |

## Audit findings

- **Privacy review required.** The live site still publishes the tracked public PDF (the live bundle references it). That file contains personal information and no reviewed replacement exists. The release plan is to set `VITE_PUBLISH_CV=false` and redeploy, which hides the Download CV button. This is **not yet applied**. The private original is absent from the current index but exists in older history. See [CV handling](DEPLOYMENT.md).
- **Broken deep links.** Rechecked after the `0a910ed` deploy: direct GETs for `/about`, `/projects`, `/contact` and an unknown path all return 404 `text/plain`. Only `/` returns 200. The `/*` to `/index.html` **Rewrite** rule must be added in the Render dashboard. The connected Render tools have no route or rewrite operation.
- **Dependency update released.** The initial backend audit reported two critical package entries via the MongoDB driver. The Mongoose 9.13.5 upgrade cleared the report and is now deployed. The Render build reported zero vulnerabilities. No evidence of exploitation was established.
- **One failed backend deploy.** The first deploy of `0a910ed` (`dep-dcgg60mgekts73et2nm0`) was recorded as `update_failed` 12 s in, with an empty failure reason and no server failure event, while the build succeeded. The earlier 2026-12-02 failures differed: they carried `nonZeroExit: 1`. A single retry succeeded with no change to code or settings, so the first failure is treated as a transient Render-side fault. The cause was not independently confirmed.
- **Environment drift.** The ignored frontend configuration pointed to a different API than the live bundle and contained an unused `VITE_MAP_LOCATION` setting. A local development override selects localhost. For production builds, explicitly use the verified API origin.
- **Other limits.** LinkedIn could not be verified automatically. The lazy Three.js chunk exceeds Vite's warning threshold. Render reports an empty health check path for the API, and the connected tools cannot set one. The static site environment does include `VITE_BASE_URL`, and the live bundle points to the production API, not localhost. Live proxy count, Atlas settings and multi-client rate limits were not independently verified.
- **Maintenance.** No clearly unused tracked preview, duplicate card implementation or removable runtime dependency surfaced. Field limits appear in both the form and controller. Initial metadata also appears in HTML and route defaults. Keep these in sync.

## Latest checks

Rechecked on 2026-12-15 at `0a910ed`: lint, the production build, nine backend tests (five consecutive passes) and both dependency audits (zero findings) passed. The isolated MongoDB write was **not rerun** in this pass. A fresh server download was too slow to finish. The earlier passing record is in the table in [TESTING](TESTING.md). Chromium covered all four pages at four widths. See [test evidence](TESTING.md) and the [prioritized roadmap](ROADMAP.md).
