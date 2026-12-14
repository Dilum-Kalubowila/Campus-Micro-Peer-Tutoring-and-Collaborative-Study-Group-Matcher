const { body, validationResult } = require("express-validator");

const allowedFields = new Set(["fullName", "currentSemester"]);

const updateProfileValidation = [
  body("fullName")
    .optional()
    .isString().bail()
    .withMessage("Full name must be a string")
    .trim()
    .notEmpty().bail()
    .withMessage("Full name must not be empty")
    .isLength({ min: 2, max: 100 })
    .withMessage("Full name must be between 2 and 100 characters"),

  body("currentSemester")
    .optional()
    .custom((value) => {
      if (typeof value !== "number" ||
          !Number.isInteger(value) ||
          value < 1 ||
          value > 8) {
        throw new Error(
          "Current semester must be an integer from 1 to 8"
        );
      }
      return true;
    }),

  body()
    .custom((value, { req }) => {
      const requestBody = req.body;
      if (!requestBody ||
          typeof requestBody !== "object" ||
          Array.isArray(requestBody)) {
        throw new Error("Request body must be a JSON object");
      }

      const unexpectedFields = Object.keys(requestBody).filter(
        field => !allowedFields.has(field)
      );

      if (unexpectedFields.length > 0) {
        throw new Error(
          `Unexpected field${unexpectedFields.length === 1 ? "" : "s"}: ${unexpectedFields.join(", ")}`
        );
      }

      if (Object.keys(requestBody).length === 0) {
        throw new Error("Provide at least one profile field to update");
      }

      return true;
    })
];

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map(error => ({
        field: error.path || "body",
        message: error.msg
      }))
    });
  }
  next();
}

module.exports = {
  updateProfileValidation,
  validate
};
