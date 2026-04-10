import { StatusCodes } from "http-status-codes";
import LegalCase from "../models/Case.js";
import User from "../models/User.js";
import { assignAdvocateRoundRobin, syncAssignmentPointer } from "../services/assignmentService.js";
import { buildCaseFilter } from "../services/caseAccessService.js";
import { getDashboardSummary } from "../services/analyticsService.js";

export const createCase = async (req, res) => {
  const { category, description } = req.body;
  const assignedAdvocate = await assignAdvocateRoundRobin(category);

  const legalCase = await LegalCase.create({
    clientId: req.user.id,
    advocateId: assignedAdvocate?._id || null,
    category,
    description,
    status: assignedAdvocate ? "assigned" : "new"
  });

  const populatedCase = await LegalCase.findById(legalCase._id)
    .populate("clientId", "name email role")
    .populate("advocateId", "name email role availability")
    .lean();

  return res.status(StatusCodes.CREATED).json({
    message: assignedAdvocate
      ? "Case submitted and advocate assigned"
      : "Case submitted. No advocate is currently available for this category.",
    case: populatedCase
  });
};

export const getCases = async (req, res) => {
  const filters = {};

  if (req.query.status) {
    filters.status = req.query.status;
  }

  if (req.query.category) {
    filters.category = req.query.category;
  }

  const legalCases = await LegalCase.find(buildCaseFilter(req.user, filters))
    .populate("clientId", "name email role")
    .populate("advocateId", "name email role availability categories")
    .sort({ createdAt: -1 })
    .lean();

  return res.status(StatusCodes.OK).json({
    cases: legalCases
  });
};

export const getCaseSummary = async (req, res) => {
  const dashboard = await getDashboardSummary(req.user);

  return res.status(StatusCodes.OK).json(dashboard);
};

export const updateCaseStatus = async (req, res) => {
  const { caseId } = req.params;
  const { status } = req.body;

  const legalCase = await LegalCase.findById(caseId);

  if (!legalCase) {
    return res.status(StatusCodes.NOT_FOUND).json({
      message: "Case not found"
    });
  }

  if (req.user.role === "advocate" && legalCase.advocateId?.toString() !== req.user.id) {
    return res.status(StatusCodes.FORBIDDEN).json({
      message: "You can only update your assigned cases"
    });
  }

  legalCase.status = status;
  await legalCase.save();

  const populatedCase = await LegalCase.findById(caseId)
    .populate("clientId", "name email role")
    .populate("advocateId", "name email role availability")
    .lean();

  return res.status(StatusCodes.OK).json({
    message: "Case status updated",
    case: populatedCase
  });
};

export const reassignCase = async (req, res) => {
  const { caseId } = req.params;
  const { advocateId } = req.body;

  const [legalCase, advocate] = await Promise.all([
    LegalCase.findById(caseId),
    User.findOne({ _id: advocateId, role: "advocate" })
  ]);

  if (!legalCase) {
    return res.status(StatusCodes.NOT_FOUND).json({
      message: "Case not found"
    });
  }

  if (!advocate) {
    return res.status(StatusCodes.NOT_FOUND).json({
      message: "Advocate not found"
    });
  }

  legalCase.advocateId = advocate._id;
  legalCase.status = "assigned";
  await legalCase.save();
  await syncAssignmentPointer(legalCase.category, advocate._id);

  const populatedCase = await LegalCase.findById(caseId)
    .populate("clientId", "name email role")
    .populate("advocateId", "name email role availability categories")
    .lean();

  return res.status(StatusCodes.OK).json({
    message: "Case reassigned successfully",
    case: populatedCase
  });
};
