import { LoaderCircle, CheckCircle2, CircleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NoteStatus } from "@/lib/notes/types";

const statusConfig = {
  processing: { label: "Processing", className: "bg-amber-500/15 text-amber-300", Icon: LoaderCircle },
  ready: { label: "Ready", className: "bg-emerald-500/15 text-emerald-300", Icon: CheckCircle2 },
  failed: { label: "Failed", className: "bg-destructive/15 text-red-300", Icon: CircleAlert },
};

export function StatusBadge({ status }: { status: NoteStatus }) {
  const { label, className, Icon } = statusConfig[status];
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium", className)}><Icon className={cn("size-3.5", status === "processing" && "animate-spin")} />{label}</span>;
}
