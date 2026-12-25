import { ArrowRight, Bot } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function AiAssistantIntro() {
  return (
    <section aria-labelledby="assistant-title" className="page-container pb-12 sm:pb-16">
      <Card className="grid gap-4 bg-accent text-accent-foreground sm:grid-cols-[auto_1fr_auto] sm:items-start sm:gap-5">
        <span className="grid size-11 place-items-center rounded-lg border border-input bg-background text-primary">
          <Bot aria-hidden="true" className="size-5" />
        </span>
        <div>
          <h2 id="assistant-title" className="text-xl font-semibold text-foreground sm:text-2xl">AI Health Assistant</h2>
          <p className="mt-2 max-w-[58ch] text-sm leading-relaxed">
            Approved adult evaluators can explore fictional scenarios and learn to navigate the specialist directory.
          </p>
          <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-foreground">
            <strong>Medical disclaimer.</strong> This educational demo cannot assess symptoms or replace professional care. In an emergency, contact local emergency services immediately.
          </p>
        </div>
        <Link href="/ai-health-assistant" data-slot="button" className={cn(buttonVariants({ variant: "outline", className: "w-fit" }))}>
          About the demo <ArrowRight aria-hidden="true" />
        </Link>
      </Card>
    </section>
  );
}
