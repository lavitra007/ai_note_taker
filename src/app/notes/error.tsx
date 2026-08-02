"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotesError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <main className="mx-auto flex min-h-screen max-w-xl items-center px-6"><div className="rounded-xl border p-6"><h1 className="text-xl font-semibold">Something went wrong</h1><p className="mt-2 text-sm text-muted-foreground">We couldn’t load this page. Please try again.</p><div className="mt-5 flex gap-3"><Button onClick={reset}>Try again</Button><Link className="text-sm text-muted-foreground hover:text-foreground" href="/notes">Back to notes</Link></div></div></main>;
}
