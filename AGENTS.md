# Working on the portfolio

- Use Node.js 24, npm and the lockfile in each package. Run commands below from the repository root.
- Keep the existing monochrome design, keyboard navigation, responsive layout and reduced-motion fallback. Use React function components, ES modules and component SCSS.
- Edit shared content in `frontend/src/portfolio.js`. Keep one flagship and use the same `ProjectCard` on both pages. Verify claims, links and 16:9 previews. Preserve approved qualifications.
- Keep API routing, validation, storage and startup concerns in their existing `backend/` modules. Test behavior changes in `backend/test/`. Prefer small changes and justify new dependencies.
- Never print environment values, contact submissions or private CV contents. Treat `VITE_*` as public. Use synthetic data and isolated databases. Keep restricted projects free of demo URLs, private source links and signed-in screenshots.
- Review the public PDF before enabling CV publication. Never track the private original. Do not change production data.
- Obtain explicit approval before committing, pushing, deploying, changing hosted settings or rewriting history.

## Required checks

```sh
npm --prefix frontend run lint
npm --prefix frontend run build
npm --prefix backend test
npm --prefix frontend audit
npm --prefix backend audit
git diff --check
```

Follow [browser and privacy checks](docs/TESTING.md) for UI changes. Keep [docs](docs/) accurate, especially [deployment](docs/DEPLOYMENT.md) and [status](docs/PROJECT_STATUS.md).
