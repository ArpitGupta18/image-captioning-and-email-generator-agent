import { type Request } from "express";
import multer, { type FileFilterCallback } from "multer";
import path from "path";

const storage = multer.diskStorage({
	destination: (req, file, cb) => {
		cb(null, "uploads/");
	},

	filename: (req, file, cb) => {
		cb(null, Date.now() + path.extname(file.originalname));
	},
});

const fileFilter = (
	req: Request,
	file: Express.Multer.File,
	callback: FileFilterCallback
) => {
	const allowed = ["image/jpeg", "image/jpg", "image/png"];

	if (allowed.includes(file.mimetype)) callback(null, true);
	else callback(new Error("Only .jpg, .png images allowed"));
};

export default multer({ storage, fileFilter });
