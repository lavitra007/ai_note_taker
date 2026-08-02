import "server-only";

import Groq from "groq-sdk";
import { getServerEnv } from "@/lib/env";

export interface TranscriptionProvider {
  transcribe(input: { bytes: ArrayBuffer; fileName: string; mimeType: string }): Promise<string>;
}

export class GroqWhisperTranscriptionProvider implements TranscriptionProvider {
  private readonly client = new Groq({ apiKey: getServerEnv().groqApiKey });

  async transcribe(input: { bytes: ArrayBuffer; fileName: string; mimeType: string }) {
    const file = new File([Buffer.from(input.bytes)], input.fileName, { type: input.mimeType });
    const result = await this.client.audio.transcriptions.create({ file, model: "whisper-large-v3-turbo", response_format: "json" });
    return result.text.trim();
  }
}

export function getTranscriptionProvider(): TranscriptionProvider {
  return new GroqWhisperTranscriptionProvider();
}
