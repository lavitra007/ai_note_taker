import { z } from "zod";

export const noteAnalysisSchema = z.object({
  title: z.string().trim().min(1).max(180),
  summary: z.string().trim().min(1),
  simplifiedExplanation: z.string().trim().min(1),
  keyPoints: z.array(z.string().trim().min(1)).max(20),
  actionItems: z.array(z.string().trim().min(1)).max(20),
  decisions: z.array(z.string().trim().min(1)).max(20),
  questions: z.array(z.string().trim().min(1)).max(20),
  keywords: z.array(z.string().trim().min(1)).max(30),
  flashcards: z.array(z.object({
    question: z.string().trim().min(1),
    answer: z.string().trim().min(1),
  })).max(20),
});
