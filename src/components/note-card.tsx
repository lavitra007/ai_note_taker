import Link from "next/link";
import { ChevronRight, FileAudio, FileText, ListChecks } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import type { Note } from "@/lib/notes/types";

export function NoteCard({ note }: { note: Note }) {
  const SourceIcon = note.source_type === "text" ? FileText : FileAudio;
  return (
    <Link href={`/notes/${note.id}`} className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <Card className="h-full transition group-hover:border-primary/70 group-hover:bg-card/80">
        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-3"><SourceIcon className="mt-0.5 size-5 shrink-0 text-primary" /><StatusBadge status={note.status} /></div>
          <h2 className="mt-5 line-clamp-2 font-semibold">{note.title}</h2>
          <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-muted-foreground">{note.analysis?.summary ?? note.error_message ?? "Your recording is being processed."}</p>
          <div className="mt-5 flex items-center justify-between border-t pt-4 text-xs text-muted-foreground">
            <span>{formatDate(note.created_at)}</span>
            {note.status === "ready" && <span className="flex items-center gap-1"><ListChecks className="size-3.5" />{note.analysis?.actionItems.length ?? 0}</span>}
            <ChevronRight className="size-4 transition group-hover:translate-x-0.5" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
