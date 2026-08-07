const express = require("express");
const productRoutes = require("../modules/products/product.routes");
const authRoutes = require("../modules/auth/auth.routes");
const uploadRoutes = require("../modules/uploads/upload.routes");

const router = express.Router();

router.use("/products", productRoutes);
router.use("/auth", authRoutes);
router.use("/uploads", uploadRoutes);

module.exports = router;
