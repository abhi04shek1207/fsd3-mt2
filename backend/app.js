import express from "express";
import helmet from "helmet";
import mongoose from "mongoose";
import { fileURLToPath } from "node:url";
import items from "./routes/item.routes.js";
import dashboard from "./routes/dashboard.routes.js";
const app = express();
app.use(helmet(), express.json({ limit: "16kb" }));
app.use("/api", (req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});
app.get("/api/storage", (req, res) =>
  res.json({ temporary: !!app.locals.demo }),
);
app.get("/api/health", (req, res) =>
  res.sendStatus(mongoose.connection.readyState === 1 ? 200 : 503),
);
app.use("/api/items", items);
app.use("/api/dashboard", dashboard);
app.use("/api", (req, res) =>
  res.status(404).json({ error: "Unknown endpoint." }),
);
app.use(
  express.static(fileURLToPath(new URL("../frontend/dist/", import.meta.url))),
);
app.use((err, req, res, next) => {
  const status =
    err.status ||
    (["ValidationError", "CastError"].includes(err.name) ? 400 : 500);
  const error = err.errors
    ? "Check these fields: " + Object.keys(err.errors).join(", ")
    : status === 500
      ? "Database unavailable. Try again."
      : "Invalid request or report ID.";
  res.status(status).json({ error });
});
export default app;
