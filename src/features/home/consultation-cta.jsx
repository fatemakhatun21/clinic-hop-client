import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { DIRECTORY_PATH } from "@/features/specialists/directory-search";
import { cn } from "@/lib/utils";

export function ConsultationCta() {
  return (
    <section aria-labelledby="consultation-title" className="page-container home-band-end">
      <div className="relative isolate flex flex-wrap overflow-hidden items-center justify-between gap-5 rounded-3xl bg-radial-[at_85%_150%] from-footer-border to-illustration px-5 py-8 text-white [--ring:var(--illustration-foreground)] sm:px-9 sm:py-10">
        <svg aria-hidden="true" viewBox="0 0 760 160" preserveAspectRatio="none"
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-full fill-none stroke-footer-accent opacity-10 sm:w-3/4 sm:opacity-20">
          <path d="M0 84 H215 L238 30 L268 134 L298 52 L322 84 H455 L474 48 L498 118 L522 84 H760"
            strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <div>
          <h2 id="consultation-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Start your specialist search</h2>
          <p className="mt-2 text-sm leading-relaxed text-illustration-foreground">
            Explore the directory as you plan your next consultation.
          </p>
        </div>
        <Link href={DIRECTORY_PATH} data-slot="button" className={cn(buttonVariants({ variant: "outline", className: "rounded-full border-transparent bg-footer-accent text-illustration hover:text-foreground" }))}>
          Explore specialists <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
