const express = require("express");
const { rateLimit } = require("express-rate-limit");

const controller =
  require("../controllers/authController");

const requireAuth =
  require("../middleware/requireAuth");

const {
  registerValidation,
  loginValidation,
  validate
} = require("../validators/authValidator");

const router = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  message: {
    success: false,
    message: "Too many attempts. Try again later."
  }
});

router.post(
  "/register",
  authLimiter,
  registerValidation,
  validate,
  controller.register
);

router.post(
  "/login",
  authLimiter,
  loginValidation,
  validate,
  controller.login
);

router.post(
  "/logout",
  requireAuth,
  controller.logout
);

module.exports = router;