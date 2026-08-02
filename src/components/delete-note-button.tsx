"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DeleteNoteButton({ id, redirectAfterDelete = false }: { id: string; redirectAfterDelete?: boolean }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function remove() {
    if (!window.confirm("Delete this note and its audio recording? This cannot be undone.")) return;
    setIsDeleting(true); setError(null);
    try {
      const response = await fetch(`/api/notes/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error((await response.json() as { error?: string }).error ?? "Unable to delete note.");
      if (redirectAfterDelete) router.push("/notes"); else router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to delete note.");
      setIsDeleting(false);
    }
  }
  return <div className="text-right"><Button variant="destructive" size="sm" onClick={remove} disabled={isDeleting}><Trash2 className="size-3.5" />{isDeleting ? "Deleting…" : "Delete"}</Button>{error && <p className="mt-2 text-xs text-destructive">{error}</p>}</div>;
}
