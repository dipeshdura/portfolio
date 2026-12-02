import assert from "node:assert/strict";
import { once } from "node:events";
import test from "node:test";
import { createApp } from "../index.js";
import Contact from "../models/contact.model.js";

const allowedOrigin = "https://portfolio.example.test";
const submission = {
  name: "Sample Person",
  email: "sample@example.test",
  subject: "Project enquiry",
  message: "  First line.\nSecond line!  ",
};

async function startApp(t, options = {}) {
  const app = createApp({ allowedOrigins: allowedOrigin, trustProxyHops: 0, ...options });
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const base = "http://127.0.0.1:" + server.address().port;
  return (path, init) => fetch(base + path, { ...init, signal: AbortSignal.timeout(5000) });
}

function post(request, body, headers = {}) {
  return request("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
}

test("valid contact is stored with the original message and returns no personal data", async (t) => {
  const insert = t.mock.method(Contact, "create", async () => ({}));
  const request = await startApp(t);
  const response = await post(request, submission);
  assert.equal(response.status, 201);
  assert.deepEqual(insert.mock.calls[0].arguments, [submission]);
  assert.deepEqual(await response.json(), { message: "Message sent. Thank you for reaching out." });
});

test("invalid, malformed, and oversized submissions are rejected before storage", async (t) => {
  const insert = t.mock.method(Contact, "create", async () => ({}));
  const request = await startApp(t);
  assert.equal((await post(request, { ...submission, email: "invalid" })).status, 400);
  assert.equal((await post(request, { ...submission, message: "   " })).status, 400);
  assert.equal((await post(request, { ...submission, message: "a".repeat(3001) })).status, 400);
  assert.equal((await post(request, { ...submission, message: "a".repeat(25_000) })).status, 413);
  const malformed = await request("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: '{"name":',
  });
  assert.equal(malformed.status, 400);
  assert.equal(insert.mock.callCount(), 0);
});

test("CORS allows only configured origins, and the contact listing route is gone", async (t) => {
  const request = await startApp(t);
  for (const origin of [allowedOrigin, "https://other.example.test"]) {
    const response = await request("/api/contact", {
      method: "OPTIONS",
      headers: { Origin: origin, "Access-Control-Request-Method": "POST" },
    });
    assert.equal(response.status, 204);
    assert.equal(response.headers.get("access-control-allow-origin"), origin === allowedOrigin ? origin : null);
  }
  assert.equal((await request("/api/allContact")).status, 404);
});

test("readiness reflects the database check and internal contact errors stay generic", async (t) => {
  let connected = true;
  const request = await startApp(t, {
    checkDatabase: async () => { if (!connected) throw new Error("Internal database detail"); },
  });
  const ready = await request("/health");
  assert.equal(ready.status, 200);
  assert.deepEqual(await ready.json(), { status: "ready" });

  connected = false;
  const unavailable = await request("/health");
  assert.equal(unavailable.status, 503);
  assert.deepEqual(await unavailable.json(), { status: "unavailable" });

  t.mock.method(Contact, "create", async () => { throw new Error("Internal database detail"); });
  const error = await post(request, submission);
  assert.equal(error.status, 500);
  assert.deepEqual(await error.json(), { message: "Unable to process the request right now." });
});

test("repeated submissions reach the limiter before another write", async (t) => {
  const insert = t.mock.method(Contact, "create", async () => ({}));
  const request = await startApp(t);
  for (let attempt = 0; attempt < 5; attempt += 1) {
    assert.equal((await post(request, submission)).status, 201);
  }
  const limited = await post(request, submission);
  assert.equal(limited.status, 429);
  assert.ok(limited.headers.get("retry-after"));
  assert.equal(insert.mock.callCount(), 5);
});

test("a single trusted proxy keeps rate limits separate for different clients", async (t) => {
  const insert = t.mock.method(Contact, "create", async () => ({}));
  const request = await startApp(t, { trustProxyHops: 1 });
  const firstClient = { "X-Forwarded-For": "203.0.113.10" };
  const secondClient = { "X-Forwarded-For": "203.0.113.20" };

  for (let attempt = 0; attempt < 5; attempt += 1) {
    assert.equal((await post(request, submission, firstClient)).status, 201);
  }
  assert.equal((await post(request, submission, firstClient)).status, 429);
  assert.equal((await post(request, submission, secondClient)).status, 201);
  assert.equal(insert.mock.callCount(), 6);
});
