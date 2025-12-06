import * as sdk from "microsoft-cognitiveservices-speech-sdk";
import env from "../config/env";
import Transcription from "../models/transcription.model";

export async function azureTranscribe(audioUrl: string, language = "en-US") {
  const speechConfig = sdk.SpeechConfig.fromSubscription(
    env.azureKey,
    env.azureRegion
  );
  speechConfig.speechRecognitionLanguage = language;

  // MOCK: actual Azure streaming skipped
  const transcription = "azure transcribed text";

  const record = await Transcription.create({
    audioUrl,
    transcription,
    source: "azure"
  });

  return record._id;
}
