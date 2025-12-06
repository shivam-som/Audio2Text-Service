import express from "express";
import dotenv from "dotenv";
import transcriptionRoutes from "./routes/transcription.routes";
import azureRoutes from "./routes/azure.routes";

dotenv.config();

const app = express();
app.use(express.json());

app.use("/transcription", transcriptionRoutes);
app.use("/azure-transcription", azureRoutes);

export default app;
