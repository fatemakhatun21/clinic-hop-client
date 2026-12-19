import { CalendarDays, CreditCard, Search, Video } from "lucide-react";
import { Card } from "@/components/ui/card";

const steps = [
  { title: "Find Doctor", description: "Look for a specialist by specialty or city.", detail: "Open a specialist profile to review their qualifications, clinic, and listed consultation fee.", Icon: Search },
  { title: "Pick Slot", description: "Choose an available time and consultation format.", detail: "Check the appointment time and whether it is online or in person before continuing.", Icon: CalendarDays },
  { title: "Instant Payment", description: "Pay the consultation fee to confirm the appointment.", detail: "Once checkout is enabled, review the fee and keep your payment confirmation for reference.", Icon: CreditCard },
  { title: "Get Consultation", description: "Meet your specialist online or visit the clinic.", detail: "When bookings are available, follow the appointment instructions for your online visit or clinic location.", Icon: Video },
];

export function ConsultationSteps({ detailed = false }) {
  return (
    <ol className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map(({ title, description, detail, Icon }, index) => (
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
            {detailed && <p className="mt-3 border-t border-border pt-3 text-sm leading-relaxed text-muted-foreground">{detail}</p>}
          </Card>
        </li>
      ))}
    </ol>
  );
}
