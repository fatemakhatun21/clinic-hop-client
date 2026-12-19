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
    <section aria-labelledby="featured-title" className="page-container home-section">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
        <h2 id="featured-title" className="text-section-title font-semibold">Featured medical specialists</h2>
        <Link href={DIRECTORY_PATH} data-slot="button" className={cn(buttonVariants({ variant: "outline" }))}>
          View all specialists <ArrowRight aria-hidden="true" />
        </Link>
      </div>

      {isLoading ? (
        <Card role="status" className="bg-secondary">
          <p className="text-sm font-medium">Loading featured specialists…</p>
          <div aria-hidden="true" className="mt-3 h-2 w-36 rounded-full bg-border motion-safe:animate-pulse" />
        </Card>
      ) : error ? (
        <Card role="status" className="bg-secondary">
          <h3 className="font-semibold">Featured specialists couldn’t load</h3>
          <p className="mt-1 text-sm text-muted-foreground">Try again later or visit the specialist directory.</p>
        </Card>
      ) : verifiedDoctors.length ? (
        <ul className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {verifiedDoctors.map((doctor) => <li key={doctor.id}><DoctorCard doctor={doctor} /></li>)}
        </ul>
      ) : (
        <Card className="flex items-start gap-4 bg-secondary sm:items-center">
          <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground">
            <Stethoscope aria-hidden="true" className="size-5" />
          </span>
          <div>
            <h3 className="font-semibold">No featured specialists yet</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Verified profiles will appear here when the specialist directory is connected.
            </p>
          </div>
        </Card>
      )}
    </section>
  );
}
