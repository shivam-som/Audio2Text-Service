import express from "express";
import { postAzureTranscription } from "../controllers/azure.controller";

const router = express.Router();

router.post("/", postAzureTranscription);

export default router;
