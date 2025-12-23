import type { Request, Response } from "express";
import { generateEmailService } from "../services/email.service.js";
import { formatEmailOutput } from "../utils/formatEmailOutput.js";

export const generateEmail = async (req: Request, res: Response) => {
	try {
		const { bullets, tone } = req.body;

		const response = await generateEmailService(bullets, tone);

		const output = formatEmailOutput(response.output);

		console.log("Output hehe:", output);
		return res.json({
			success: true,
			result: output,
		});
	} catch (error) {}
};
