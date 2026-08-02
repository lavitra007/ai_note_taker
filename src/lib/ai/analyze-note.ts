import "server-only";

import Groq from "groq-sdk";
import { getServerEnv } from "@/lib/env";
import { noteAnalysisSchema } from "@/lib/notes/analysis-schema";
import type { NoteAnalysis } from "@/lib/notes/types";

const instructions = `You are an expert note-taking assistant. Return ONLY valid JSON. Analyze the provided source text faithfully. Every field is required; use empty arrays when there is no relevant content. The summary must contain three to six concise bullet points separated by newlines, and every line must begin with "- ". The simplifiedExplanation must explain the core idea in clear, plain language for a beginner. The required JSON object has title, summary, simplifiedExplanation, keyPoints, actionItems, decisions, questions, keywords, and flashcards. flashcards is an array of objects with question and answer fields.`;

export async function analyzeText(sourceText: string): Promise<NoteAnalysis> {
  const client = new Groq({ apiKey: getServerEnv().groqApiKey });
  const result = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    temperature: 0.2,
    response_format: { type: "json_object" },
    messages: [{ role: "system", content: instructions }, { role: "user", content: sourceText }],
  });
  const content = result.choices[0]?.message.content;
  if (!content) throw new Error("Groq returned an empty analysis response.");
  let parsed: unknown;
  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error("Groq returned an invalid JSON response.");
  }
  const validated = noteAnalysisSchema.safeParse(parsed);
  if (!validated.success) throw new Error("Groq response did not match the required note schema.");
  return validated.data;
}

export const analyzeTranscript = analyzeText;
