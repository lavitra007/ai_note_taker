import Link from "next/link";
import { ArrowLeft, AudioLines, FileText } from "lucide-react";
import { TextInsightForm } from "@/components/text-insight-form";
import { UploadNoteForm } from "@/components/upload-note-form";

export default function NewNotePage() {
  return (
    <main className="mx-auto min-h-screen max-w-2xl px-6 py-8 sm:px-10">
      <header><Link href="/notes" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"><ArrowLeft className="size-4" />Back to notes</Link></header>
      <section className="pt-16 sm:pt-20">
        <div className="mb-8"><div className="flex size-11 items-center justify-center rounded-xl bg-primary/15"><FileText className="size-5 text-primary" /></div><h1 className="mt-5 text-3xl font-bold tracking-tight">Turn source material into insights</h1><p className="mt-2 text-muted-foreground">Paste class notes, an article, or documentation for a clear summary, keywords, and a simple explanation.</p></div>
        <TextInsightForm />
        <div className="my-10 flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-muted-foreground"><span className="h-px flex-1 bg-border" />or process a recording<span className="h-px flex-1 bg-border" /></div>
        <div className="mb-5 flex items-center gap-2"><AudioLines className="size-5 text-primary" /><h2 className="font-semibold">Audio note</h2></div>
        <UploadNoteForm />
      </section>
    </main>
  );
}
