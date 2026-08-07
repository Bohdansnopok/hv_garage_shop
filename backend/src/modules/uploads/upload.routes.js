const express = require("express");
const multer = require("multer");
const path = require("node:path");
const fs = require("node:fs");
const crypto = require("node:crypto");
const { authenticate, requireRole } = require("../../middleware/auth");
const HttpError = require("../../utils/http-error");

const uploadDirectory = path.resolve(__dirname, "../../../uploads");
fs.mkdirSync(uploadDirectory, { recursive: true });

const extensions = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "image/gif": ".gif" };
const upload = multer({
  storage: multer.diskStorage({
    destination: uploadDirectory,
    filename: (request, file, done) => done(null, `${Date.now()}-${crypto.randomBytes(8).toString("hex")}${extensions[file.mimetype] || ""}`),
  }),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (request, file, done) => extensions[file.mimetype] ? done(null, true) : done(new HttpError(415, "Підтримуються лише JPG, PNG, WEBP або GIF")),
});

const router = express.Router();
router.post("/image", authenticate, requireRole("admin"), upload.single("image"), (request, response, next) => {
  if (!request.file) return next(new HttpError(400, "Оберіть файл зображення"));
  const origin = `${request.protocol}://${request.get("host")}`;
  response.status(201).json({ data: { url: `${origin}/uploads/${request.file.filename}` } });
});

module.exports = router;
