import Link from "next/link";
import { ArrowRight, AudioLines, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-10 sm:px-10">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-lg font-semibold">
          <AudioLines className="size-5 text-primary" /> Memoir
        </div>
        <Link className="text-sm text-muted-foreground transition hover:text-foreground" href="/notes">
          View notes
        </Link>
      </header>
      <section className="flex flex-1 flex-col items-start justify-center py-24">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-sm text-muted-foreground">
          <Sparkles className="size-4 text-primary" /> AI-powered meeting intelligence
        </div>
        <h1 className="max-w-3xl text-5xl font-bold tracking-tight sm:text-7xl">
          Your conversations, made actionable.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
          Upload a recording and get a searchable transcript, concise summary, decisions, action items, and study-ready flashcards.
        </p>
        <Link
          href="/notes/new"
          className="mt-9 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-medium text-primary-foreground transition hover:brightness-110"
        >
          Create a note <ArrowRight className="size-4" />
        </Link>
      </section>
    </main>
  );
}
