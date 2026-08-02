import { NextResponse } from "next/server";
import { analyzeText } from "@/lib/ai/analyze-note";
import { completeNote, createProcessingTextNote, failNote } from "@/lib/notes/repository";

export const runtime = "nodejs";
export const maxDuration = 120;

const maximumCharacters = 50_000;

export async function POST(request: Request) {
  let noteId: string | undefined;
  try {
    const body = await request.json() as { text?: unknown; title?: unknown };
    const text = typeof body.text === "string" ? body.text.trim() : "";
    const suppliedTitle = typeof body.title === "string" ? body.title.trim() : "";
    if (text.length < 20) return NextResponse.json({ error: "Paste at least 20 characters of source text." }, { status: 400 });
    if (text.length > maximumCharacters) return NextResponse.json({ error: "Source text must be 50,000 characters or fewer." }, { status: 400 });
    if (suppliedTitle.length > 180) return NextResponse.json({ error: "Title must be 180 characters or fewer." }, { status: 400 });

    const note = await createProcessingTextNote({ title: suppliedTitle || "Untitled text note", raw_text: text });
    noteId = note.id;
    const analysis = await analyzeText(text);
    const saved = await completeNote(note.id, text, analysis);
    return NextResponse.json({ note: saved }, { status: 201 });
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : "Unable to analyze this text.";
    if (noteId) {
      try { await failNote(noteId, message); } catch { /* preserve original error */ }
    }
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
