import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { describeMongoStartupFailure } from "../db/db.js";

test("startup identifies missing database configuration without starting HTTP", () => {
  const result = spawnSync(process.execPath, ["index.js"], {
    cwd: new URL("../", import.meta.url),
    env: { ...process.env, MONGODB_URL: "", PORT: "10000", TRUST_PROXY_HOPS: "1" },
    encoding: "utf8",
    timeout: 5000,
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /API startup failed \[mongodb\]: MONGODB_URL_MISSING/);
  assert.doesNotMatch(result.stdout, /listening/i);
});

test("startup omits the URI when reporting a malformed MongoDB connection string", () => {
  const uri = "invalid://example-user:private-fixture@example.test";
  const result = spawnSync(process.execPath, ["index.js"], {
    cwd: new URL("../", import.meta.url),
    env: { ...process.env, MONGODB_URL: uri, PORT: "10000", TRUST_PROXY_HOPS: "1" },
    encoding: "utf8",
    timeout: 5000,
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /MONGODB_URI_INVALID/);
  assert.doesNotMatch(result.stdout + result.stderr, /private-fixture|example\.test/);
});

test("MongoDB diagnostics distinguish DNS, TLS, authentication, permissions and network failures", () => {
  const failures = [
    [{ code: "ECONNREFUSED", syscall: "querySrv" }, "MONGODB_DNS_FAILED"],
    [{ cause: { code: "UNABLE_TO_VERIFY_LEAF_SIGNATURE" } }, "MONGODB_TLS_FAILED"],
    [{ code: 18 }, "MONGODB_AUTH_FAILED"],
    [{ code: 8000, message: "bad auth" }, "MONGODB_AUTH_FAILED"],
    [{ code: 13 }, "MONGODB_ACCESS_DENIED"],
    [{ reason: { servers: new Map([["member", { error: { cause: { code: "ETIMEDOUT" } } }]]) } }, "MONGODB_NETWORK_FAILED"],
    [{ name: "MongooseServerSelectionError" }, "MONGODB_SERVER_SELECTION_FAILED"],
  ];

  for (const [error, expected] of failures) {
    assert.equal(describeMongoStartupFailure(error), expected);
  }
});
