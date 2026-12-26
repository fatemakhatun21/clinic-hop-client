import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function LoadState({ error, reload, compact = false }) {
  if (compact) return <Card>{error ? <><p role="alert">{error}</p><Button className="mt-3" onClick={reload}>Try again</Button></>
    : <p role="status" className="motion-safe:animate-pulse">Loading…</p>}</Card>;
  return <Card>
    {error ? <div className="flex flex-wrap items-center gap-3">
      <AlertCircle aria-hidden className="size-5 text-destructive" />
      <p role="alert" className="flex-[1_1_12rem] text-sm">{error}</p>
      <Button variant="outline" onClick={reload}>Try again</Button>
    </div> : <div role="status" className="space-y-3 motion-safe:animate-pulse">
      <span className="sr-only">Loading…</span>
      <div className="h-5 w-2/5 rounded bg-secondary" />
      <div className="h-3 w-full rounded bg-secondary" />
      <div className="h-3 w-3/4 rounded bg-secondary" />
    </div>}
  </Card>;
}
