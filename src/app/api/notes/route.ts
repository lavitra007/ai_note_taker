import { NextResponse } from "next/server";
import { analyzeTranscript } from "@/lib/ai/analyze-note";
import { getTranscriptionProvider } from "@/lib/ai/transcription";
import { completeNote, createProcessingAudioNote, failNote } from "@/lib/notes/repository";
import { removeLocalAudio, saveLocalAudio } from "@/lib/storage/local-audio";

export const runtime = "nodejs";
export const maxDuration = 300;

const acceptedTypes = new Set(["audio/mpeg", "audio/wav", "audio/x-wav", "audio/mp4", "audio/x-m4a"]);
const acceptedExtensions = new Set(["mp3", "wav", "m4a"]);
const maxSizeBytes = 25 * 1024 * 1024;

function error(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: Request) {
  let noteId: string | undefined;
  let audioPath: string | undefined;
  try {
    const formData = await request.formData();
    const audio = formData.get("audio");
    if (!(audio instanceof File)) return error("Please select an audio file.", 400);
    const extension = audio.name.split(".").pop()?.toLowerCase();
    if (!extension || !acceptedExtensions.has(extension) || !acceptedTypes.has(audio.type)) {
      return error("Only MP3, WAV, and M4A files are supported.", 400);
    }
    if (audio.size === 0 || audio.size > maxSizeBytes) return error("Audio files must be between 1 byte and 25 MB.", 400);

    const fileBytes = await audio.arrayBuffer();
    audioPath = await saveLocalAudio({ bytes: fileBytes, originalName: audio.name });

    const note = await createProcessingAudioNote({
      title: audio.name.replace(/\.[^.]+$/, ""),
      audio_path: audioPath,
      audio_file_name: audio.name,
      audio_mime_type: audio.type,
    });
    noteId = note.id;
    const transcript = await getTranscriptionProvider().transcribe({ bytes: fileBytes, fileName: audio.name, mimeType: audio.type });
    if (!transcript) throw new Error("The transcription provider returned an empty transcript.");
    const analysis = await analyzeTranscript(transcript);
    const saved = await completeNote(note.id, transcript, analysis);
    return NextResponse.json({ note: saved }, { status: 201 });
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : "Unable to process this audio file.";
    if (noteId) {
      try { await failNote(noteId, message); } catch { /* preserve original error */ }
    } else if (audioPath) {
      try { await removeLocalAudio(audioPath); } catch { /* best-effort cleanup */ }
    }
    return error(message, 500);
  }
}
