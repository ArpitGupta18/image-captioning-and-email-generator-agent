import dotenv from "dotenv";
dotenv.config();

export const GOOGLE_API_KEY: string = process.env.GOOGLE_API_KEY as string;
export const CHAT_MODEL_NAME: string = process.env.CHAT_MODEL_NAME as string;

export const PORT = process.env.PORT;
export const SERVER_URL = process.env.SERVER_URL;

if (!GOOGLE_API_KEY) {
	console.error("GOOGLE_API_KEY is missing in .env");
	process.exit(1);
}

if (!CHAT_MODEL_NAME) {
	console.error("CHAT_MODEL_NAME is missing in .env");
	process.exit(1);
}
