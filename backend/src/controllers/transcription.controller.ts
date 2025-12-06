import { Request, Response } from "express";
import { createTranscription, getRecentTranscriptions } from "../services/transcription.service";

export async function postTranscription(req: Request, res: Response) {
  try {
    const id = await createTranscription(req.body.audioUrl);
    res.json({ id });
  } catch (err) {
    res.status(500).json({ error: "Failed to process audio" });
  }
}

export async function getTranscriptions(req: Request, res: Response) {
  const records = await getRecentTranscriptions();
  res.json(records);
}
