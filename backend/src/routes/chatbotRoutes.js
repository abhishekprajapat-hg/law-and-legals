import { Router } from "express";
import { chatbotReply } from "../controllers/chatbotController.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";
import { validateRequest } from "../middlewares/validateRequest.js";
import { chatbotMessageValidation } from "../validators/chatbotValidators.js";

const router = Router();

router.post("/", chatbotMessageValidation, validateRequest, asyncHandler(chatbotReply));

export default router;
