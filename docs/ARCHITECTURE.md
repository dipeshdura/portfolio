# Architecture

The two npm packages deploy independently. Project data and previews ship with the static build. Only the contact form needs the API during normal browsing.

```mermaid
flowchart LR
    S[Render static site] -->|HTML, JS, CSS and assets| B[Browser]
    B --> R[React Router and Layout]
    R --> P[Home, About and Projects]
    R --> C[Contact form]
    C -->|POST /api/contact| E[Express on Render]
    H[Readiness client] -->|GET /health| E
    E -->|Validate and create| M[Mongoose Contact]
    M --> D[(MongoDB)]
    E -->|Ping| D
```

## Repository map

```text
.
|-- README.md, AGENTS.md, .node-version, .gitignore
|-- docs/                      Technical guides and verification record
|-- frontend/
|   |-- package.json, package-lock.json, index.html
|   |-- vite.config.js, eslint.config.js, public/
|   +-- src/
|       |-- main.jsx, App.jsx, portfolio.js, cvUnavailable.js
|       |-- index.scss, responsive.scss, assets/
|       |-- Layout/, components/, Hooks/
|       +-- pages/             Home, About, Projects, Contact
+-- backend/
    |-- package.json, package-lock.json, index.js
    |-- routes/, controllers/, models/, db/
    +-- test/                  Contact and startup tests
```

Ignored environment files, dependencies and build output are local to each package. There is no root package or tracked Render Blueprint.

## Request lifecycle

1. Render serves the built HTML. On direct page visits the host must serve the same entry point for React Router. See [the live routing issue](PROJECT_STATUS.md).
2. React mounts the matched page inside the shared layout. Only eligible desktop clients request the optional 3D scene.
3. Contact collects four fields. A cross-origin JSON request normally starts with a browser CORS preflight. Express applies the origin policy before routing.
4. The API limits attempts, parses JSON, checks input and passes only the expected fields to Mongoose. The process opens its database connection before listening.
5. The controller awaits the insert before returning 201. The form resets on success and retains input on failure. There is no mail delivery or public message listing.

Read the [HTTP contract](API_REFERENCE.md) for errors and the [deployment guide](DEPLOYMENT.md) for environment boundaries.
