import { body } from "express-validator";

export const chatbotMessageValidation = [
  body("message")
    .trim()
    .isLength({ min: 5, max: 2000 })
    .withMessage("Message must be between 5 and 2000 characters")
];
