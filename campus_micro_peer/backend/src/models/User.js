const mongoose = require("mongoose");

const availabilitySchema = new mongoose.Schema({
  day: { type: String, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  timezone: { type: String, default: "Asia/Colombo" }
}, { _id: false });

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 100
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },

  passwordHash: {
    type: String,
    required: true,
    select: false
  },

  role: {
    type: String,
    enum: ["student", "admin"],
    default: "student"
  },

  currentSemester: {
    type: Number,
    min: 1,
    max: 8,
    required: true,
    validate: Number.isInteger
  },

  profileImage: String,

  modulesCanHelpWith: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Module"
  }],

  modulesNeedingHelp: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Module"
  }],

  availability: [availabilitySchema],

  accountStatus: {
    type: String,
    enum: ["active", "suspended"],
    default: "active"
  }

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);