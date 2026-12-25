import { Building2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { DepartmentCards } from "./department-cards";

export function DepartmentDirectory() {
  return (
    <div className="page-container home-section">
      <section className="department-index" aria-labelledby="department-list-title">
        <h2 id="department-list-title" className="mb-5 text-section-title font-semibold">Medical departments</h2>
        <DepartmentCards />
      </section>
      <section aria-labelledby="clinic-list-title" className="mt-8">
        <Card className="flex items-start gap-4 bg-linear-to-r from-secondary to-card">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-card text-accent-foreground">
            <Building2 aria-hidden="true" className="size-5" />
          </span>
          <div>
            <h2 id="clinic-list-title" className="text-lg font-semibold">Clinic listings</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Clinic locations and provider affiliations will appear once verified listings are available.
            </p>
          </div>
        </Card>
      </section>
    </div>
  );
}
