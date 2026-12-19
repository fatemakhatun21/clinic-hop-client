import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function AppointmentSlots({ slots }) {
  return (
    <Card className="self-start">
      <h2 id="slot-title" className="text-lg font-semibold">Available appointments</h2>
      {slots.length > 0 ? (
        <fieldset className="mt-4">
          <legend className="text-sm font-medium">Choose a consultation slot</legend>
          <ul className="mt-3 grid gap-2">
            {slots.map(({ id, startsAt, label, mode }) => (
              <li key={id}>
                <label className="flex cursor-pointer gap-3 rounded-md border border-input p-3 text-sm hover:bg-accent">
                  <input type="radio" name="appointment-slot" value={id} className="mt-1.5 shrink-0 accent-primary" />
                  <span className="min-w-0 wrap-break-word">
                    <time dateTime={startsAt} className="block font-medium">{label}</time>{" "}
                    <span className="mt-1 block text-muted-foreground">{mode}</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      ) : (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">No appointment slots are currently listed.</p>
      )}
      <Button type="button" disabled className="mt-5">Book consultation</Button>
      <p className="mt-2 text-sm text-muted-foreground">Online booking is not yet available.</p>
    </Card>
  );
}
