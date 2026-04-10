import { body, param } from "express-validator";

const validStatuses = ["new", "assigned", "in_progress", "closed"];

export const createCaseValidation = [
  body("category").trim().notEmpty().withMessage("Category is required"),
  body("description")
    .trim()
    .isLength({ min: 20, max: 5000 })
    .withMessage("Description must be between 20 and 5000 characters")
];

export const updateCaseStatusValidation = [
  param("caseId").isMongoId().withMessage("A valid case ID is required"),
  body("status")
    .isIn(validStatuses)
    .withMessage(`Status must be one of: ${validStatuses.join(", ")}`)
];

export const reassignCaseValidation = [
  param("caseId").isMongoId().withMessage("A valid case ID is required"),
  body("advocateId").isMongoId().withMessage("A valid advocate ID is required")
];
