import Image from "next/image";
import { ArrowDownRight, CalendarDays, Search, Video } from "lucide-react";
import { ClinicHopLogo } from "@/components/brand/clinic-hop-logo";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PreviewForm } from "./preview-form";

const artworkIcons = [
  { Icon: Search, position: "left-[27%] top-[66%]" },
  { Icon: CalendarDays, position: "left-[67%] top-[34%]" },
  { Icon: Video, position: "left-[79%] top-[67%]" },
];

export function FoundationPreview() {
  return (
    <>
      <header className="border-b border-border">
        <div className="page-container flex min-h-18 items-center justify-between gap-3 py-3">
          <ClinicHopLogo />
          <Badge>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
            Design preview
          </Badge>
        </div>
      </header>

      <main className="page-container">
        <section
          aria-labelledby="preview-title"
          className="grid items-center gap-9 py-10 sm:py-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 lg:py-18"
        >
          <div>
            <p className="mb-4 text-sm font-semibold text-primary sm:mb-5">
              Specialist appointments & telehealth
            </p>
            <h1 id="preview-title" className="text-display font-semibold">
              Find. Book.
              <br />
              <span className="text-primary">Consult.</span>
            </h1>
            <p className="mt-5 max-w-[38ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
              Find the right specialist and arrange a consultation, online or in person.
            </p>
            <a
              href="#try-preview"
              data-slot="button"
              className={buttonVariants({ className: "mt-7" })}
            >
              Try the preview
              <ArrowDownRight aria-hidden="true" />
            </a>
          </div>

          <div
            aria-hidden="true"
            className="relative isolate aspect-[560/396] overflow-hidden rounded-2xl bg-illustration shadow-panel"
          >
            <Image
              src="/brand/care-path.svg"
              alt=""
              fill
              unoptimized
              className="object-cover"
            />
            <div className="absolute top-1/2 left-1/2 grid aspect-square w-[20%] -translate-1/2 place-items-center rounded-2xl border border-white/25 bg-illustration">
              <ClinicHopLogo
                variant="icon"
                className="w-[78%] [&_img]:h-auto [&_img]:w-full"
              />
            </div>
            {artworkIcons.map(({ Icon, position }) => (
              <div
                key={position}
                className={`absolute grid size-[9%] -translate-1/2 place-items-center rounded-lg border border-white/25 bg-illustration text-illustration-foreground ${position}`}
              >
                <Icon className="size-[48%]" strokeWidth={1.6} />
              </div>
            ))}
          </div>
        </section>

        <section
          id="try-preview"
          tabIndex={-1}
          aria-labelledby="controls-title"
          className="scroll-mt-6 border-t border-border pt-7 pb-14 sm:pt-9"
        >
          <Card className="grid items-center gap-6 bg-secondary lg:grid-cols-[1fr_1.15fr] lg:gap-12">
            <div>
              <h2 id="controls-title" className="text-xl font-semibold tracking-tight sm:text-2xl">
                Preview the interface
              </h2>
              <p id="preview-help" className="mt-2 max-w-[43ch] text-sm leading-relaxed text-muted-foreground">
                Enter a sample specialty to try the controls and see a confirmation toast.
              </p>
            </div>
            <PreviewForm />
          </Card>
        </section>
      </main>
    </>
  );
}
