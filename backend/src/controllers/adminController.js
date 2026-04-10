import bcrypt from "bcryptjs";
import { StatusCodes } from "http-status-codes";
import User from "../models/User.js";
import LegalCase from "../models/Case.js";
import { getAdminAnalytics } from "../services/analyticsService.js";

export const getAdminDashboard = async (req, res) => {
  const analytics = await getAdminAnalytics();

  return res.status(StatusCodes.OK).json(analytics);
};

export const getAdvocates = async (req, res) => {
  const advocates = await User.find({ role: "advocate" }).sort({ createdAt: -1 });

  return res.status(StatusCodes.OK).json({
    advocates: advocates.map((advocate) => advocate.toSafeObject())
  });
};

export const createAdvocate = async (req, res) => {
  const { name, email, password, categories = [], availability = true } = req.body;
  const existingUser = await User.findOne({ email: email.toLowerCase() });

  if (existingUser) {
    return res.status(StatusCodes.CONFLICT).json({
      message: "A user with this email already exists"
    });
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const advocate = await User.create({
    name,
    email,
    password: hashedPassword,
    role: "advocate",
    categories,
    availability
  });

  return res.status(StatusCodes.CREATED).json({
    message: "Advocate created successfully",
    advocate: advocate.toSafeObject()
  });
};

export const updateAdvocate = async (req, res) => {
  const { advocateId } = req.params;
  const { name, categories, availability } = req.body;

  const advocate = await User.findOneAndUpdate(
    { _id: advocateId, role: "advocate" },
    {
      ...(name ? { name } : {}),
      ...(Array.isArray(categories) ? { categories } : {}),
      ...(typeof availability === "boolean" ? { availability } : {})
    },
    { new: true }
  );

  if (!advocate) {
    return res.status(StatusCodes.NOT_FOUND).json({
      message: "Advocate not found"
    });
  }

  return res.status(StatusCodes.OK).json({
    message: "Advocate updated successfully",
    advocate: advocate.toSafeObject()
  });
};

export const getLeads = async (req, res) => {
  const filters = {};

  if (req.query.status) {
    filters.status = req.query.status;
  }

  if (req.query.category) {
    filters.category = req.query.category;
  }

  const leads = await LegalCase.find(filters)
    .populate("clientId", "name email role")
    .populate("advocateId", "name email role availability categories")
    .sort({ createdAt: -1 })
    .lean();

  return res.status(StatusCodes.OK).json({
    leads
  });
};
