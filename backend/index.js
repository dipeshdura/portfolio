import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import { once } from "node:events";
import { connectDB } from "./db/db.js";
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
  try {
    const app = createApp();
    await connectDB();
    const port = Number(process.env.PORT || 5000);
    const server = app.listen(port, "0.0.0.0");
    await once(server, "listening");
    console.log("Contact API listening on port", server.address().port);
  } catch (error) {
    console.error("API startup failed. Check the MongoDB connection and server configuration.", error.name);
    await mongoose.disconnect();
    process.exitCode = 1;
  }
}
