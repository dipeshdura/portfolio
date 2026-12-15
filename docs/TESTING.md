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

These results describe a local Chromium session and point-in-time HTTP checks. Physical devices, other browser engines and authenticated dashboard behavior remain untested.
