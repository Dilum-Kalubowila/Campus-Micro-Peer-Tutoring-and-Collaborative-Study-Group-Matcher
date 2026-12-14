const express = require("express");
const requireAuth = require("../middleware/requireAuth");
const userController = require("../controllers/userController");
const {
  updateProfileValidation,
  validate
} = require("../validators/profileValidator");

const router = express.Router();

router.get("/me", requireAuth, userController.getProfile);
router.patch(
  "/me",
  requireAuth,
  updateProfileValidation,
  validate,
  userController.updateProfile
);

module.exports = router;
