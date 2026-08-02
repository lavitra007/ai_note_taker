export type Flashcard = { question: string; answer: string };

export type NoteAnalysis = {
  title: string;
  summary: string;
  simplifiedExplanation: string;
  keyPoints: string[];
  actionItems: string[];
  decisions: string[];
  questions: string[];
  keywords: string[];
  flashcards: Flashcard[];
};

export type NoteStatus = "processing" | "ready" | "failed";
export type NoteSourceType = "audio" | "text";

export type Note = {
  id: string;
  title: string;
  source_type: NoteSourceType;
  audio_path: string | null;
  audio_file_name: string | null;
  audio_mime_type: string | null;
  raw_text: string | null;
  transcript: string | null;
  analysis: NoteAnalysis | null;
  status: NoteStatus;
  error_message: string | null;
  created_at: string;
  updated_at: string;
};
