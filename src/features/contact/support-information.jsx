import { HeartPulse, LifeBuoy, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";

export function SupportInformation() {
  return (
    <aside aria-label="Support information" className="grid content-start gap-4">
      <Card>
        <LifeBuoy aria-hidden="true" className="mb-3 size-10 rounded-xl bg-secondary p-2 text-primary" />
        <h2 className="text-lg font-semibold">Patient support</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Support channels and response hours will be published when they open.</p>
      </Card>
      <Card className="border-transparent bg-illustration text-illustration-foreground">
        <HeartPulse aria-hidden="true" className="mb-3 size-7 text-footer-accent" />
        <h2 className="text-lg font-semibold text-footer-foreground">Medical emergencies</h2>
        <p className="mt-2 text-sm leading-relaxed">If you need immediate medical help, call your local emergency number. This form is for general support.</p>
      </Card>
      <Card>
        <h2 className="text-lg font-semibold">Location map</h2>
        <div className="mt-3 flex min-h-24 items-center gap-3 rounded-md border border-dashed border-primary/40 bg-secondary/60 p-4">
          <MapPin aria-hidden="true" className="size-5 shrink-0 text-primary" />
          <p className="text-sm leading-relaxed text-muted-foreground">A map will appear here after verified locations are available.</p>
        </div>
      </Card>
    </aside>
  );
}
