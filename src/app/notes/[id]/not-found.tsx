import Link from "next/link";

export default function NoteNotFound() {
  return <main className="mx-auto flex min-h-screen max-w-xl items-center px-6"><div><h1 className="text-2xl font-bold">Note not found</h1><p className="mt-2 text-muted-foreground">It may have been deleted.</p><Link href="/notes" className="mt-5 inline-block text-sm text-primary hover:underline">Back to notes</Link></div></main>;
}
