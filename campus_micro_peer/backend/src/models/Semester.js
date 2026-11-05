
const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  semesterNumber: { type: Number, required: true, unique: true, min: 1, max: 8 },
  name: { type: String, required: true },
  description: String,
  isActive: { type: Boolean, default: true }
}, { timestamps: true });
module.exports = mongoose.model("Semester", schema);
