export async function mockDownload(url: string): Promise<string> {
  await new Promise(r => setTimeout(r, 200));
  return "dummy_audio_buffer";
}
