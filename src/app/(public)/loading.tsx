export default function Loading() {
  return (
    <div role="status" className="mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center justify-center gap-4 px-4">
      <div aria-hidden="true" className="h-10 w-10 animate-spin rounded-full border-4 border-[var(--line)] border-t-[var(--accent)]" />
      <p className="text-sm text-foreground">Loading…</p>
    </div>
  );
}
