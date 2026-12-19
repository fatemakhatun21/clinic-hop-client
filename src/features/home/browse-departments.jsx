import { DepartmentCards } from "@/features/departments/department-cards";

export function BrowseDepartments() {
  return (
    <section aria-labelledby="departments-title" className="border-y border-border bg-secondary">
      <div className="page-container home-section">
        <h2 id="departments-title" className="text-section-title font-semibold">Browse by department</h2>
        <p className="mt-3 text-muted-foreground">Choose a specialty to start your search.</p>
        <div className="mt-7"><DepartmentCards /></div>
      </div>
    </section>
  );
}
