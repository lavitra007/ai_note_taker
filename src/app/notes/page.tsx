import Link from "next/link";
import { AudioLines, Plus } from "lucide-react";
import { NoteCard } from "@/components/note-card";
import { buttonVariants } from "@/components/ui/button";
import { listNotes } from "@/lib/notes/repository";

export const dynamic = "force-dynamic";

export default async function NotesPage() {
  try {
    const notes = await listNotes();
    return <main className="mx-auto min-h-screen max-w-6xl px-6 py-8 sm:px-10"><header className="flex items-center justify-between"><Link href="/" className="flex items-center gap-2 text-lg font-semibold"><AudioLines className="size-5 text-primary" />Memoir</Link><Link href="/notes/new" className={buttonVariants({ size: "sm" })}><Plus className="size-4" />New note</Link></header><section className="mt-14"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-medium text-primary">Your library</p><h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">All notes</h1></div><p className="text-sm text-muted-foreground">{notes.length} {notes.length === 1 ? "note" : "notes"}</p></div>{notes.length ? <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{notes.map((note) => <NoteCard key={note.id} note={note} />)}</div> : <div className="mt-8 rounded-2xl border border-dashed p-12 text-center"><AudioLines className="mx-auto size-9 text-primary" /><h2 className="mt-4 text-lg font-semibold">No notes yet</h2><p className="mt-2 text-sm text-muted-foreground">Upload your first recording to turn it into an actionable note.</p><Link href="/notes/new" className={buttonVariants({ className: "mt-6" })}>Upload recording</Link></div>}</section></main>;
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : "Unable to load notes.";
    return <main className="mx-auto flex min-h-screen max-w-xl items-center px-6"><div className="rounded-xl border border-destructive/40 bg-destructive/10 p-6"><h1 className="font-semibold">Notes are not available</h1><p className="mt-2 text-sm text-muted-foreground">{message}. Check that the app can write to its local `data` folder.</p></div></main>;
  }
}
