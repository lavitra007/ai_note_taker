export default function NotesLoading() {
  return <main className="mx-auto min-h-screen max-w-6xl animate-pulse px-6 py-8 sm:px-10"><div className="h-7 w-28 rounded bg-muted" /><div className="mt-14 h-10 w-44 rounded bg-muted" /><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }, (_, index) => <div className="h-56 rounded-xl bg-muted" key={index} />)}</div></main>;
}
