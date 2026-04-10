import { Router } from "express";
import { getCurrentUser, login, signup } from "../controllers/authController.js";
import { authenticate } from "../middlewares/authMiddleware.js";
import { validateRequest } from "../middlewares/validateRequest.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";
import { loginValidation, signupValidation } from "../validators/authValidators.js";

const router = Router();

router.post("/signup", signupValidation, validateRequest, asyncHandler(signup));
router.post("/login", loginValidation, validateRequest, asyncHandler(login));
router.get("/me", authenticate, asyncHandler(getCurrentUser));

export default router;
