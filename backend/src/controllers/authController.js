import bcrypt from "bcryptjs";
import { StatusCodes } from "http-status-codes";
import User from "../models/User.js";
import { generateToken } from "../services/tokenService.js";

export const signup = async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email: email.toLowerCase() });

  if (existingUser) {
    return res.status(StatusCodes.CONFLICT).json({
      message: "An account with this email already exists"
    });
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: "client",
    categories: [],
    availability: false
  });

  return res.status(StatusCodes.CREATED).json({
    message: "Account created successfully",
    token: generateToken(user),
    user: user.toSafeObject()
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email: email.toLowerCase() }).select("+password");

  if (!user) {
    return res.status(StatusCodes.UNAUTHORIZED).json({
      message: "Invalid email or password"
    });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return res.status(StatusCodes.UNAUTHORIZED).json({
      message: "Invalid email or password"
    });
  }

  return res.status(StatusCodes.OK).json({
    message: "Login successful",
    token: generateToken(user),
    user: user.toSafeObject()
  });
};

export const getCurrentUser = async (req, res) => {
  const user = await User.findById(req.user.id);

  return res.status(StatusCodes.OK).json({
    user: user?.toSafeObject()
  });
};
