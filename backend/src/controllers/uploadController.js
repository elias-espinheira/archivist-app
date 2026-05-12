const path = require("path");
const env = require("../config/env");

function uploadAsset(req, res) {
  if (!req.file) {
    res.status(400).json({ message: "No file was provided." });
    return;
  }

  const relativePath = `/uploads/${req.file.filename}`;
  const extension = path.extname(req.file.originalname || "").slice(1).toLowerCase();
  const kind = req.file.mimetype.startsWith("image/") ? "cover" : "document";

  res.status(201).json({
    url: `${env.publicApiUrl}${relativePath}`,
    path: relativePath,
    filename: req.file.filename,
    originalName: req.file.originalname,
    mimeType: req.file.mimetype,
    extension,
    kind,
  });
}

module.exports = {
  uploadAsset,
};
