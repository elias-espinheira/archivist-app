const env = require("../config/env");

function uploadCover(req, res) {
  if (!req.file) {
    res.status(400).json({ message: "No image file was provided." });
    return;
  }

  const relativePath = `/uploads/${req.file.filename}`;

  res.status(201).json({
    url: `${env.publicApiUrl}${relativePath}`,
    path: relativePath,
    filename: req.file.filename,
  });
}

module.exports = {
  uploadCover,
};
