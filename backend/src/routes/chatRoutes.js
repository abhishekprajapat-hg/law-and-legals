import { Router } from "express";
import { createMessage, getMessages } from "../controllers/chatController.js";
import { authenticate } from "../middlewares/authMiddleware.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";
import { validateRequest } from "../middlewares/validateRequest.js";
import { caseIdValidation, createMessageValidation } from "../validators/chatValidators.js";

const router = Router();

router.use(authenticate);

router.get("/cases/:caseId/messages", caseIdValidation, validateRequest, asyncHandler(getMessages));
router.post(
  "/cases/:caseId/messages",
  createMessageValidation,
  validateRequest,
  asyncHandler(createMessage)
);

export default router;
