import { redirect } from "next/navigation";
import { PublicPageIntro } from "@/components/layout/public-page-intro";
import { getDepartments } from "@/features/departments/get-departments";
import { DirectoryFilters } from "@/features/specialists/directory-filters";
import { DirectoryResults } from "@/features/specialists/directory-results";
import { directoryPageHref, PAGE_SIZE, readDirectorySearch } from "@/features/specialists/directory-search";
import { listSpecialists } from "@/features/specialists/specialist-data";

export const metadata = { title: "Find Specialists" };

export default async function Page({ searchParams }) {
  const departments = await getDepartments();
  const filters = readDirectorySearch(await searchParams, departments);
  const { minFee, maxFee } = filters;
  const rangeError = minFee !== null && maxFee !== null && minFee > maxFee;
  const result = filters.unavailableDepartment ? { status: "inactive" } : rangeError ? { status: "invalid" } : await listSpecialists(filters);

  if (result.status === "ready") {
    const lastPage = Math.max(1, Math.ceil(result.total / PAGE_SIZE));
    if (filters.page > lastPage) redirect(directoryPageHref(filters, lastPage));
  }

  return (
    <>
      <PublicPageIntro
        title="Find specialists"
        description="Search by doctor name, specialty, or city. Refine your search by department and consultation fee."
      />
      <div className="page-container home-section space-y-6">
        <DirectoryFilters departments={departments} key={directoryPageHref(filters, 1)} filters={filters} rangeError={rangeError} />
        <DirectoryResults result={result} filters={filters} />
      </div>
    </>
  );
}
