import { StatusCodes } from "http-status-codes";
import LegalCase from "../models/Case.js";
import User from "../models/User.js";
import { getDashboardSummary } from "../services/analyticsService.js";

export const getAdvocateDashboard = async (req, res) => {
  const dashboard = await getDashboardSummary(req.user);

  return res.status(StatusCodes.OK).json(dashboard);
};

export const getAssignedCases = async (req, res) => {
  const legalCases = await LegalCase.find({ advocateId: req.user.id })
    .populate("clientId", "name email role")
    .populate("advocateId", "name email role availability categories")
    .sort({ createdAt: -1 })
    .lean();

  return res.status(StatusCodes.OK).json({
    cases: legalCases
  });
};

export const updateAvailability = async (req, res) => {
  const { availability } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user.id,
    { availability },
    {
      new: true
    }
  );

  return res.status(StatusCodes.OK).json({
    message: "Availability updated",
    user: user?.toSafeObject()
  });
};
