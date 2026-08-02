"use client";

import { ChangeEvent, FormEvent, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AudioLines, CheckCircle2, FileUp, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

type Phase = "idle" | "uploading" | "processing" | "error";
const acceptedExtensions = ["mp3", "wav", "m4a"];
const maxSize = 25 * 1024 * 1024;

export function UploadNoteForm() {
  const fileInput = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  function selectFile(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0] ?? null;
    setError(null); setProgress(0); setPhase("idle");
    if (!selected) return setFile(null);
    const extension = selected.name.split(".").pop()?.toLowerCase();
    if (!extension || !acceptedExtensions.includes(extension)) { setFile(null); return setError("Choose an MP3, WAV, or M4A file."); }
    if (selected.size > maxSize) { setFile(null); return setError("The maximum file size is 25 MB."); }
    setFile(selected);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file) return setError("Choose an audio file before continuing.");
    setPhase("uploading"); setProgress(0); setError(null);
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/notes");
    xhr.upload.onprogress = (event) => { if (event.lengthComputable) setProgress(Math.min(85, Math.round((event.loaded / event.total) * 85))); };
    xhr.upload.onloadend = () => { setPhase("processing"); setProgress(90); };
    xhr.onerror = () => { setPhase("error"); setError("Network error while uploading the recording. Please try again."); };
    xhr.onload = () => {
      let body: { note?: { id: string }; error?: string } = {};
      try { body = JSON.parse(xhr.responseText) as typeof body; } catch { /* response may be empty */ }
      if (xhr.status >= 200 && xhr.status < 300 && body.note) { setProgress(100); router.push(`/notes/${body.note.id}`); return; }
      setPhase("error"); setError(body.error ?? "Unable to process this recording. Please try again.");
    };
    const data = new FormData(); data.append("audio", file); xhr.send(data);
  }

  const isWorking = phase === "uploading" || phase === "processing";
  const status = phase === "uploading" ? `Uploading ${progress}%` : phase === "processing" ? "Transcribing and creating your note…" : "";

  return <form onSubmit={submit} className="rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
    <input ref={fileInput} id="audio" name="audio" className="sr-only" type="file" accept=".mp3,.wav,.m4a,audio/mpeg,audio/wav,audio/mp4" onChange={selectFile} disabled={isWorking} />
    <button type="button" onClick={() => fileInput.current?.click()} disabled={isWorking} className="flex min-h-52 w-full flex-col items-center justify-center rounded-xl border border-dashed bg-muted/30 px-6 text-center transition hover:border-primary hover:bg-muted/60 disabled:cursor-not-allowed">
      <FileUp className="size-9 text-primary" />
      <span className="mt-4 font-medium">{file ? file.name : "Choose an audio recording"}</span>
      <span className="mt-1 text-sm text-muted-foreground">MP3, WAV, or M4A · up to 25 MB</span>
    </button>
    {file && !isWorking && <p className="mt-3 text-center text-sm text-muted-foreground">{(file.size / (1024 * 1024)).toFixed(1)} MB ready to process</p>}
    {isWorking && <div className="mt-5"><div className="flex items-center gap-2 text-sm text-muted-foreground"><LoaderCircle className="size-4 animate-spin text-primary" />{status}</div><div className="mt-3 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${progress}%` }} /></div></div>}
    {error && <p className="mt-5 rounded-lg bg-destructive/10 p-3 text-sm text-red-300" role="alert">{error}</p>}
    <Button className="mt-6 w-full" size="lg" type="submit" disabled={isWorking || !file}><AudioLines className="size-4" />{isWorking ? "Processing recording…" : "Create AI note"}</Button>
    {!isWorking && <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground"><CheckCircle2 className="size-3.5" />Your audio is stored privately and processed securely.</p>}
  </form>;
}
