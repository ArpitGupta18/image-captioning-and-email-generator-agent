export const checkMimeType = (mime: string) => {
	if (mime.includes("jpeg")) return "image/jpeg";
	else if (mime.includes("jpg")) return "image/jpg";
	else if (mime.includes("png")) return "image/png";
	else if (mime.includes("webp")) return "image/webp";
	else {
		console.log("Unsupported image format");
	}
};
