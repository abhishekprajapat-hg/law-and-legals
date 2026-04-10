import { StatusCodes } from "http-status-codes";
import LegalCase from "../models/Case.js";
import Message from "../models/Message.js";
import { canAccessCase } from "../services/caseAccessService.js";
import { getIO } from "../services/socketService.js";

export const getMessages = async (req, res) => {
  const { caseId } = req.params;
  const legalCase = await LegalCase.findById(caseId);

  if (!legalCase) {
    return res.status(StatusCodes.NOT_FOUND).json({
      message: "Case not found"
    });
  }

  if (!canAccessCase(req.user, legalCase)) {
    return res.status(StatusCodes.FORBIDDEN).json({
      message: "You do not have access to this case chat"
    });
  }

  const messages = await Message.find({ caseId })
    .populate("senderId", "name email role")
    .sort({ createdAt: 1 })
    .lean();

  return res.status(StatusCodes.OK).json({
    messages
  });
};

export const createMessage = async (req, res) => {
  const { caseId } = req.params;
  const { message } = req.body;
  const legalCase = await LegalCase.findById(caseId);

  if (!legalCase) {
    return res.status(StatusCodes.NOT_FOUND).json({
      message: "Case not found"
    });
  }

  if (!canAccessCase(req.user, legalCase)) {
    return res.status(StatusCodes.FORBIDDEN).json({
      message: "You do not have access to this case chat"
    });
  }

  const savedMessage = await Message.create({
    caseId,
    senderId: req.user.id,
    message
  });

  const populatedMessage = await savedMessage.populate("senderId", "name email role");
  const io = getIO();

  if (io) {
    io.to(caseId).emit("chat:message", populatedMessage);
  }

  return res.status(StatusCodes.CREATED).json({
    message: "Message sent successfully",
    data: populatedMessage
  });
};
