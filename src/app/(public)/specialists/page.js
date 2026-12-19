import Link from "next/link";
import { RoutePlaceholder } from "@/features/foundation/route-placeholder";
import { DIRECTORY_PATH, readDirectorySearch } from "@/features/specialists/directory-search";

export const metadata = { title: "Find Specialists" };

export default async function Page({ searchParams }) {
  const { specialty, city, department } = readDirectorySearch(await searchParams);
  const filters = [
    { label: "Specialty", value: specialty },
    { label: "City", value: city },
    { label: "Department", value: department?.name },
  ].filter(({ value }) => value);

  return (
    <RoutePlaceholder
      title="Find Specialists"
      details={filters.length > 0 && (
        <section aria-labelledby="selected-search" className="mt-6 max-w-lg rounded-xl border border-border bg-secondary p-5">
          <h2 id="selected-search" className="font-semibold">Your search</h2>
          <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
            {filters.map(({ label, value }) => (
              <div key={label} className="min-w-0">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="mt-1 wrap-break-word font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          <Link href={DIRECTORY_PATH} className="mt-4 inline-block rounded-sm text-sm font-semibold text-primary underline underline-offset-4">
            Clear search
          </Link>
        </section>
      )}
    >
      The specialist directory and consultation search will be available in a later phase.
    </RoutePlaceholder>
  );
}
