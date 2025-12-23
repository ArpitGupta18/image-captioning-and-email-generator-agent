import path from "path";
import { createAgent } from "../langchain/agent.js";

export const generateImageCaptionService = async (
	filePath: string,
	mimeType: string
) => {
	const imagePath = path.join(process.cwd(), filePath);

	const agentExecutor = await createAgent();

	const res = await agentExecutor.invoke({
		input: `Generate a caption for this image file.

The image is stored locally at this exact path:
"${imagePath}"

The image mime type is "${mimeType}"
Use the "image_captioning" tool and pass this path as the "image_path" argument.
  `.trim(),
	});

	return res;
};
