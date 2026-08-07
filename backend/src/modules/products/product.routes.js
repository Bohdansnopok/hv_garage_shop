const express = require("express");
const controller = require("./product.controller");
const asyncHandler = require("../../utils/async-handler");
const {
  authenticate,
  requireRole,
} = require("../../middleware/auth");

const router = express.Router();

router.get("/", asyncHandler(controller.getProducts));
router.get("/stats", authenticate, requireRole("admin"), asyncHandler(controller.getStats));
router.get("/slug/:slug", asyncHandler(controller.getProductBySlug));
router.get("/:id", asyncHandler(controller.getProduct));
router.post(
  "/",
  authenticate,
  requireRole("admin"),
  asyncHandler(controller.createProduct),
);
router.patch(
  "/:id",
  authenticate,
  requireRole("admin"),
  asyncHandler(controller.updateProduct),
);
router.delete(
  "/:id",
  authenticate,
  requireRole("admin"),
  asyncHandler(controller.deleteProduct),
);

module.exports = router;
