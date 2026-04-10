import { Router } from "express";
import {
  createCase,
  getCases,
  getCaseSummary,
  reassignCase,
  updateCaseStatus
} from "../controllers/caseController.js";
import { authenticate, authorize } from "../middlewares/authMiddleware.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";
import { validateRequest } from "../middlewares/validateRequest.js";
import {
  createCaseValidation,
  reassignCaseValidation,
  updateCaseStatusValidation
} from "../validators/caseValidators.js";

const router = Router();

router.use(authenticate);

router.get("/", asyncHandler(getCases));
router.get("/summary", asyncHandler(getCaseSummary));
router.post("/", authorize("client"), createCaseValidation, validateRequest, asyncHandler(createCase));
router.patch(
  "/:caseId/status",
  authorize("advocate", "admin"),
  updateCaseStatusValidation,
  validateRequest,
  asyncHandler(updateCaseStatus)
);
router.patch(
  "/:caseId/reassign",
  authorize("admin"),
  reassignCaseValidation,
  validateRequest,
  asyncHandler(reassignCase)
);

export default router;
