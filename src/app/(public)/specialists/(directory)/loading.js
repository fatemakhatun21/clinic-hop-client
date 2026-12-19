import { Card } from "@/components/ui/card";

export default function Loading() {
  return (
    <div className="page-container home-section" role="status">
      <p className="text-lg font-semibold">Loading specialists…</p>
      <div aria-hidden="true" className="mt-5 grid gap-4 md:grid-cols-3 motion-safe:animate-pulse">
        {[1, 2, 3].map((card) => <Card key={card} className="h-36 bg-secondary" />)}
      </div>
    </div>
  );
}
