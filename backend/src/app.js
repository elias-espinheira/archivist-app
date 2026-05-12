const express = require("express");
const path = require("path");
const cors = require("cors");
const env = require("./config/env");
const bookRoutes = require("./routes/bookRoutes");
const uploadRoutes = require("./routes/uploadRoutes");

const app = express();
const routeInventory = [
  "GET /",
  "GET /health",
  "GET /api/health",
  "GET /books",
  "POST /books",
  "GET /books/:id",
  "PUT /books/:id",
  "DELETE /books/:id",
  "GET /upload",
  "POST /upload",
  "GET /api/books",
  "POST /api/books",
  "GET /api/books/:id",
  "PUT /api/books/:id",
  "DELETE /api/books/:id",
  "POST /api/upload",
];

function backendStatus() {
  return {
    status: "ok",
    message: "Archivist backend",
    service: "archivist-backend",
    environment: env.nodeEnv,
  };
}

app.use(
  cors({
    origin: env.clientOrigin === "*" ? true : env.clientOrigin,
  })
);
app.use(express.json({ limit: "10mb" }));
app.use("/uploads", express.static(path.resolve(process.cwd(), "uploads")));

app.get("/", (_req, res) => {
  res.json(backendStatus());
});

app.get("/health", (_req, res) => {
  res.json(backendStatus());
});
app.get("/api/health", (_req, res) => {
  res.json(backendStatus());
});

app.use("/books", bookRoutes);
app.use("/api/books", bookRoutes);
app.use("/upload", uploadRoutes);
app.use("/api/upload", uploadRoutes);

app.use((error, _req, res, _next) => {
  const message = error.message || "Unexpected server error.";
  const statusCode = error.statusCode || 500;
  res.status(statusCode).json({ message });
});

app.locals.routeInventory = routeInventory;

module.exports = app;
