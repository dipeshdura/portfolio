# Frontend

## Entry point and routes

[Vite configuration](../frontend/vite.config.js) enables React SWC, a strict development port and the CV alias. `index.html` provides initial metadata and the favicon. `src/main.jsx` mounts React in Strict Mode. [App.jsx](../frontend/src/App.jsx) creates a browser router for the [four pages](PROJECT_OVERVIEW.md) and a wildcard recovery page.

`Layout` renders a skip link, Navbar, main outlet, footer and scroll restoration. Route handles supply document titles and descriptions. Navigation moves focus to main and resets the mobile menu. Escape returns focus to the menu button.

## Content and styling

- [portfolio.js](../frontend/src/portfolio.js) defines profile links, skill groups, education, experience and project records. Home filters by `featured` in array order. Projects renders the entire list.
- [ProjectCard](../frontend/src/pages/Projects/ProjectCard.jsx) uses h3 on Home and h2 on Projects. Optional category, status, source and demo fields control what appears. The flagship spans the grid. Projects loads its image eagerly and other previews lazily.
- Previews use 16:9 frames. Illustrations have captions. The dashboard uses a 1152 x 648 WebP of the signed-out page with a grayscale filter. Never substitute an authenticated screenshot.
- `index.scss` defines colors, type, focus and motion defaults. Layout and page SCSS own their components. Navigation and hero stack at 48rem and below. Projects uses two columns from 40rem and three from 64rem, with Home capped at two. Contact stacks panels at 45rem and fields at 32rem.

## Hero animation

[HeroVisual](../frontend/src/pages/Home/HeroVisual.jsx) keeps the portrait visible. It defers [heroScene.js](../frontend/src/pages/Home/heroScene.js) until idle on fine-pointer screens at least 769px wide with motion enabled. WebGL2, observer support, data saver and available device hints influence loading.

The wireframe icosahedron follows pointer movement. The renderer caps pixel ratio at 1.25 and pauses offscreen or in a hidden tab. Cleanup cancels frames, disconnects observers, removes listeners and disposes GPU resources. A failed import or unavailable context leaves the static portrait.

## Browser settings

Vite embeds public values at build time. See [deployment](DEPLOYMENT.md) for where to set them.

| Variable | Effect |
| --- | --- |
| `VITE_BASE_URL` | API origin. Missing values fall back to localhost:5000 in development and hide the form in production. |
| `VITE_GITHUB`, `VITE_LINKEDIN` | Only configured HTTPS links appear. |
| `VITE_CONTACT_EMAIL` | Optional public mail link. |
| `VITE_PUBLISH_CV` | Exact string `true` enables the production PDF. |

[useContact.jsx](../frontend/src/Hooks/useContact.jsx) exports a fetch helper. It strips trailing slashes, appends `/api/contact` and uses 12-second development and 75-second production timeouts. Only 201 resets the form.

## CV boundary

Home imports `portfolio-cv`. The public PDF is no longer tracked. Development uses `src/assets/dipesh-dura-cv-public.pdf` if a reviewed copy is present and can fall back to the ignored original. Keep development servers private. Production selects only the public path when enabled and fails if that file is missing. Add a reviewed public copy before setting `VITE_PUBLISH_CV=true`. Otherwise `cvUnavailable.js` hides the link. The suggested filename is `Dipesh-Dura-CV.pdf`.

The alias controls bundling. It cannot redact a file or remove copies from Git history. Follow [the privacy review](DEPLOYMENT.md) before enabling it.
