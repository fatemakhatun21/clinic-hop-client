import { ArrowLeft, ArrowRight, SearchX } from "lucide-react";
import Link from "next/link";
import { DoctorCard } from "@/components/specialists/doctor-card";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { DIRECTORY_PATH, directoryPageHref, PAGE_SIZE, specialistHref } from "./directory-search";

function DirectoryPagination({ filters, page, total }) {
  const lastPage = Math.ceil(total / PAGE_SIZE);
  if (lastPage <= 1) return null;

  return (
    <nav aria-label="Directory pages" className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
      <p className="text-sm font-semibold text-primary tabular-nums">Page {page} of {lastPage}</p>
      <div className="flex flex-wrap gap-2 max-sm:w-full max-sm:justify-between">
        {page > 1 && (
          <Link href={directoryPageHref(filters, page - 1) + "#directory-results"} rel="prev" data-slot="button" className={cn(buttonVariants({ variant: "outline" }))}>
            <ArrowLeft aria-hidden="true" /> Previous
          </Link>
        )}
        {page < lastPage && (
          <Link href={directoryPageHref(filters, page + 1) + "#directory-results"} rel="next" data-slot="button" className={cn(buttonVariants({ variant: "outline" }))}>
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
    <section id="directory-results" tabIndex={-1} aria-labelledby="directory-results-title" className="min-w-0 scroll-mt-28">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 id="directory-results-title" className="text-xl font-semibold">Specialist results</h2>
        {ready && doctors.length > 0 && (
          <p role="status" className="text-sm font-medium text-muted-foreground tabular-nums">
            {(page - 1) * PAGE_SIZE + 1}–{(page - 1) * PAGE_SIZE + doctors.length} of {total} {total === 1 ? "specialist" : "specialists"}
          </p>
        )}
      </div>
      {ready && doctors.length > 0 ? (
        <>
          <ul className="directory-list grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.map((doctor) => (
              <li key={doctor.id} className="min-w-0">
                <DoctorCard doctor={{ ...doctor, profileHref: specialistHref(doctor.id) }} />
              </li>
            ))}
          </ul>
          <DirectoryPagination filters={filters} page={page} total={total} />
        </>
      ) : (
        <Card className="flex flex-col items-center gap-4 border-dashed border-primary/30 text-center sm:py-14">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-secondary text-accent-foreground">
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
          {ready ? <Link href={DIRECTORY_PATH} className={buttonVariants({ variant: "outline" })}>Clear filters</Link> :
            status === "invalid" ? <a href="#filter-minFee" className={buttonVariants({ variant: "outline" })}>Edit fee range</a> :
            status !== "inactive" && <a href={directoryPageHref(filters, filters.page)} className={buttonVariants()}>Try again</a>}
        </Card>
      )}
    </section>
  );
}
