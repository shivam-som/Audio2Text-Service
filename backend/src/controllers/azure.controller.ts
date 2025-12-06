import { Request, Response } from "express";
import { azureTranscribe } from "../services/azure.service";

export async function postAzureTranscription(req: Request, res: Response) {
  try {
    const id = await azureTranscribe(req.body.audioUrl, req.body.language);
    res.json({ id });
  } catch (err) {
    res.status(500).json({ error: "Azure transcription failed" });
  }
}
