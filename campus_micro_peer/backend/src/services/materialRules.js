
const Module = require("../models/Module");

/**
 * Call this from the authenticated material-create controller.
 * Never trust the semester number sent by the client.
 */
async function validateMaterialSemester({ user, semesterId, moduleId }) {
  const requestedModule = await Module.findById(moduleId);
  if (!requestedModule) {
    const error = new Error("Module not found");
    error.status = 404;
    throw error;
  }

  if (String(requestedModule.semesterId) !== String(semesterId)) {
    const error = new Error("Selected module does not belong to the selected semester");
    error.status = 400;
    throw error;
  }

  // User.currentSemester is loaded from the database by authentication middleware.
  const userSemester = await require("../models/Semester").findOne({
    semesterNumber: user.currentSemester
  });

  if (!userSemester || String(userSemester._id) !== String(semesterId)) {
    const error = new Error("You can upload materials only to your registered semester");
    error.status = 403;
    error.code = "SEMESTER_UPLOAD_FORBIDDEN";
    throw error;
  }
}

module.exports = { validateMaterialSemester };
