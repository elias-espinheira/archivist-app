const { Router } = require("express");
const upload = require("../middleware/uploadMiddleware");
const { uploadAsset } = require("../controllers/uploadController");

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    status: "ok",
    message: "Upload route ready",
    method: "POST",
    field: "file",
    accepts: ["image/*", "application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
  });
});

router.post("/", upload.single("file"), uploadAsset);

module.exports = router;
