"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, LoaderCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const maximumCharacters = 50_000;

export function TextInsightForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (text.trim().length < 20) return setError("Paste at least 20 characters of source text.");
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/notes/text", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, text }) });
      const body = await response.json() as { note?: { id: string }; error?: string };
      if (!response.ok || !body.note) throw new Error(body.error ?? "Unable to analyze this text.");
      router.push(`/notes/${body.note.id}`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to analyze this text.");
      setIsSubmitting(false);
    }
  }

  return <form onSubmit={submit} className="rounded-2xl border bg-card p-6 shadow-sm sm:p-8"><label className="text-sm font-medium" htmlFor="text-title">Title <span className="font-normal text-muted-foreground">(optional)</span></label><input id="text-title" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={180} disabled={isSubmitting} placeholder="e.g. Introduction to photosynthesis" className="mt-2 h-10 w-full rounded-lg border bg-background px-3 text-sm outline-none ring-ring focus:ring-2" /><label className="mt-6 flex items-center gap-2 text-sm font-medium" htmlFor="source-text"><FileText className="size-4 text-primary" />Source text</label><textarea id="source-text" value={text} onChange={(event) => setText(event.target.value)} maxLength={maximumCharacters} disabled={isSubmitting} placeholder="Paste class notes, an article, or documentation here…" className="mt-2 min-h-64 w-full resize-y rounded-lg border bg-background p-3 text-sm leading-6 outline-none ring-ring placeholder:text-muted-foreground focus:ring-2 disabled:opacity-60" /><div className="mt-2 flex justify-between text-xs text-muted-foreground"><span>Creates a summary, keywords, and a beginner-friendly explanation.</span><span>{text.length.toLocaleString()} / {maximumCharacters.toLocaleString()}</span></div>{isSubmitting && <div className="mt-5 flex items-center gap-2 rounded-lg bg-primary/10 p-3 text-sm text-primary"><LoaderCircle className="size-4 animate-spin" />Analyzing your text with Gemini…</div>}{error && <p className="mt-5 rounded-lg bg-destructive/10 p-3 text-sm text-red-300" role="alert">{error}</p>}<Button className="mt-6 w-full" size="lg" type="submit" disabled={isSubmitting || text.trim().length < 20}><Sparkles className="size-4" />{isSubmitting ? "Creating insights…" : "Generate insights"}</Button></form>;
}
