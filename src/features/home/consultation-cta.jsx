import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { DIRECTORY_PATH } from "@/features/specialists/directory-search";
import { cn } from "@/lib/utils";

export function ConsultationCta() {
  return (
    <section aria-labelledby="consultation-title" className="page-container pb-12 sm:pb-16">
      <div className="flex flex-wrap items-center justify-between gap-5 rounded-xl bg-illustration px-5 py-8 text-white [--ring:var(--illustration-foreground)] sm:px-9 sm:py-10">
        <div>
          <h2 id="consultation-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Start your specialist search</h2>
          <p className="mt-2 text-sm leading-relaxed text-illustration-foreground">
            Explore the directory as you plan your next consultation.
          </p>
        </div>
        <Link href={DIRECTORY_PATH} data-slot="button" className={cn(buttonVariants({ variant: "outline" }))}>
          Explore specialists <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
