import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();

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
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1", router);

// Health check endpoint for Render
app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Serve frontend static files in production
if (process.env.NODE_ENV === "production") {
  import("path").then(({ resolve }) => {
    const frontendDist = resolve(import.meta.dirname, "../../adah-foundation/dist");
    app.use(express.static(frontendDist));

    // SPA fallback: serve index.html for all unmatched routes
    app.get("*", (_req, res) => {
      res.sendFile(resolve(frontendDist, "index.html"));
    });
  });
}

export default app;
