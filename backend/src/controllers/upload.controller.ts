import type { Request, Response } from "express";
import { checkMimeType } from "../utils/checkMimeType.js";

import { generateImageCaptionService } from "../services/image.service.js";
import { createAgent } from "../langchain/agent.js";

export const askAgent = async (req: Request, res: Response) => {
	try {
		if (req.file) {
			let mime = req.file.mimetype.toLowerCase();

			const mimeType = checkMimeType(mime);

			const path = req.file.path;

			const result = await generateImageCaptionService(path, mimeType!);

			return res.json({
				success: true,
				caption: result.output,
			});
		}

		const { text } = req.body;

		if (!text) {
			return res
				.status(400)
				.json({ error: "No text or image provided." });
		}

		const agent = await createAgent();

		const response = await agent.invoke({ input: text });

		return res.json({
			success: true,
			type: "text",
			result: response.output,
		});
	} catch (error) {
		console.error("Error generating response.", error);

		return res.status(500).json({
			success: false,
			error: "Something went wrong",
		});
	}
};
