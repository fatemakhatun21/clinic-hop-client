import { CalendarDays, CreditCard, Search, Video } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";

const steps = [
  { title: "Find Doctor", description: "Look for a specialist by specialty or city.", Icon: Search },
  { title: "Pick Slot", description: "Choose an available time and consultation format.", Icon: CalendarDays },
  { title: "Instant Payment", description: "Pay the consultation fee to confirm the appointment.", Icon: CreditCard },
  { title: "Get Consultation", description: "Meet your specialist online or visit the clinic.", Icon: Video },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-it-works-title" className="page-container home-section">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="how-it-works-title" className="text-section-title font-semibold">How it works</h2>
          <p className="mt-3 text-muted-foreground">Four steps from finding a doctor to attending a consultation.</p>
        </div>
        <Link href="/how-it-works" className="rounded-sm text-sm font-semibold text-primary underline-offset-4 hover:underline">
          View the guide
        </Link>
      </div>
      <ol className="mt-7 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ title, description, Icon }, index) => (
          <li key={title}>
            <Card className="h-full">
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="grid size-10 place-items-center rounded-lg bg-accent text-accent-foreground">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span aria-hidden="true" className="text-sm font-semibold text-muted-foreground tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  );
}
