
const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  resourceType: { type: String, enum: ["pdf", "document", "image", "video", "link", "other"], required: true },
  semesterId: { type: mongoose.Schema.Types.ObjectId, ref: "Semester", required: true },
  moduleId: { type: mongoose.Schema.Types.ObjectId, ref: "Module", required: true },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  storageKey: String,
  fileUrl: String,
  fileSize: Number,
  status: { type: String, enum: ["pending", "approved", "rejected", "removed"], default: "pending" }
}, { timestamps: true });
schema.index({ semesterId: 1, moduleId: 1, status: 1, createdAt: -1 });
module.exports = mongoose.model("Material", schema);
