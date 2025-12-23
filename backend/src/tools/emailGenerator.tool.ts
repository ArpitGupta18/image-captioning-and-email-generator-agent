import { tool } from "@langchain/core/tools";
import { HumanMessage, SystemMessage } from "langchain";
import * as z from "zod";
import { chatModel } from "../langchain/gemini.js";

const buildEmailPrompt = (points: string[], toneInstruction: string) => {
	const bulletList = points.map((p) => `-${p}`).join("\n");

	console.log("Bullet:", bulletList);
	return `You are an intelligent email-writing assisstant.
    Using the following bullet points, write a polished, well-structured email:
    ${bulletList}
    Tone instructions:
    ${toneInstruction}
    Rules:
    - Include a meaningful subject line at the top.
    - Do NOT use bullet points in your final output.
    - Use smooth transitions between ideas.
    - Format like a real email with greeting and sign-off.
    - Keep the writing concise and clear.
    - Output should be plain text only.
 
    Now write the email:
    `.trim();
};

export const emailGeneratorTool = tool(
	async ({ bullets, tone }) => {
		const messages = [
			new SystemMessage(buildEmailPrompt(bullets, tone)),
			new HumanMessage("Generate an email"),
		];

		const response = await chatModel.invoke(messages);

		let text = "";

		if (typeof response.content === "string") text = response.content;
		else if (Array.isArray(response.content))
			text = response.content
				.map((part) =>
					typeof part === "string" ? part : part.text || ""
				)
				.join("");
		else text = JSON.stringify(response.content);

		return text;
	},
	{
		name: "email_generator",
		description: "Generates email based on the point/bullets and tone",
		schema: z.object({
			bullets: z.array(z.string()),
			tone: z.string(),
		}),
	}
);
