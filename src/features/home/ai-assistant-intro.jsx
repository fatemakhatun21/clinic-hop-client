import { ArrowRight, Bot } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function AiAssistantIntro() {
  return (
    <section aria-labelledby="assistant-title" className="page-container home-band-end">
      <Card className="grid items-center gap-6 rounded-3xl bg-linear-to-br from-secondary to-card sm:p-8 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
        <div>
          <h2 id="assistant-title" className="text-section-title font-semibold text-foreground">AI Health Assistant</h2>
          <p className="mt-2 max-w-[58ch] text-sm leading-relaxed">
            Approved adult evaluators can explore fictional scenarios and learn to navigate the specialist directory.
          </p>
          <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-foreground">
            <strong>Medical disclaimer.</strong> This educational demo cannot assess symptoms or replace professional care. In an emergency, contact local emergency services immediately.
          </p>
          <Link href="/ai-health-assistant" data-slot="button" className={cn(buttonVariants({ variant: "outline", className: "mt-5 w-fit" }))}>
            About the demo <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <figure className="rounded-2xl border border-primary/15 bg-card p-4 text-sm leading-relaxed shadow-panel sm:p-5">
          <figcaption className="mb-4 flex items-center gap-2 border-b border-border pb-3 font-semibold text-primary">
            <Bot aria-hidden="true" className="size-5" /> Educational chat preview
          </figcaption>
          <p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-primary px-4 py-2 text-primary-foreground">
            <span className="sr-only">Question. </span>How do I find a specialist in my city?
          </p>
          <p className="mt-3 max-w-[94%] rounded-2xl rounded-bl-sm bg-secondary px-4 py-3">
            <span className="sr-only">Answer. </span>Enter your city in the homepage search. Add a specialty to narrow the results, then select “Find specialists”.
          </p>
        </figure>
      </Card>
    </section>
  );
}
