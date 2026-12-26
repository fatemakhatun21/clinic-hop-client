import { CalendarDays, Hospital, Video } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function AuthPanel({ title, description, children, wide = false, branded = false }) {
  const form = (
    <Card className={cn("mx-auto w-full min-w-0 p-5 shadow-panel sm:p-9",
      wide ? "max-w-[39rem]" : "max-w-md",
      branded && "max-w-none rounded-2xl sm:p-7 lg:rounded-l-none lg:p-8 [&_button[type=submit]]:h-auto [&_button[type=submit]]:min-h-11 [&_button[type=submit]]:py-2 [&_[aria-invalid=true]]:bg-destructive/5 [&_button]:whitespace-normal"
    )}>
      <h1 id="auth-title" className={cn("text-3xl font-semibold tracking-tight", branded && "text-2xl sm:text-3xl")}>{title}</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
      {children}
    </Card>
  );

  if (!branded) return form;
  return (
    <div className={cn("mx-auto grid w-full max-w-xl grid-cols-1 rounded-2xl shadow-panel",
      wide ? "lg:max-w-5xl lg:grid-cols-[2fr_3fr]" : "lg:max-w-4xl lg:grid-cols-2")}>
      <aside className="relative isolate hidden flex-col justify-center overflow-hidden rounded-l-2xl bg-illustration p-8 text-illustration-foreground lg:flex">
        <svg viewBox="0 0 400 400" fill="none" aria-hidden className="absolute -top-28 -right-24 -z-10 w-full text-footer-accent">
          <circle cx="200" cy="200" r="175" stroke="currentColor" strokeDasharray="5 9" opacity=".4" />
          <circle cx="200" cy="200" r="118" stroke="currentColor" opacity=".2" />
          <circle cx="200" cy="318" r="5" fill="currentColor" />
        </svg>
        <p className="font-heading text-4xl xl:text-5xl leading-tight font-bold tracking-tight">
          Find. Book.<br /><span className="text-footer-accent">Consult.</span>
        </p>
        <svg aria-hidden viewBox="0 0 340 76" className="my-8 w-full fill-none stroke-footer-accent">
          <path d="M0 40H80L97 10L115 69L131 26L145 40H216L230 20L242 55L255 40H340" strokeWidth="2" strokeLinejoin="round" />
        </svg>
        <ul className="space-y-5 text-sm">
          {[[CalendarDays, "Appointment schedules"], [Video, "Online consultations"], [Hospital, "In-person visits"]].map(([Icon, text]) => (
            <li key={text} className="flex items-center gap-3">
              <Icon aria-hidden className="size-9 rounded-xl bg-footer-border/60 p-2 text-footer-accent" />{text}
            </li>
          ))}
        </ul>
      </aside>
      {form}
    </div>
  );
}
