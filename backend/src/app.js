const express = require("express");
const path = require("path");
const cors = require("cors");
const env = require("./config/env");
const bookRoutes = require("./routes/bookRoutes");
const uploadRoutes = require("./routes/uploadRoutes");

const app = express();

app.use(
  cors({
    origin: env.clientOrigin === "*" ? true : env.clientOrigin,
  })
);
app.use(express.json({ limit: "10mb" }));
app.use("/uploads", express.static(path.resolve(process.cwd(), "uploads")));

app.get("/", (_req, res) => {
  res.json({ status: "ok", message: "Archivist backend" });
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok", message: "Archivist backend", service: "archivist-backend" });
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

module.exports = app;
