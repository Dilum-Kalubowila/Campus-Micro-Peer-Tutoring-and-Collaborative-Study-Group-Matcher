const { body, validationResult } =
  require("express-validator");

const registerValidation = [
  body("fullName")
    .isString()
    .bail()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("Enter a valid full name"),

  body("email")
    .isString()
    .bail()
    .trim()
    .isEmail()
    .withMessage("Invalid email")
    .toLowerCase(),

  body("password")
    .isString()
    .bail()
    .isLength({ min: 8 })
    .withMessage("Minimum 8 characters required")
    .custom(value =>
      Buffer.byteLength(value, "utf8") <= 72
    )
    .withMessage("Password is too long"),

  body("currentSemester")
    .isInt({ min: 1, max: 8 })
    .withMessage("Select a semester from 1 to 8")
    .toInt()
];

const loginValidation = [
  body("email")
    .isString()
    .bail()
    .trim()
    .isEmail()
    .toLowerCase(),

  body("password")
    .isString()
    .bail()
    .notEmpty()
    .custom(value =>
      Buffer.byteLength(value, "utf8") <= 72
    )
];

function validate(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map(error => ({
        field: error.path,
        message: error.msg
      }))
    });
  }

  next();
}

module.exports = {
  registerValidation,
  loginValidation,
  validate
};