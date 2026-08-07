const express = require("express");
const { rateLimit } = require("express-rate-limit");
const controller = require("./auth.controller");
const asyncHandler = require("../../utils/async-handler");
const { authenticate } = require("../../middleware/auth");

const router = express.Router();
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "Too many attempts, please try again later" },
});

router.post("/register", authLimiter, asyncHandler(controller.register));
router.post("/login", authLimiter, asyncHandler(controller.login));
router.get("/me", authenticate, asyncHandler(controller.me));

module.exports = router;
