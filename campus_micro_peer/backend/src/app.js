require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const User = require("./models/User");
const Session = require("./models/Session");
const Semester = require("./models/Semester");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const semesterRoutes = require("./routes/semesterRoutes");
const { initializeSemesters } = require("./services/semesterService");

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL ||
    "http://localhost:5173"
}));

app.use(express.json({ limit: "1mb" }));

app.get("/api/v1/health", (req, res) => {
  res.json({
    success: true,
    message: "Campus Peer Learning API is running"
  });
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/semesters", semesterRoutes);

app.use((err, req, res, next) => {
  const status = err.status === 400 ? 400 : 500;

  res.status(status).json({
    success: false,
    message: status === 400
      ? "Invalid request"
      : "Internal server error"
  });
});

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    if (!process.env.JWT_SECRET ||
        process.env.JWT_SECRET.length < 32) {
      throw new Error("Configure a strong JWT_SECRET");
    }

    await connectDB();

    await Promise.all([
      User.init(),
      Session.init(),
      Semester.init()
    ]);
    await initializeSemesters();

    app.listen(PORT, () => {
      console.log(`API listening on port ${PORT}`);
    });

  } catch (error) {
    console.error("Startup failed:", error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  start();
}

module.exports = {
  app,
  start
};