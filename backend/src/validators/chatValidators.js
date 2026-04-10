import { body, param } from "express-validator";

export const caseIdValidation = [
  param("caseId").isMongoId().withMessage("A valid case ID is required")
];

export const createMessageValidation = [
  param("caseId").isMongoId().withMessage("A valid case ID is required"),
  body("message")
    .trim()
    .isLength({ min: 1, max: 2000 })
    .withMessage("Message must be between 1 and 2000 characters")
];
