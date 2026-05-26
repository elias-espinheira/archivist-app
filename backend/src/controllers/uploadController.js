const path = require("path");
const env = require("../config/env");
const { generatePdfFirstPageCover } = require("../services/pdfCoverService");
const PDF_COVER_TIMEOUT_MS = 7000;

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      setTimeout(() => reject(new Error(`PDF cover generation timed out after ${ms}ms`)), ms);
    }),
  ]);
}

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
        const generated = await withTimeout(
          generatePdfFirstPageCover(req.file.path, req.file.originalname),
          PDF_COVER_TIMEOUT_MS
        );
        generatedCoverUrl = `${env.publicApiUrl}/uploads/${generated.coverFilename}`;
        console.log("pdf_cover_generation_success", {
          filename: req.file.filename,
          generatedCoverUrl,
        });
      } catch (pdfError) {
        console.error("pdf_cover_generation_failed", {
          filename: req.file.filename,
          reason: pdfError.message,
        });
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
