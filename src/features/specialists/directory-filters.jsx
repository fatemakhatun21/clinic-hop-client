import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DIRECTORY_PATH, directorySorts, MAX_FEE, MAX_SEARCH_LENGTH } from "./directory-search";

function FilterField({ label, name, children }) {
  return (
    <div className="min-w-0">
      <label htmlFor={`filter-${name}`} className="mb-1.5 block text-sm font-medium">{label}</label>
      {children}
    </div>
  );
}

function FilterSelect({ name, defaultValue, children }) {
  return (
    <div className="relative">
      <select
        id={`filter-${name}`}
        name={name}
        defaultValue={defaultValue}
        className="h-11 w-full appearance-none rounded-md border border-input bg-background py-2 pr-8 pl-3 text-base text-foreground hover:border-ring sm:text-sm"
      >
        {children}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
}

export function DirectoryFilters({ filters, rangeError, departments }) {
  return (
    <Card className="self-start">
      <h2 id="directory-filter-title" className="text-lg font-semibold">Filters</h2>
      <form action={DIRECTORY_PATH} method="get" aria-labelledby="directory-filter-title" className="mt-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {[
            { name: "name", label: "Doctor name" },
            { name: "specialty", label: "Specialty" },
            { name: "city", label: "City or location" },
          ].map(({ name, label }) => (
            <FilterField key={name} name={name} label={label}>
              <Input id={`filter-${name}`} name={name} type="search" maxLength={MAX_SEARCH_LENGTH} defaultValue={filters[name]} />
            </FilterField>
          ))}
          <FilterField name="department" label="Department">
            <FilterSelect name="department" defaultValue={filters.department?.slug ?? ""}>
              <option value="">All departments</option>
              {departments.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
            </FilterSelect>
          </FilterField>
          <fieldset className="min-w-0">
            <legend className="mb-2 text-sm font-medium">Consultation fee</legend>
            <div className="grid grid-cols-2 gap-2">
              {[{ name: "minFee", label: "Minimum fee" }, { name: "maxFee", label: "Maximum fee" }].map(({ name, label }) => (
                <FilterField key={name} name={name} label={label}>
                  <Input
                    id={`filter-${name}`}
                    name={name}
                    type="number"
                    min={0}
                    max={MAX_FEE}
                    step="0.01"
                    inputMode="decimal"
                    defaultValue={filters[name] ?? ""}
                    aria-invalid={rangeError || undefined}
                    aria-describedby={rangeError ? "fee-range-error" : undefined}
                  />
                </FilterField>
              ))}
            </div>
            {rangeError && (
              <p id="fee-range-error" className="mt-2 text-sm text-destructive">Maximum fee must be at least the minimum fee.</p>
            )}
          </fieldset>
          <FilterField name="sort" label="Sort by">
            <FilterSelect name="sort" defaultValue={filters.sort}>
              {directorySorts.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </FilterSelect>
          </FilterField>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Button type="submit">Apply filters</Button>
          <Link href={DIRECTORY_PATH} data-slot="button" className={buttonVariants({ variant: "ghost" })}>Clear filters</Link>
        </div>
      </form>
    </Card>
  );
}
