import Transcription from "../models/transcription.model";
import { mockDownload } from "./download.service";

export async function createTranscription(audioUrl: string) {
  await mockDownload(audioUrl);
  const transcription = "transcribed text";

  const record = await Transcription.create({
    audioUrl,
    transcription
  });

  return record._id;
}

export async function getRecentTranscriptions() {
  const cutoff = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  return Transcription.find({ createdAt: { $gte: cutoff } });
}
