import express from "express";
import cors from "cors";
import { PORT, SERVER_URL } from "./config/env.js";

import uploadRoutes from "./routes/upload.routes.js";

const app = express();

app.use(express.json());
app.use(cors());

app.use("/", uploadRoutes);

app.get("/", (_, res) => {
	res.send("App is running");
});

app.listen(PORT, () => {
	console.log(`Server is running on ${SERVER_URL}:${PORT}`);
});
