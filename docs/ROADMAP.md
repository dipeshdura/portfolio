# Maintenance priorities

## Before the next release

1. Review the tracked public CV and historical exposure with the owner. Decide what may remain public, then follow the [privacy procedure](DEPLOYMENT.md). Verify old asset URLs separately.
2. Review the local dependency upgrade and plan an approved API release. Check the [Mongoose 9 migration notes](https://mongoosejs.com/docs/migrating_to_9.html) and driver advisories for [SRV validation](https://github.com/advisories/GHSA-qmhq-mh7j-xr7c), [timeouts](https://github.com/advisories/GHSA-77w5-j825-v4qm) and [OIDC](https://github.com/advisories/GHSA-c5cf-gf4q-92vj). Repeat readiness and synthetic submission in staging.
3. With approval, correct the SPA rewrite and verify all three deep links by direct GET. Check the API origin before building. Confirm the LinkedIn destination in a normal browser.

## Reliability and maintenance

- Verify the trusted proxy path and independent client budgets in staging. Evaluate shared rate-limit storage only if the service runs multiple instances.
- Decide on contact data retention and access controls. Review whether Render should use the existing readiness endpoint.
- Add regression checks for project order, form limits and both CV build modes. Investigate the startup timeout if it recurs on cold machines.
- Profile the deferred WebGL scene on slower hardware before changing chunk boundaries. Preserve the static fallback and motion preferences.
- Consider a cross-browser smoke test for keyboard focus, mobile menus, direct routes and simulated API failure states. Recheck preview freshness and external links during content updates.
