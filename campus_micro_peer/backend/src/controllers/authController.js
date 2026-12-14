const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const User = require("../models/User");
const Session = require("../models/Session");

function publicUser(user) {
  return {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    currentSemester: user.currentSemester,
    role: user.role
  };
}

// Register student
async function register(req, res) {
  try {
    const {
      fullName,
      email,
      password,
      currentSemester
    } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered"
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await User.create({
      fullName,
      email,
      passwordHash,
      currentSemester,
      role: "student"
    });

    res.status(201).json({
      success: true,
      message: "Registration successful",
      data: publicUser(user)
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Email already registered"
      });
    }

    res.status(500).json({
      success: false,
      message: "Registration failed"
    });
  }
};

// Login student
async function login(req, res) {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email })
      .select("+passwordHash");

    if (!user ||
        !(await bcrypt.compare(password, user.passwordHash)) ||
        user.accountStatus !== "active") {

      return res.status(401).json({
        success: false,
        message: "Invalid credentials or unavailable account"
      });
    }

    const tokenId = crypto.randomUUID();

    const token = jwt.sign(
      {
        sub: user._id.toString(),
        jti: tokenId
      },
      process.env.JWT_SECRET,
      {
        algorithm: "HS256",
        expiresIn: process.env.JWT_EXPIRES_IN || "1h"
      }
    );

    const decoded = jwt.decode(token);

    await Session.create({
      userId: user._id,
      tokenId,
      expiresAt: new Date(decoded.exp * 1000)
    });

    res.json({
      success: true,
      message: "Login successful",
      data: {
        accessToken: token,
        user: publicUser(user)
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Login failed"
    });
  }
};

// Logout student
async function logout(req, res) {
  try {
    await Session.deleteOne({
      userId: req.user._id,
      tokenId: req.tokenId
    });

    res.json({
      success: true,
      message: "Logout successful"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Logout failed"
    });
  }
};

// Export all authentication functions
module.exports = {
  register,
  login,
  logout
};