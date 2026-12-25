import { CalendarDays } from "lucide-react";
import Link from "next/link";
import { PublicPageIntro } from "@/components/layout/public-page-intro";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConsultationSteps } from "@/features/consultations/consultation-steps";
import { DIRECTORY_PATH } from "@/features/specialists/directory-search";
import { cn } from "@/lib/utils";

export const metadata = { title: "How It Works" };

export default function Page() {
  return (
    <>
      <PublicPageIntro icon={CalendarDays} category="Appointment guide" title="How it works" description="A guide to the four steps in a ClinicHop appointment, from choosing a specialist to attending your consultation." />
      <div className="page-container home-section lg:grid lg:grid-cols-[1fr_2fr] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-10">
        <section className="consultation-guide lg:contents" aria-labelledby="booking-steps">
          <h2 id="booking-steps" className="mb-5 text-section-title lg:col-start-1 lg:row-start-1 font-semibold">The consultation process</h2>
          <ConsultationSteps detailed />
        </section>
        <Card className="mt-8 flex flex-wrap items-center justify-between gap-4 bg-linear-to-br from-secondary to-card lg:col-start-1 lg:row-start-2 lg:mt-0 lg:self-start">
          <div>
            <h2 className="text-lg font-semibold">Start with a specialist search</h2>
            <p className="mt-2 text-sm text-muted-foreground">Open a specialist profile to check available times and consultation fees.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href={DIRECTORY_PATH} data-slot="button" className={buttonVariants()}>Find specialists</Link>
            <Link href="/clinics-departments" data-slot="button" className={cn(buttonVariants({ variant: "outline" }))}>Browse departments</Link>
          </div>
        </Card>
      </div>
    </>
  );
}
