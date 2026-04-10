import { Router } from "express";
import {
  createAdvocate,
  getAdminDashboard,
  getAdvocates,
  getLeads,
  updateAdvocate
} from "../controllers/adminController.js";
import { authenticate, authorize } from "../middlewares/authMiddleware.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";
import { validateRequest } from "../middlewares/validateRequest.js";
import {
  createAdvocateValidation,
  updateAdvocateValidation
} from "../validators/advocateValidators.js";

const router = Router();

router.use(authenticate, authorize("admin"));

router.get("/dashboard", asyncHandler(getAdminDashboard));
router.get("/advocates", asyncHandler(getAdvocates));
router.post("/advocates", createAdvocateValidation, validateRequest, asyncHandler(createAdvocate));
router.patch(
  "/advocates/:advocateId",
  updateAdvocateValidation,
  validateRequest,
  asyncHandler(updateAdvocate)
);
router.get("/leads", asyncHandler(getLeads));

export default router;
