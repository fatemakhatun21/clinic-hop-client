import { HeartPulse, LifeBuoy } from "lucide-react";
import { Card } from "@/components/ui/card";

export function SupportInformation() {
  const phone = process.env.CLINICHOP_SUPPORT_PHONE?.trim();
  return (
    <aside aria-label="Support information" className="grid min-w-0 content-start gap-4 wrap-anywhere sm:grid-cols-2 lg:grid-cols-1">
      <Card>
        <LifeBuoy aria-hidden="true" className="mb-3 size-10 rounded-xl bg-secondary p-2 text-primary" />
        <h2 className="text-lg font-semibold">Patient support</h2>
        <p className="mt-2 text-sm leading-relaxed">Submit a ticket for ClinicHop support. {/^\+?\d{7,15}$/.test(phone || "") &&
          <a className="font-semibold text-primary underline" href={"tel:" + phone}>Call {phone}</a>}</p>
        <p className="mt-3 text-sm text-muted-foreground">Bangladesh government information hotline · <a className="font-semibold text-primary underline" href="tel:333">333</a> (mobile). This is a separate public service.</p>
      </Card>
      <Card className="border-transparent bg-illustration text-illustration-foreground">
        <HeartPulse aria-hidden="true" className="mb-3 size-7 text-footer-accent" />
        <h2 className="text-lg font-semibold text-footer-foreground">Medical emergencies</h2>
        <p className="mt-2 text-sm leading-relaxed">In Bangladesh call <a className="font-bold underline" href="tel:999">999</a> for ambulance, fire or police. Elsewhere use your local emergency number. Do not wait for a ticket response.</p>
      </Card>
      <Card className="min-w-0 sm:col-span-2 lg:col-span-1">
        <h2 className="text-lg font-semibold">Explore Bangladesh</h2>
        <iframe className="mt-3 h-64 w-full rounded-xl border border-border" title="Interactive regional map of Bangladesh"
          loading="lazy" referrerPolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-popups"
          src="https://www.openstreetmap.org/export/embed.html?bbox=87.8%2C20.4%2C92.8%2C26.8&layer=mapnik" />
        <a className="mt-2 inline-flex min-h-11 items-center text-sm text-primary underline" href="https://www.openstreetmap.org/#map=7/23.7/90.4" target="_blank" rel="noopener noreferrer">Open larger map · © OpenStreetMap contributors</a>
      </Card>
    </aside>
  );
}
