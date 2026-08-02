import { NextResponse } from "next/server";
import { deleteNote, getNote } from "@/lib/notes/repository";

type Context = { params: Promise<{ id: string }> };

export async function GET(_: Request, { params }: Context) {
  try {
    const note = await getNote((await params).id);
    return note ? NextResponse.json({ note }) : NextResponse.json({ error: "Note not found." }, { status: 404 });
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : "Unable to load note.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(_: Request, { params }: Context) {
  try {
    const deleted = await deleteNote((await params).id);
    return deleted ? new NextResponse(null, { status: 204 }) : NextResponse.json({ error: "Note not found." }, { status: 404 });
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : "Unable to delete note.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
