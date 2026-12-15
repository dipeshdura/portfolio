# Verification guide

Run from the repository root with Node.js 24 and installed dependencies. There is no frontend test script or checked-in browser runner.

```sh
npm --prefix frontend run lint
npm --prefix frontend run build
npm --prefix backend test
npm --prefix frontend audit
npm --prefix backend audit
git diff --check
npm --prefix frontend run preview
```

Use an explicit test API origin for interactive trials. The preview command stays running. Never submit a test form against production. In PowerShell use `npm.cmd` if script execution is restricted.

## Repeatable checks

1. Run the [backend tests](../backend/test/). They create loopback listeners, mock writes and readiness, and exercise startup using missing or invalid fixture URIs. For a real integration check, use an isolated database, verify readiness, submit the [sample body](API_REFERENCE.md) once, and check stored fields.
2. Preview Home, About, Projects and Contact at 320, 375, 768 and 1440 CSS pixels. Check horizontal scrolling, clipped text, heading hierarchy, mobile menu, Escape, keyboard focus, unknown-route recovery and console messages. Compare client navigation with a hard refresh.
3. Check [project order](PROJECT_OVERVIEW.md), only one flagship, three featured cards, image loading and 16:9 sizing. Check the dashboard category, grayscale sign-in preview, restricted status and absence of a demo or source action. Check every public link independently.
4. Confirm the portrait works without WebGL. On an eligible desktop check the optional canvas and toggle reduced motion. Intercept the contact request for UI tests and check that success clears the form.
5. Build with `VITE_PUBLISH_CV=false` and check for no PDF or embedded PDF. In a private test build with the reviewed public file and flag enabled, compare downloaded bytes with that file. Verify the private filename stays ignored. See [privacy precautions](DEPLOYMENT.md).
6. Review dependency findings individually. Check relative Markdown links from their containing directories, external references with HTTPS requests, and untracked files separately from `git diff --check`.

## Results on 2026-12-15

| Check | Observed result |
| --- | --- |
| Node 24.18.0, npm 11.10.1 | Both package trees resolved. ESLint passed. |
| Vite 6.4.6 | Both CV modes built. Main JS 342.16 kB (115.27 kB gzip) with CV enabled. Lazy scene 523.65 kB (130.50 kB gzip) triggered the 500 kB warning. |
| Node tests | 9 of 9 passed on repeat. One cold run timed out on the five-second missing-configuration subprocess. |
| Isolated MongoDB 8.0.40 | Readiness 200, synthetic POST 201, one record, name and subject trimmed, message whitespace preserved. Disposable instance stopped. |
| npm audit | Frontend zero. Backend initially two critical entries with driver 6.20.0, then zero with Mongoose 9.13.5 and driver 7.9.1. |
| Local Chromium via external Playwright | 16 page/width combinations passed width and clipping checks. No JS or console errors. Software WebGL and GPU readback warnings appeared. Desktop canvas removed on reduced motion. |
| UI actions | Seven previews decoded. Featured order, restricted card, mobile Escape, fallback route, client navigation and mobile layout checks passed. A mocked 429 retained the message and a subsequent 201 cleared it. |
| CV | Public build download and live PDF matched the tracked public copy. Disabled build emitted no PDF and hid the download. The local development override resolved to localhost. Two unversioned private paths returned 404. This does not verify historical hashed URLs or redaction. |
| Public links | All five project repositories, four demos and GitHub profile returned 200. LinkedIn returned 999 and the browser retry was inconclusive. |
| Documentation and Git | 54 relative links resolved and 15 external HTTPS targets returned 200. Git diff whitespace checks passed. Remote main matched the starting commit. |
| Live site | Client navigation worked without console errors. Three direct subpage requests failed as recorded in [status](PROJECT_STATUS.md). No production writes. |

### Release recheck, 2026-12-15 at `0a910ed`, with final results at `ebaf18f`

These SHAs predate the 2026-12-15 history rewrite. In the current history they are `3c79486` and `99099ee`. See the [commit map](DEPLOYMENT.md).

