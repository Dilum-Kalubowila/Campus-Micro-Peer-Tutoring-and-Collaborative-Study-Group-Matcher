
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Session = require("../models/Session");

module.exports = async function requireAuth(req, res, next) {
  let payload;
  try {
    const header = req.headers.authorization || "";
    const match = /^Bearer ([^\s]+)$/.exec(header);
    if (!match) {
      return res.status(401).json({
        success: false,
        message: "Authentication required"
      });
    }

    const token = match[1];
    payload = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"]
    });
  } catch (_error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });
  }

  if (!payload.sub || !payload.jti) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });
  }

  try {
    const user = await User.findById(payload.sub);
    if (!user || user.accountStatus !== "active") {
      return res.status(401).json({
        success: false,
        message: "Account unavailable"
      });
    }

    const session = await Session.findOne({
      userId: user._id,
      tokenId: payload.jti,
      expiresAt: { $gt: new Date() }
    });

    if (!session) {
      return res.status(401).json({
        success: false,
        message: "Session revoked or expired"
      });
    }

    req.user = user;
    req.tokenId = payload.jti;
    next();
  } catch (error) {
    next(error);
  }
};
