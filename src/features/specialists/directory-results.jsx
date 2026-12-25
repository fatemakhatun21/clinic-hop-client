import { ArrowLeft, ArrowRight, SearchX } from "lucide-react";
import Link from "next/link";
import { DoctorCard } from "@/components/specialists/doctor-card";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { directoryPageHref, PAGE_SIZE, specialistHref } from "./directory-search";

function DirectoryPagination({ filters, page, total }) {
  const lastPage = Math.ceil(total / PAGE_SIZE);
  if (lastPage <= 1) return null;

  return (
    <nav aria-label="Directory pages" className="mt-6 flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-muted-foreground">Page {page} of {lastPage}</p>
      <div className="flex flex-wrap gap-2">
        {page > 1 && (
          <Link href={directoryPageHref(filters, page - 1)} rel="prev" data-slot="button" className={cn(buttonVariants({ variant: "outline" }))}>
            <ArrowLeft aria-hidden="true" /> Previous
          </Link>
        )}
        {page < lastPage && (
          <Link href={directoryPageHref(filters, page + 1)} rel="next" data-slot="button" className={cn(buttonVariants({ variant: "outline" }))}>
            Next <ArrowRight aria-hidden="true" />
          </Link>
        )}
      </div>
    </nav>
  );
}

export function DirectoryResults({ result, filters }) {
  const { status, doctors, total, page } = result;
  const ready = status === "ready";

  return (
    <section aria-labelledby="directory-results-title" className="min-w-0">
      <h2 id="directory-results-title" className="mb-4 text-xl font-semibold">Specialist results</h2>
      {ready && doctors.length > 0 ? (
        <>
          <p className="mb-4 text-sm text-muted-foreground">{total} {total === 1 ? "specialist" : "specialists"}</p>
          <ul className="grid auto-rows-fr gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {doctors.map((doctor) => (
              <li key={doctor.id}>
                <DoctorCard doctor={{ ...doctor, profileHref: specialistHref(doctor.id) }} />
              </li>
            ))}
          </ul>
          <DirectoryPagination filters={filters} page={page} total={total} />
        </>
      ) : (
        <Card className="flex items-start gap-4 bg-secondary">
          <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground">
            <SearchX aria-hidden="true" className="size-5" />
          </span>
          <div>
            <h3 className="font-semibold">
              {ready ? "No matching specialists" : status === "inactive" ? "Department unavailable" : status === "invalid" ? "Check your fee range" : "Directory data is currently unavailable"}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {ready ? "Try adjusting your search or clearing the filters." : status === "inactive" ? <Link className="underline" href="/specialists">Browse active departments</Link> : status === "invalid" ? "Update the minimum or maximum fee and apply your filters again." : "Please apply your filters again or try later."}
            </p>
          </div>
        </Card>
      )}
    </section>
  );
}
