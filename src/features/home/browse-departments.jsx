import { ArrowUpRight, Baby, Bone, Brain, HeartPulse, ScanFace, Stethoscope } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { departments, DIRECTORY_PATH } from "@/features/specialists/directory-search";

const departmentIcons = {
  cardiology: HeartPulse,
  neurology: Brain,
  pediatrics: Baby,
  dermatology: ScanFace,
  orthopedics: Bone,
  "general-medicine": Stethoscope,
};

export function BrowseDepartments() {
  return (
    <section aria-labelledby="departments-title" className="border-y border-border bg-secondary">
      <div className="page-container home-section">
        <h2 id="departments-title" className="text-section-title font-semibold">Browse by department</h2>
        <p className="mt-3 text-muted-foreground">Choose a specialty to start your search.</p>
        <ul className="mt-7 grid auto-rows-fr gap-3 min-[380px]:grid-cols-2 md:grid-cols-3 md:gap-4">
          {departments.map(({ slug, name, description }) => {
            const Icon = departmentIcons[slug];

            return (
              <li key={slug}>
                <Link
                  href={{ pathname: DIRECTORY_PATH, query: { department: slug } }}
                  className="group block h-full rounded-xl"
                >
                  <Card className="h-full transition-colors group-hover:border-ring group-focus-visible:border-ring motion-reduce:transition-none">
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground">
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
                    </div>
                    <h3 className="font-semibold">{name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
                  </Card>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
