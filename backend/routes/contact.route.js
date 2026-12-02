import express from "express";
import { rateLimit } from "express-rate-limit";
import { contactForm } from "../controllers/contact.controller.js";

export default function contactRoute() {
  const router = express.Router();
  const limitSubmissions = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { message: "Too many attempts. Please try again in a few minutes." },
  });

  router.post("/contact", limitSubmissions, express.json({ limit: "24kb" }), contactForm);
  return router;
}
