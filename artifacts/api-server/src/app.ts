import express, { type Express } from "express";
import cors from "cors";
import path from "node:path";
import { existsSync } from "node:fs";
import pinoHttp from "pino-http";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();

const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",").map((origin) => origin.trim()).filter(Boolean)
  : [];

// Trust proxy when running behind a platform/load balancer (Railway, Render, etc.)
app.set("trust proxy", 1);

// Security headers
app.use(helmet());

// Basic rate limiting (configurable via env)
const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS ?? String(15 * 60 * 1000)); // 15 minutes
const maxRequests = Number(process.env.RATE_LIMIT_MAX ?? String(100));
const limiter = rateLimit({ windowMs, max: maxRequests });
app.use(limiter);

const corsMiddleware = cors({
  origin(origin, callback) {
    // Allow non-browser requests (no Origin header).
    if (!origin) {
      callback(null, true);
      return;
    }

    if (allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }

    callback(new Error("CORS origin denied"));
  },
  credentials: true,
});

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(corsMiddleware);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1", router);

// Health check endpoint for deployment platforms
app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Serve frontend static files in production
if (process.env.NODE_ENV === "production") {
  const frontendDist = path.resolve(import.meta.dirname, "../../adah-foundation/dist");
  const frontendIndex = path.resolve(frontendDist, "index.html");

  if (existsSync(frontendIndex)) {
    app.use(express.static(frontendDist));

    // SPA fallback: serve index.html for all unmatched routes.
    app.get("*", (_req, res) => {
      res.sendFile(frontendIndex);
    });
  } else {
    logger.info(
      { frontendDist },
      "Frontend build not found; running backend-only mode",
    );
  }
}

export default app;
