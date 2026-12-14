const express = require("express");
const requireAuth = require("../middleware/requireAuth");
const Semester = require("../models/Semester");

const router = express.Router();

router.get("/", requireAuth, async (_req, res, next) => {
  try {
    const semesters = await Semester.find({ isActive: true })
      .sort({ semesterNumber: 1 })
      .select("semesterNumber name description isActive");

    return res.status(200).json({
      success: true,
      message: "Semesters retrieved",
      data: semesters
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
