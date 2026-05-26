const path = require("path");
const env = require("../config/env");
const { generatePdfFirstPageCover } = require("../services/pdfCoverService");

async function uploadAsset(req, res, next) {
  if (!req.file) {
    res.status(400).json({ message: "No file was provided." });
    return;
  }

  try {
    const relativePath = `/uploads/${req.file.filename}`;
    const extension = path.extname(req.file.originalname || "").slice(1).toLowerCase();
    const kind = req.file.mimetype.startsWith("image/") ? "cover" : "document";
    let generatedCoverUrl = "";

    if (req.file.mimetype === "application/pdf") {
      try {
        const generated = await generatePdfFirstPageCover(req.file.path, req.file.originalname);
        generatedCoverUrl = `${env.publicApiUrl}/uploads/${generated.coverFilename}`;
      } catch (pdfError) {
        console.error("PDF cover generation failed:", pdfError.message);
      }
    }

    res.status(201).json({
      url: `${env.publicApiUrl}${relativePath}`,
      path: relativePath,
      filename: req.file.filename,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      extension,
      kind,
      generatedCoverUrl,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  uploadAsset,
};
