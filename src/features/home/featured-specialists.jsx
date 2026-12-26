import { ArrowRight, Stethoscope } from "lucide-react";
import Link from "next/link";
import { DoctorCard } from "@/components/specialists/doctor-card";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DIRECTORY_PATH } from "@/features/specialists/directory-search";
import { cn } from "@/lib/utils";

export function FeaturedSpecialists({ doctors = [], isLoading = false, error = false }) {
  const verifiedDoctors = doctors.filter((doctor) => doctor.verified === true);

  return (
    <section aria-labelledby="featured-title" className="page-container home-band">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold tracking-widest text-primary uppercase">Top-rated demo profiles</p>
          <h2 id="featured-title" className="text-section-title font-semibold">Featured medical specialists</h2>
        </div>
        <Link href={DIRECTORY_PATH} data-slot="button" className={cn(buttonVariants({ variant: "outline" }))}>
          View all specialists <ArrowRight aria-hidden="true" />
        </Link>
      </div>

      {isLoading ? (
        <Card role="status" className="border-primary/15 bg-linear-to-r from-secondary/60 to-card p-4 sm:px-5 sm:py-4">
          <p className="text-sm font-medium">Loading featured specialists…</p>
          <div aria-hidden="true" className="mt-3 h-2 w-36 rounded-full bg-border motion-safe:animate-pulse" />
        </Card>
      ) : error ? (
        <Card role="status" className="border-primary/15 bg-linear-to-r from-secondary/60 to-card p-4 sm:px-5 sm:py-4">
          <h3 className="font-semibold">Featured specialists couldn’t load</h3>
          <p className="mt-1 text-sm text-muted-foreground">Try again later or visit the specialist directory.</p>
        </Card>
      ) : verifiedDoctors.length ? (
        <ul className="grid auto-rows-fr [&_article]:shadow-panel gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {verifiedDoctors.map((doctor) => <li key={doctor.id}><DoctorCard doctor={doctor} /></li>)}
        </ul>
      ) : (
        <Card className="flex items-start gap-4 border-primary/15 bg-linear-to-r from-secondary/60 to-card p-4 sm:px-5 sm:py-4 sm:items-center">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-card text-primary">
            <Stethoscope aria-hidden="true" className="size-5" />
          </span>
          <div>
            <h3 className="font-semibold">No featured specialists yet</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Approved demo profiles appear here after users rate simulated visits.
            </p>
          </div>
        </Card>
      )}
    </section>
  );
}
