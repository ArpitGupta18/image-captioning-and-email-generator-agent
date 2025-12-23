export const formatEmailOutput = (raw: string): string => {
	if (!raw) return "";

	return raw
		.replace(/\\n/g, "\n")
		.replace(/\n\s*\n/g, "\n\n")
		.replace(/\s+$/g, "")
		.trim();
};
