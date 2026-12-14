function publicProfile(user) {
  return {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    currentSemester: user.currentSemester,
    role: user.role,
    profileImage: user.profileImage,
    availability: user.availability
  };
}

async function getProfile(req, res, next) {
  try {
    return res.status(200).json({
      success: true,
      message: "Profile retrieved",
      data: publicProfile(req.user)
    });
  } catch (error) {
    next(error);
  }
}

async function updateProfile(req, res, next) {
  try {
    if (Object.prototype.hasOwnProperty.call(req.body, "fullName")) {
      req.user.fullName = req.body.fullName;
    }
    if (Object.prototype.hasOwnProperty.call(req.body, "currentSemester")) {
      req.user.currentSemester = req.body.currentSemester;
    }

    await req.user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated",
      data: publicProfile(req.user)
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Invalid profile data"
      });
    }
    next(error);
  }
}

module.exports = {
  getProfile,
  updateProfile
};
