
const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  moduleCode: { type: String, required: true, trim: true },
  moduleName: { type: String, required: true, trim: true },
  description: String,
  semesterId: { type: mongoose.Schema.Types.ObjectId, ref: "Semester", required: true },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });
schema.index({ moduleCode: 1, semesterId: 1 }, { unique: true });
module.exports = mongoose.model("Module", schema);
