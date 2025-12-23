import {
	createToolCallingAgent,
	AgentExecutor,
} from "@langchain/classic/agents";
import {
	ChatPromptTemplate,
	MessagesPlaceholder,
} from "@langchain/core/prompts";
import { chatModelWithTools } from "./gemini.js";
import { addNumbersTool, imageCaptioningTool } from "../tools/basic.tool.js";
import { emailGeneratorTool } from "../tools/emailGenerator.tool.js";

const prompt = ChatPromptTemplate.fromMessages([
	[
		"system",
		`
You are a tools-only agent.
Rules:
- You MUST always use a tool to generate your answer.
- If the user's question cannot be answered using any tool,
  reply with EXACTLY this sentence:

  "I can only answer using the available tools. No tool is applicable."

- Do not attempt to answer normally without a tool.
`,
	],
	["human", "{input}"],
	new MessagesPlaceholder("agent_scratchpad"),
]);

const tools = [addNumbersTool, imageCaptioningTool, emailGeneratorTool];

export const createAgent = async () => {
	const agent = createToolCallingAgent({
		llm: chatModelWithTools,
		prompt,
		tools,
	});

	const agentExecutor = new AgentExecutor({
		agent,
		tools,
	});

	return agentExecutor;
};
