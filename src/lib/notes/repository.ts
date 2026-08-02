import "server-only";

import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { removeLocalAudio } from "@/lib/storage/local-audio";
import type { Note, NoteAnalysis } from "@/lib/notes/types";

const dataDirectory = path.join(process.cwd(), "data");
const notesFile = path.join(dataDirectory, "notes.json");

async function readNotes(): Promise<Note[]> {
  await mkdir(dataDirectory, { recursive: true });
  try {
    const contents = await readFile(notesFile, "utf8");
    const parsed: unknown = JSON.parse(contents);
    if (!Array.isArray(parsed)) throw new Error("Local notes file is invalid.");
    return parsed as Note[];
  } catch (cause) {
    if ((cause as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw cause;
  }
}

async function writeNotes(notes: Note[]) {
  await mkdir(dataDirectory, { recursive: true });
  const temporaryFile = `${notesFile}.${randomUUID()}.tmp`;
  await writeFile(temporaryFile, `${JSON.stringify(notes, null, 2)}\n`, "utf8");
  await rename(temporaryFile, notesFile);
}

function newNote(input: Pick<Note, "title" | "source_type" | "audio_path" | "audio_file_name" | "audio_mime_type" | "raw_text">): Note {
  const timestamp = new Date().toISOString();
  return { id: randomUUID(), ...input, transcript: null, analysis: null, status: "processing", error_message: null, created_at: timestamp, updated_at: timestamp };
}

export async function createProcessingAudioNote(input: Pick<Note, "title" | "audio_path" | "audio_file_name" | "audio_mime_type">): Promise<Note> {
  const notes = await readNotes();
  const note = newNote({ ...input, source_type: "audio", raw_text: null });
  notes.unshift(note);
  await writeNotes(notes);
  return note;
}

export async function createProcessingTextNote(input: Pick<Note, "title" | "raw_text">): Promise<Note> {
  const notes = await readNotes();
  const note = newNote({ ...input, source_type: "text", audio_path: null, audio_file_name: null, audio_mime_type: null });
  notes.unshift(note);
  await writeNotes(notes);
  return note;
}

export async function completeNote(id: string, transcript: string, analysis: NoteAnalysis): Promise<Note> {
  const notes = await readNotes();
  const index = notes.findIndex((note) => note.id === id);
  if (index < 0) throw new Error("Could not save processed note: note not found.");
  const updated: Note = { ...notes[index], transcript, analysis, title: analysis.title, status: "ready", error_message: null, updated_at: new Date().toISOString() };
  notes[index] = updated;
  await writeNotes(notes);
  return updated;
}

export async function failNote(id: string, message: string) {
  const notes = await readNotes();
  const index = notes.findIndex((note) => note.id === id);
  if (index < 0) return;
  notes[index] = { ...notes[index], status: "failed", error_message: message.slice(0, 500), updated_at: new Date().toISOString() };
  await writeNotes(notes);
}

export async function listNotes(): Promise<Note[]> {
  return readNotes();
}

export async function getNote(id: string): Promise<Note | null> {
  return (await readNotes()).find((note) => note.id === id) ?? null;
}

export async function deleteNote(id: string) {
  const notes = await readNotes();
  const note = notes.find((candidate) => candidate.id === id);
  const remaining = notes.filter((note) => note.id !== id);
  if (remaining.length === notes.length) return false;
  if (note?.audio_path) await removeLocalAudio(note.audio_path);
  await writeNotes(remaining);
  return true;
}
