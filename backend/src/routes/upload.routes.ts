import { Router } from "express";
import upload from "../utils/multer.js";
import { askAgent } from "../controllers/upload.controller.js";
import { generateEmail } from "../controllers/email.controller.js";

const router = Router();

router.post("/image", upload.single("imageFile"), askAgent);

router.post("/email", generateEmail);

export default router;
