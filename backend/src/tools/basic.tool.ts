import { tool } from "@langchain/core/tools";
import fs from "fs";
import { HumanMessage, SystemMessage } from "langchain";
import path from "path";
import * as z from "zod";
import { chatModel } from "../langchain/gemini.js";

export const addNumbersTool = tool(
	async ({ a, b }) => ({
		success: true,
		operation: "add",
		input: { a, b },
		output: { value: a + b },
	}),
	{
		name: "add_numbers",
		description: "Add two numbers together",
		schema: z.object({
			a: z.number().describe("First number"),
			b: z.number().describe("Second Number"),
		}),
	}
);

export const ecommerceAPITool = tool(async () => {}, {
	name: "ecommerce_api",
	description: "Call the e-commerce API using path and method.",
	schema: z.object({
		path: z
			.string()
			.describe("The API path, like /products or /products/4"),
		method: z.string().optional().describe("GET, POST, DELETE, PUT"),
		body: z.any().optional().describe("POST/PUT payload"),
	}),
});

export const imageCaptioningTool = tool(
	async ({ image_path, mime_type }) => {
		const absPath = path.isAbsolute(image_path)
			? image_path
			: path.join(process.cwd(), "uploads", image_path);
		const imageBuffer = fs.readFileSync(absPath);
		const imageBase64 = imageBuffer.toString("base64");

		console.log("here");
		const messages = [
			new SystemMessage(
				"You are a special model that specialized in generation appropriate captions for user images."
			),

			new HumanMessage({
				content: [
					{
						type: "text",
						text: "Generate a short, human-friendly caption for this image.",
					},
					{
						type: "image_url",
						image_url: `data:${mime_type};base64,${imageBase64}`,
					},
				],
			}),
		];

		try {
			const response = await chatModel.invoke(messages);

			console.log("3. here");

			let captionText = "";

			if (typeof response.content === "string")
				captionText = response.content;
			else if (Array.isArray(response.content))
				captionText = response.content
					.map((part) =>
						typeof part === "string" ? part : part.text || ""
					)
					.join("");
			else captionText = JSON.stringify(response.content);

			console.log(response);
			return captionText;
		} catch (err) {
			console.error("Err:", err);
		}
	},
	{
		name: "image_captioning",
		description: "Generte captions for the specific image",
		schema: z.object({
			image_path: z.string().describe("Image Path"),
			mime_type: z.string().describe("Mime type for the image"),
		}),
	}
);
