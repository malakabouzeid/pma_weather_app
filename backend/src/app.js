import express from "express";
import cors from "cors";
import weatherRoutes from "./routes/weatherRoutes.js";
import exportRoutes from "./routes/exportRoutes.js";
import { notFoundHandler, errorHandler } from "./middleware/errorMiddleware.js";

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: process.env.CLIENT_URL || "http://localhost:5173"
    })
  );
  app.use(express.json({ limit: "2mb" }));

  app.get("/api/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  app.use("/api", weatherRoutes);
  app.use("/api/export", exportRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
