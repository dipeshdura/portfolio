# Dipesh Dura's portfolio

[Live portfolio](https://dipesh-portfolio-e8g5.onrender.com/) | [Documentation](docs/) | [Current status](docs/PROJECT_STATUS.md)

A monochrome portfolio for Dipesh Dura's projects, background and skills. React 19, React Router, Vite, SCSS and Three.js power the site. An Express 5 API on Node.js 24 saves contact messages to MongoDB through Mongoose.

## Quick start

Use Node.js 24 and npm. Set `MONGODB_URL` in `backend/.env` to a development database and `VITE_BASE_URL=http://localhost:5000` in `frontend/.env.development.local`. Keep both files local. See [environment setup](docs/DEPLOYMENT.md) for profile links, Atlas and CV settings.

From the repository root, install each package and start the API.

```sh
npm --prefix backend ci
npm --prefix frontend ci
npm --prefix backend run dev
```

In a second terminal, run `npm --prefix frontend run dev` and open [localhost:5173](http://localhost:5173). The portfolio pages also work without the API. Sending a message needs a running API and database.

## Documentation

- [Overview](docs/PROJECT_OVERVIEW.md) and [project status](docs/PROJECT_STATUS.md)
- [Architecture and diagram](docs/ARCHITECTURE.md), [frontend](docs/FRONTEND.md) and [backend](docs/BACKEND.md)
- [API reference](docs/API_REFERENCE.md)
- [Deployment and rollback](docs/DEPLOYMENT.md), [testing](docs/TESTING.md) and [roadmap](docs/ROADMAP.md)

See [AGENTS.md](AGENTS.md) for contribution rules. Review CV privacy before publishing a build.
