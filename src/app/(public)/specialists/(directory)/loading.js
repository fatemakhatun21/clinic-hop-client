import { Card } from "@/components/ui/card";

export default function Loading() {
  return (
    <div className="page-container home-section" role="status">
      <p className="text-lg font-semibold">Loading specialists…</p>
      <div aria-hidden="true" className="mt-5 grid gap-4 md:grid-cols-[17rem_1fr_1fr] motion-safe:animate-pulse">
        {[1, 2, 3].map((card) => <Card key={card} className="h-60 bg-card"><div className="size-12 rounded-full bg-secondary" /><div className="mt-6 h-4 w-2/3 rounded-full bg-secondary" /><div className="mt-3 h-3 rounded-full bg-secondary" /></Card>)}
      </div>
    </div>
  );
}
