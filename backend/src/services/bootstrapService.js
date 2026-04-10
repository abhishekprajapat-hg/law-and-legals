import bcrypt from "bcryptjs";
import User from "../models/User.js";
import env from "../config/env.js";

export const ensureAdminUser = async () => {
  const hashedPassword = await bcrypt.hash(env.adminPassword, 12);
  const existingUserWithAdminEmail = await User.findOne({
    email: env.adminEmail.toLowerCase()
  }).select("+password");

  if (existingUserWithAdminEmail) {
    existingUserWithAdminEmail.name = env.adminName;
    existingUserWithAdminEmail.email = env.adminEmail.toLowerCase();
    existingUserWithAdminEmail.password = hashedPassword;
    existingUserWithAdminEmail.role = "admin";
    existingUserWithAdminEmail.categories = [];
    existingUserWithAdminEmail.availability = true;
    await existingUserWithAdminEmail.save();

    console.log(`Synchronized admin user: ${existingUserWithAdminEmail.email}`);
    return existingUserWithAdminEmail;
  }

  const admin = await User.create({
    name: env.adminName,
    email: env.adminEmail.toLowerCase(),
    password: hashedPassword,
    role: "admin",
    categories: [],
    availability: true
  });

  console.log(`Seeded admin user: ${admin.email}`);
  return admin;
};
