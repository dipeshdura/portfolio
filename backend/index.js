import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import { once } from "node:events";
import { connectDB, describeMongoStartupFailure } from "./db/db.js";
import contactRoute from "./routes/contact.route.js";

dotenv.config();

export function createApp({
  allowedOrigins = process.env.FRONTEND_ORIGINS || "http://localhost:5173",
  trustProxyHops = Number(process.env.TRUST_PROXY_HOPS || 0),
  checkDatabase = async () => {
    if (mongoose.connection.readyState !== 1) throw new Error("Database unavailable");
    await mongoose.connection.db.admin().command({ ping: 1 }, { timeoutMS: 1500 });
  },
} = {}) {
  if (!Number.isInteger(trustProxyHops) || trustProxyHops < 0) {
    throw new Error("TRUST_PROXY_HOPS must be a non-negative integer");
  }

  const app = express();
  const origins = allowedOrigins.split(",").map((origin) => origin.trim()).filter(Boolean);
  app.disable("x-powered-by");
  app.set("trust proxy", trustProxyHops || false);
  app.use(cors({ origin: origins, methods: ["GET", "POST"], allowedHeaders: ["Content-Type"] }));

  app.get("/health", async (_request, response) => {
    response.set("Cache-Control", "no-store");
    try {
      await checkDatabase();
      response.json({ status: "ready" });
    } catch {
      response.status(503).json({ status: "unavailable" });
    }
  });

  app.use("/api", contactRoute());
  app.use((_request, response) => response.status(404).json({ message: "Not found." }));

  app.use((error, _request, response, next) => {
    if (response.headersSent) return next(error);
    if (error.type === "entity.parse.failed") {
      return response.status(400).json({ message: "Invalid JSON." });
    }
    if (error.type === "entity.too.large") {
      return response.status(413).json({ message: "The submission is too large." });
    }
    if (error.status >= 400 && error.status < 500) {
      return response.status(error.status).json({ message: "Invalid request." });
    }

    console.error("Contact API request failed.", error.name);
    return response.status(500).json({ message: "Unable to process the request right now." });
  });

  return app;
}

if (import.meta.main) {
  let stage = "configuration";
  try {
    const app = createApp();
    const port = Number(process.env.PORT || 5000);
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
      throw Object.assign(new Error("PORT must be an integer from 1 to 65535"), { code: "PORT_INVALID" });
    }

    console.info("API startup configuration:", {
      nodeVersion: process.version,
      port,
      portSource: process.env.PORT ? "environment" : "default",
      trustProxyHops: app.get("trust proxy") || 0,
      frontendOriginsConfigured: Boolean(process.env.FRONTEND_ORIGINS?.trim()),
    });

    stage = "mongodb";
    await connectDB();

    stage = "listen";
    const server = app.listen(port, "0.0.0.0");
    await once(server, "listening");
    console.log("Contact API listening on port", server.address().port);
  } catch (error) {
    if (stage === "mongodb") {
      console.error("API startup failed [mongodb]:", describeMongoStartupFailure(error));
    } else if (stage === "listen") {
      const reason = ["EADDRINUSE", "EACCES"].includes(error.code) ? error.code : "PORT_BIND_FAILED";
      console.error("API startup failed [listen]:", reason);
    } else {
      const reason = error.code === "PORT_INVALID" ? "PORT_INVALID" : "CHECK_TRUST_PROXY_HOPS";
      console.error("API startup failed [configuration]:", reason);
    }
    await mongoose.disconnect().catch(() => {});
    process.exitCode = 1;
  }
}
