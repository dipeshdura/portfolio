# Contact API implementation

## Startup and database

[backend/index.js](../backend/index.js) loads dotenv and exports `createApp`. Only direct execution starts the server. It validates the proxy count and port, awaits [connectDB](../backend/db/db.js), then listens on all interfaces. Failed startup sets exit code 1 and reports the failed stage. Database diagnostics classify configuration, DNS, TLS, authentication, permissions, network and server selection failures without printing the URI.

`MONGODB_URL` is required. Mongoose uses a five-second server selection timeout with command buffering disabled. Readiness requires a connected state and an admin ping with a 1500 ms timeout option.

[Contact](../backend/models/contact.model.js) defines four required strings in the default `contacts` collection. The model has no timestamps or retention rule. Length limits and email format live in the HTTP controller. New write paths would need the same validation.

## Middleware order

1. Express disables `X-Powered-By` and uses `TRUST_PROXY_HOPS` to determine the client IP. The default is zero. Check the real proxy path before changing it.
2. CORS compares incoming origins against the comma-separated `FRONTEND_ORIGINS` list. It advertises GET, POST and Content-Type. CORS governs browser access to responses. It does not authenticate clients or stop direct submissions.
3. [The contact router](../backend/routes/contact.route.js) applies an in-memory limit of five attempts per client per 15 minutes before the 24 KB JSON parser. Invalid submissions count. Restarting clears counters and replicas have separate budgets. The limiter enables draft-8 headers and disables legacy headers.
4. [The controller](../backend/controllers/contact.controller.js) checks types, nonblank values, email shape and lengths. It trims name, email and subject, preserves message formatting and discards extra keys. Successful storage returns a fixed acknowledgement.
5. Unknown routes return JSON 404. The error handler maps parser failures to safe responses, preserves other client error statuses and logs only the error name for server failures. Health failures return 503 independently.

See the [API reference](API_REFERENCE.md) for exact responses and [testing](TESTING.md) for the database test boundary.