| Check | Observed result |
| --- | --- |
| Lint, `git diff --check` | Passed. |
| Production build with `VITE_BASE_URL` set to the API origin and `VITE_PUBLISH_CV=false` | Built. No PDF in `dist`. The production API origin is present. The remaining `localhost` strings are router internals. |
| Backend tests | 9 of 9 passed on five consecutive runs, about 2.5 s each. |
| Cold-start timeout | Cause measured. The startup subprocess loads about 1,800 files from `node_modules`. A cold first import took 3.8 s for `express` and 5.0 s for `mongoose`, against 0.3 s and 0.8 s warm. Twelve parallel warm startups finished in about 2.3 s and 24 in about 4.5 s, so CPU contention alone nearly reaches the old 5 s limit. The guard in `backend/test/startup.test.js` is now 30 s, and a spawn error fails with its own message. The assertions are unchanged, so a real hang still fails. Backend tests passed 3 of 3 afterwards. |
| npm audit | Frontend and backend: zero findings. |
| Isolated MongoDB integration | Passed 16 of 16 with Mongoose 9.13.5 and driver 7.9.1 against a disposable loopback-only MongoDB 7.0.24, with the real `backend/index.js` as a child process. Health 200. CORS allowed the configured origin only. A valid POST returned 201 and an invalid one 400. Malformed JSON returned 400, an oversized body 413 and the sixth attempt 429 with `Retry-After`. Exactly two records were stored, with trimmed fields and preserved message whitespace. Health returned 503 after the database stopped. The server was stopped and no production data was touched. |
| Docs | 54 relative links resolved. |
| Live backend, after deploy `dep-dcggb4ss728c73cumtj0` | `/health` returned 200 `{"status":"ready"}` in 0.84 s, and returned 200 on 12 checks over 4 minutes. An unknown path returned 404. CORS preflight allowed the live site origin and sent no allow header for an unrelated origin. No writes were made to production. Rate limiting was covered by the automated tests only, not exercised live. |
| Live frontend, after deploy `dep-dcggiv3l550s73f1heog` | Chrome via an external `playwright-core`, 47 checks, 45 passed in the first run. The two failures were investigated. **Passed:** four routes at 320, 375, 768 and 1440 px load directly and after refresh with no horizontal overflow and no console errors. Seven cards, one flagship and DURAX AI Dashboard second. Seven images loaded at 16:9. The dashboard shows Deployed and Restricted Access with no links. Home features three cards. The Download CV button is hidden and the bundle references no PDF. The GitHub and LinkedIn links are present and GitHub returns 200. LinkedIn returned a redirect to automated requests. The mobile menu opens and Escape closes it. Empty, malformed and whitespace-only submissions are blocked client-side. A valid submission to an intercepted request shows success and clears the form. One real invalid POST from the site origin returned 400, which shows CORS and connectivity without a stored record. `/health` returned ready. Reduced motion removes the canvas. **Failed, Three.js:** the first run found no canvas because the launch forced software WebGL, which the scene refuses by design. With ordinary GPU flags the canvas mounted with no console errors. **Failed, CV:** `/assets/dipesh-dura-cv-public-BRTiVbOs.pdf` still returned a PDF. See [deployment](DEPLOYMENT.md). |
| Live frontend, after the cleanup deploy `dep-dcggtio473hc73a9up4g` at `ebaf18f` | The same script passed 47 of 47 with ordinary GPU flags: the Three.js canvas mounted (535 by 480) with no console errors and reduced motion removed it. The hashed CV URL, with and without a query string, and four other CV paths returned 404 `text/plain` with a `BYPASS` cache status and no PDF signature. The replaced bundle, probed as a control, also returned 404. `/health` returned 200 `{"status":"ready"}` after a 17.8 s wake. Render still reports an empty health check path. |
| After the history rewrite, at `f65e46d`, 11:28 UTC | Lint passed. The production build with the API origin and `VITE_PUBLISH_CV=false` produced bundle `index-Bg5F4qOD.js`, identical to the live one, with no PDF file or reference. Backend tests passed 9 of 9. Live: the four routes returned 200 and the live bundle had no PDF reference. `/health` returned 200 ready and the health check path reads `/health`. CORS preflight allowed only the site origin. A deliberately invalid contact POST returned 400 with the validation message and stored nothing. Four Render CV URLs returned 404. GitHub `main` is `f65e46d`. Raw URLs for both PDFs at the old SHAs still returned 200, pending GitHub Support. Locally, neither PDF blob nor any pre-rewrite commit remains in the object store. |
| Privacy recheck, 11:30 UTC, after Support reported confirmation | **GitHub not yet purged.** Header-only raw requests at five old SHAs that contained a CV returned 200, as did both blob pages and both `git/blobs` API endpoints. All 17 pre-rewrite commits resolved as pages and through the API. Local: no CV blob or pre-rewrite commit in the object store, no PDF in the working tree, `git fsck --full` clean, and `main` equal to `origin/main` at `557ca89`. Live: `/health` returned 200 ready in 0.62 s with the health check path `/health`. The four routes returned 200, CORS allowed only the site origin, the bundle had no PDF reference, and the Render CV URLs returned 404. |

These results describe a local Chromium session and point-in-time HTTP checks. Physical devices, other browser engines and authenticated dashboard behavior remain untested.
