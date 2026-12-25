import { Building2, ListFilter, Video } from "lucide-react";

const benefits = [
  { title: "Start with the right specialty", description: "Browse care by department or search by specialty and city.", Icon: ListFilter },
  { title: "Find care close to you", description: "Use a city as your starting point when looking for an in-person visit.", Icon: Building2 },
  { title: "Choose how you consult", description: "ClinicHop is designed to support both clinic visits and online consultations.", Icon: Video },
];

export function WhyClinicHop() {
  return (
    <section aria-labelledby="why-title" className="page-container home-band">
      <h2 id="why-title" className="text-center text-section-title font-semibold">Why choose ClinicHop?</h2>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {benefits.map(({ title, description, Icon }) => (
          <li key={title} className="rounded-xl border border-border bg-card p-5 lg:p-6">
            <Icon aria-hidden="true" className="mb-4 size-11 rounded-xl bg-secondary p-2.5 text-primary" />
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
