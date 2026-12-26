import { EmptyState, Status } from "@/components/dashboard/dashboard-ui";
import { useState } from "react";
import { Prescriptions, Recommendation, dhakaTime } from "@/components/dashboard/clinical-record";
import { DocumentDownload } from "@/components/dashboard/document-download";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { modeLabel } from "@/lib/consultation-slot.mjs";
import { AppointmentSlots } from "../specialists/appointment-slots";
import { useResource } from "../operator/api";
import { LoadState } from "../operator/load-state";

function FollowUpBooking({ visit }) {
  const { data, error, reload } = useResource("doctors/" + visit.doctorId);
  if (!data) return <LoadState error={error} reload={reload} />;
  return <AppointmentSlots slots={data.slots} followUpOf={visit._id} refresh={reload} />;
}

export function MedicalHistory({ items }) {
  const [booking, setBooking] = useState(null);
  if (!items.length) return <Card><EmptyState>Completed visits and issued documents will appear here.</EmptyState></Card>;
  return (
    <section className="space-y-5">
      <p className="text-sm text-muted-foreground">Newest visits first · All times in Dhaka</p>
      <ol className="ml-2 space-y-6 border-l border-border pl-5 sm:pl-8">
        {items.map(item => (
          <li key={item._id} className="relative min-w-0 space-y-2">
            <span aria-hidden className="absolute -left-[1.7rem] top-1 size-3 rounded-full bg-primary ring-4 ring-background sm:-left-[2.45rem]" />
            <time dateTime={item.startsAt} className="text-sm font-semibold text-primary">{dhakaTime(item.startsAt)}</time>
            <Card className="min-w-0 space-y-4 break-words text-sm">
              <header className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-muted-foreground">
                  {item.followUpOf ? "Follow-up" : "Consultation"}<Status value={item.status} />
                </div>
                <h2 className="text-lg font-semibold">{item.doctorName}</h2>
                <p className="text-muted-foreground">{[item.specialty, item.clinic, modeLabel(item.mode)].filter(Boolean).join(" · ")}</p>
              </header>
              {item.followUp && <>
                <Recommendation item={item.followUp} />
                <Button aria-expanded={booking === item._id} onClick={() => setBooking(booking === item._id ? null : item._id)}>
                  {booking === item._id ? "Close booking" : "Book follow-up"}
                </Button>
                {booking === item._id && <FollowUpBooking visit={item} />}
              </>}
              <Prescriptions items={item.prescriptions} role="patient" id={item._id} />
              {item.notes && <section className="space-y-3 border-t border-border pt-4">
                <h3 className="text-base font-semibold">Consultation notes</h3>
                <p className="text-xs text-muted-foreground">Issued {dhakaTime(item.notes.issuedAt)} Dhaka</p>
                <p className="whitespace-pre-wrap leading-relaxed">{item.notes.text}</p>
                <DocumentDownload role="patient" id={item._id} type="notes" />
              </section>}
              {!item.notes && !item.prescriptions.length && <p className="text-muted-foreground">No documents issued.</p>}
            </Card>
          </li>
        ))}
      </ol>
    </section>
  );
}
