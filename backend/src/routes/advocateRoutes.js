import { Router } from "express";
import {
  getAdvocateDashboard,
  getAssignedCases,
  updateAvailability
} from "../controllers/advocateController.js";
import { authenticate, authorize } from "../middlewares/authMiddleware.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";
import { validateRequest } from "../middlewares/validateRequest.js";
import { updateAvailabilityValidation } from "../validators/advocateValidators.js";

const router = Router();

router.use(authenticate, authorize("advocate"));

router.get("/dashboard", asyncHandler(getAdvocateDashboard));
router.get("/assigned-cases", asyncHandler(getAssignedCases));
router.patch(
  "/availability",
  updateAvailabilityValidation,
  validateRequest,
  asyncHandler(updateAvailability)
);

export default router;
