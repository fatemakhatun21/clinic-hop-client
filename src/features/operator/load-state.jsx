import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function LoadState({ error, reload }) {
  return <Card>{error ? <><p role="alert">{error}</p><Button className="mt-3" onClick={reload}>Try again</Button></>
    : <p role="status" className="motion-safe:animate-pulse">Loading…</p>}</Card>;
}
