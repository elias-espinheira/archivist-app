const { Router } = require("express");
const upload = require("../middleware/uploadMiddleware");
const { uploadCover } = require("../controllers/uploadController");

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    status: "ok",
    message: "Upload route ready",
    method: "POST",
    field: "cover",
  });
});

router.post("/", upload.single("cover"), uploadCover);

module.exports = router;
