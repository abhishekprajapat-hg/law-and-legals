import { StatusCodes } from "http-status-codes";
import { generateChatbotResponse } from "../services/chatbotService.js";

export const chatbotReply = async (req, res) => {
  const { message } = req.body;
  const response = await generateChatbotResponse(message);

  return res.status(StatusCodes.OK).json(response);
};
