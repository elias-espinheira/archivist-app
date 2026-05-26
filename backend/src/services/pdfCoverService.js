const fs = require("fs/promises");
const path = require("path");
const { createCanvas } = require("@napi-rs/canvas");

function sanitizeBaseName(filename) {
  const ext = path.extname(filename || "");
  return path
    .basename(filename || "book", ext)
    .replace(/[^a-zA-Z0-9_-]/g, "-")
    .slice(0, 60);
}

async function generatePdfFirstPageCover(filePath, originalName) {
  const pdfjsLib = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const bytes = await fs.readFile(filePath);
  const data = new Uint8Array(bytes);
  const pdf = await pdfjsLib.getDocument({ data, disableWorker: true }).promise;
  const page = await pdf.getPage(1);
  const viewport = page.getViewport({ scale: 1.5 });
  const canvas = createCanvas(Math.floor(viewport.width), Math.floor(viewport.height));
  const context = canvas.getContext("2d");

  await page.render({
    canvasContext: context,
    viewport,
  }).promise;

  const baseName = sanitizeBaseName(originalName);
  const coverFilename = `${Date.now()}-${baseName}-cover.png`;
  const coverPath = path.resolve(path.dirname(filePath), coverFilename);
  await fs.writeFile(coverPath, canvas.toBuffer("image/png"));
  return {
    coverFilename,
    coverPath,
  };
}

module.exports = {
  generatePdfFirstPageCover,
};
