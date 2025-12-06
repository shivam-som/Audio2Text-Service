import express from "express";
import { postTranscription, getTranscriptions } from "../controllers/transcription.controller";

const router = express.Router();

router.post("/", postTranscription);
router.get("/", getTranscriptions);

export default router;
