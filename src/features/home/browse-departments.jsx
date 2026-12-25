import { DepartmentCards } from "@/features/departments/department-cards";

export function BrowseDepartments() {
  return (
    <section aria-labelledby="departments-title" className="border-y border-border bg-secondary/55">
      <div className="page-container home-band home-departments">
        <div className="mb-6 text-center">
          <h2 id="departments-title" className="text-section-title font-semibold">Browse by department</h2>
          <p className="mt-2 text-muted-foreground">Choose a specialty to start your search.</p>
        </div>
        <DepartmentCards />
      </div>
    </section>
  );
}
