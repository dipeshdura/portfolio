import mongoose from "mongoose";

export async function connectDB() {
  const uri = process.env.MONGODB_URL?.trim();
  if (!uri) {
    throw Object.assign(new Error("MONGODB_URL is required"), { code: "MONGODB_URL_MISSING" });
  }

  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000,
    bufferCommands: false,
  });
}

export function describeMongoStartupFailure(error) {
  if (error?.code === "MONGODB_URL_MISSING") return "MONGODB_URL_MISSING";

  const serverErrors = Array.from(error?.reason?.servers?.values?.() ?? [], (server) => server.error);
  const failures = [error, ...serverErrors].filter(Boolean).flatMap((failure) => [failure, failure.cause]).filter(Boolean);
  const has = (test) => failures.some(test);

  if (has(({ name }) => name === "MongoParseError" || name === "MongoInvalidArgumentError")) return "MONGODB_URI_INVALID";
  if (has(({ code, message }) => code === 18 || (code === 8000 && /auth/i.test(message ?? "")))) {
    return "MONGODB_AUTH_FAILED";
  }
  if (has(({ code }) => code === 13)) return "MONGODB_ACCESS_DENIED";
  if (has(({ syscall, code }) => ["querySrv", "queryTxt", "getaddrinfo"].includes(syscall) ||
    ["ENOTFOUND", "EAI_AGAIN", "ENODATA", "ESERVFAIL"].includes(code))) return "MONGODB_DNS_FAILED";
  if (has(({ code }) => /^(ERR_SSL_|ERR_TLS_|CERT_|SELF_SIGNED_|DEPTH_ZERO_|UNABLE_TO_(VERIFY|GET_ISSUER))/.test(code ?? ""))) {
    return "MONGODB_TLS_FAILED";
  }
  if (has(({ name, code }) => name === "MongoNetworkTimeoutError" ||
    ["ECONNREFUSED", "ECONNRESET", "ETIMEDOUT", "EHOSTUNREACH", "ENETUNREACH"].includes(code))) {
    return "MONGODB_NETWORK_FAILED";
  }
  if (has(({ name }) => name === "MongoServerSelectionError" || name === "MongooseServerSelectionError")) {
    return "MONGODB_SERVER_SELECTION_FAILED";
  }
  return "MONGODB_CONNECTION_FAILED";
}
