import { body, param } from "express-validator";

export const updateAvailabilityValidation = [
  body("availability").isBoolean().withMessage("Availability must be a boolean")
];

export const createAdvocateValidation = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("A valid email is required"),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long"),
  body("categories")
    .optional()
    .isArray()
    .withMessage("Categories must be an array"),
  body("categories.*")
    .optional()
    .isString()
    .withMessage("Each category must be a string"),
  body("availability")
    .optional()
    .isBoolean()
    .withMessage("Availability must be a boolean")
];

export const updateAdvocateValidation = [
  param("advocateId").isMongoId().withMessage("A valid advocate ID is required"),
  body("name").optional().trim().notEmpty().withMessage("Name cannot be empty"),
  body("categories")
    .optional()
    .isArray()
    .withMessage("Categories must be an array"),
  body("categories.*")
    .optional()
    .isString()
    .withMessage("Each category must be a string"),
  body("availability")
    .optional()
    .isBoolean()
    .withMessage("Availability must be a boolean")
];
