import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import env from "../config/env.js";
import User from "../models/User.js";
import LegalCase from "../models/Case.js";
import Message from "../models/Message.js";
import { canAccessCase } from "./caseAccessService.js";

let ioInstance;

const buildSocketUser = (user) => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email,
  role: user.role
});

export const getIO = () => ioInstance;

export const initializeSocket = (server) => {
  ioInstance = new Server(server, {
    cors: {
      origin: env.frontendUrl,
      credentials: true
    }
  });

  ioInstance.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;

      if (!token) {
        return next(new Error("Authentication required"));
      }

      const decoded = jwt.verify(token, env.jwtSecret);
      const user = await User.findById(decoded.userId);

      if (!user) {
        return next(new Error("Invalid session"));
      }

      socket.data.user = buildSocketUser(user);
      return next();
    } catch (error) {
      return next(new Error("Invalid socket token"));
    }
  });

  ioInstance.on("connection", (socket) => {
    socket.on("chat:join", async ({ caseId }) => {
      const legalCase = await LegalCase.findById(caseId);

      if (!legalCase || !canAccessCase(socket.data.user, legalCase)) {
        socket.emit("chat:error", { message: "Access denied" });
        return;
      }

      socket.join(caseId);
    });

    socket.on("chat:leave", ({ caseId }) => {
      socket.leave(caseId);
    });

    socket.on("chat:send", async ({ caseId, message }) => {
      const legalCase = await LegalCase.findById(caseId);
      const trimmedMessage = String(message || "").trim();

      if (!legalCase || !canAccessCase(socket.data.user, legalCase)) {
        socket.emit("chat:error", { message: "Access denied" });
        return;
      }

      if (!trimmedMessage) {
        socket.emit("chat:error", { message: "Message cannot be empty" });
        return;
      }

      const savedMessage = await Message.create({
        caseId,
        senderId: socket.data.user.id,
        message: trimmedMessage
      });

      const populatedMessage = await savedMessage.populate("senderId", "name role email");

      ioInstance.to(caseId).emit("chat:message", populatedMessage);
    });
  });

  return ioInstance;
};
