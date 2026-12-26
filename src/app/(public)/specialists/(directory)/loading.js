import { Card } from "@/components/ui/card";

export default function Loading() {
  return (
    <div className="page-container home-section" role="status">
      <p className="text-lg font-semibold">Loading specialists…</p>
      <div aria-hidden="true" className="mt-5 grid gap-4 motion-safe:animate-pulse sm:grid-cols-2 lg:grid-cols-3">
        <Card className="col-span-full grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[1,2,3,4].map(i => <div key={i} className="h-11 rounded-md bg-secondary" />)}</Card>
        {[1, 2, 3].map((card) => <Card key={card} className="h-60 bg-card"><div className="size-12 rounded-full bg-secondary" /><div className="mt-6 h-4 w-2/3 rounded-full bg-secondary" /><div className="mt-3 h-3 rounded-full bg-secondary" /></Card>)}
      </div>
    </div>
  );
}
