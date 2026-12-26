import { RotateCcw, ChevronDown, SlidersHorizontal, Search } from "lucide-react";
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
    <Card className="min-w-0 scroll-mt-28 p-4 shadow-panel sm:p-5" id="directory-filters">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="directory-filter-title" className="flex items-center gap-2 text-lg font-semibold">
          <SlidersHorizontal aria-hidden className="size-5 text-primary" />Filters
        </h2>
        <a className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary hover:underline sm:hidden" href="#directory-results">
          Skip to results<ChevronDown aria-hidden className="size-4" />
        </a>
      </div>
      <form action={DIRECTORY_PATH} method="get" role="search" aria-labelledby="directory-filter-title" className="mt-4">
        <div className="grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { name: "name", label: "Doctor name", placeholder: "Search by name" },
            { name: "specialty", label: "Specialty", placeholder: "e.g. Cardiology" },
            { name: "city", label: "City or location", placeholder: "e.g. Dhaka" },
          ].map(({ name, label, placeholder }) => (
            <FilterField key={name} name={name} label={label}>
              <Input id={`filter-${name}`} name={name} type="search" placeholder={placeholder} maxLength={MAX_SEARCH_LENGTH} defaultValue={filters[name]} />
            </FilterField>
          ))}
          <FilterField name="department" label="Department">
            <FilterSelect name="department" defaultValue={filters.department?.slug ?? ""}>
              <option value="">All departments</option>
              {departments.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
            </FilterSelect>
          </FilterField>
          <fieldset className="min-w-0">
            <legend className="sr-only">Consultation fee in BDT</legend>
            <div className="grid grid-cols-2 gap-2">
              {[{ name: "minFee", label: "Min (BDT)" }, { name: "maxFee", label: "Max (BDT)" }].map(({ name, label }) => (
                <FilterField key={name} name={name} label={label}>
                  <Input
                    id={`filter-${name}`}
                    name={name}
                    type="number"
                    min={0}
                    max={MAX_FEE}
                    placeholder={name === "minFee" ? "0" : "Any"}
                    step="any"
                    inputMode="decimal"
                    defaultValue={filters[name] ?? ""}
                    aria-invalid={rangeError || undefined}
                    aria-describedby={rangeError ? "fee-range-error" : undefined}
                  />
                </FilterField>
              ))}
            </div>
          </fieldset>
          <FilterField name="sort" label="Sort by">
            <FilterSelect name="sort" defaultValue={filters.sort}>
              {directorySorts.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </FilterSelect>
          </FilterField>
          <div className="flex flex-wrap gap-2 sm:col-span-2 lg:justify-end [&>*]:px-2 sm:[&>*]:px-4">
            <Button type="submit" className="flex-1 lg:flex-none"><Search aria-hidden />Apply filters</Button>
            {/* A full navigation also clears unsent edits when the URL is already unfiltered. */}
            <a href={DIRECTORY_PATH} data-slot="button" className={buttonVariants({ variant: "outline", className: "flex-1 lg:flex-none" })}>
              <RotateCcw aria-hidden />Clear filters
            </a>
          </div>
        </div>
        {rangeError && (
          <p id="fee-range-error" role="alert" className="mt-3 rounded-md bg-destructive/5 p-3 text-sm text-destructive">Maximum fee must be at least the minimum fee.</p>
        )}
      </form>
    </Card>
  );
}
