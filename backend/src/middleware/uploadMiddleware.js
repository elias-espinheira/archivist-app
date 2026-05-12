const fs = require("fs");
const path = require("path");
const multer = require("multer");

const uploadDir = path.resolve(process.cwd(), "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const extension = path.extname(file.originalname || "") || ".jpg";
    const safeBaseName = path
      .basename(file.originalname || "cover", extension)
      .replace(/[^a-zA-Z0-9_-]/g, "-")
      .slice(0, 60);

    cb(null, `${Date.now()}-${safeBaseName}${extension.toLowerCase()}`);
  },
});

const allowedDocumentMimeTypes = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

const fileFilter = (_req, file, cb) => {
  const isCoverUpload = file.mimetype.startsWith("image/");
  const isDocumentUpload = allowedDocumentMimeTypes.has(file.mimetype);

  if (!isCoverUpload && !isDocumentUpload) {
    cb(new Error("Only image, PDF, DOC and DOCX uploads are allowed."));
    return;
  }

  cb(null, true);
};

const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 },
  fileFilter,
});

module.exports = upload;
