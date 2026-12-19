"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Error({ retry }) {
  return (
    <section aria-labelledby="directory-error" className="page-container home-section">
      <Card className="max-w-xl">
        <h1 id="directory-error" className="text-2xl font-semibold">Specialist information couldn’t load</h1>
        <p className="mt-2 text-muted-foreground">Try loading the page again.</p>
        <Button type="button" onClick={retry} className="mt-5">Try again</Button>
      </Card>
    </section>
  );
}
