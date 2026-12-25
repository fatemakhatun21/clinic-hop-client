export default function Loading() {
  return (
    <div role="status" className="page-container py-12">
      <p className="font-semibold text-primary">Loading specialist and availability…</p>
      <div aria-hidden className="mt-6 grid gap-6 motion-safe:animate-pulse lg:grid-cols-2">
        <div className="h-72 rounded-3xl bg-secondary" />
        <div className="h-96 rounded-3xl border border-border bg-card" />
      </div>
    </div>
  );
}
