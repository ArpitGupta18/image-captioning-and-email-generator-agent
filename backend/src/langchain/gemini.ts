import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { CHAT_MODEL_NAME, GOOGLE_API_KEY } from "../config/env.js";
import { addNumbersTool, imageCaptioningTool } from "../tools/basic.tool.js";
import { emailGeneratorTool } from "../tools/emailGenerator.tool.js";

export const chatModel = new ChatGoogleGenerativeAI({
	model: CHAT_MODEL_NAME,
	apiKey: GOOGLE_API_KEY,
	temperature: 0,
});

export const chatModelWithTools = chatModel.bindTools([
	addNumbersTool,
	imageCaptioningTool,
	emailGeneratorTool,
]);
