import { createAgent } from "../langchain/agent.js";

const convertStringToArray = (bullets: string | string[]) => {
	if (Array.isArray(bullets))
		return bullets.map((b) => b.trim()).filter((b) => b.length > 0);

	return bullets
		.split("\n")
		.map((l) => l.replace(/^[-*•]\s*/, ""))
		.filter((l) => l.length > 0);
};

const getTonePrompt = (tone: string) => {
	const tones: Record<string, string> = {
		Formal: "Use a professional, respectful tone. Avoid slang. Use clear, structured sentences.",
		Casual: "Use relaxed, friendly language with contractions. Keep the message informal and easygoing.",
		Friendly:
			"Use a warm, positive, and approachable tone. Be encouraging and upbeat.",
		Apologetic:
			"Express regret clearly but professionally. Maintain a respectful and reassuring tone.",
		Neutral:
			"Use a balanced, clear, and straightforward tone without emotional bias.",
	};

	return tones[tone] || tones["Neutral"];
};

export const generateEmailService = async (
	bullets: string | string[],
	tone: string
) => {
	const points = convertStringToArray(bullets);

	const tonePrompt = getTonePrompt(tone);

	// const prompt = buildEmailPrompt(points, tonePrompt!);

	const response = generateEmail(points, tonePrompt!);

	return response;
};

const generateEmail = async (bullets: string[], tone: string) => {
	const agent = await createAgent();

	// console.log(agent.tools.map((t) => t.name));
	return agent.invoke({
		input: `Generate an email based on the following bullets/points and tone
		
	These are the bullet: ${bullets}
	
	This is the tone Prompt: ${tone}

	Use the "email_generator" tool and pass this bullets as the "bullets" argument and tone as the "tone" argument.
	`.trim(),
	});
};
