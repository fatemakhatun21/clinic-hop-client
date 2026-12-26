"use client";

import { modeLabel, slotStatus } from "@/lib/consultation-slot.mjs";
import { useSlotClock } from "./use-slot-clock";
import { CalendarDays, Video, Hospital } from "lucide-react";
import { useState } from "react";
import { validFee } from "@/lib/consultation-fee";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PayNow } from "../payments/pay-now";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { authenticatedFetch } from "@/lib/authenticated-fetch";
import { authClient } from "@/lib/auth-client";

const time = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", hour: "2-digit", minute: "2-digit" });
const day = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", dateStyle: "medium" });
const input = "mt-1 block w-full rounded-md border border-input bg-background p-3";

export function AppointmentSlots({ slots: listed, followUpOf, refresh }) {
  const now = useSlotClock(listed);
  const slots = listed.filter(slot => slot.currency === "BDT" && validFee(slot.feeMinor));
  const { data, isPending } = authClient.useSession();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [booking, setBooking] = useState(null);
  const [reservedSlot, setReservedSlot] = useState(null);
  const [selection, setSelection] = useState("");
  const selected = slots.find(slot => slot.id + slot.version === selection && slotStatus(slot, now) === "available");

  async function submit(event) {
    event.preventDefault();
    if (!selected || busy) return;
    if (slotStatus(selected) !== "available") {
      setSelection("");
      setError("This slot has expired. Choose another time.");
      if (refresh) refresh();
      else router.refresh();
      return;
    }
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      const response = await authenticatedFetch("/api/patient/appointments", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slotId: selected.id, version: selected.version,
          symptoms: form.get("symptoms"), history: form.get("history"), followUpOf }),
      });
      if (response.ok) {
        setBooking(await response.json());
        if (!followUpOf) {
          setReservedSlot(selected);
          router.refresh();
        }
      } else if ([404, 409].includes(response.status)) {
        setSelection("");
        setError("This slot changed, is unavailable or overlaps another appointment. Choose a different time.");
        if (!followUpOf) router.refresh();
      } else if (response.status === 400) setError("Check your symptoms and consultation details.");
      else if ([401, 403].includes(response.status)) setError("Booking requires active, individual patient and doctor accounts.");
      else throw new Error();
    } catch {
      setError("We couldn’t verify the result. Check My appointments before retrying.");
    } finally {
      setBusy(false);
    }
  }

  return <Card id="available-slots" className="min-w-0 scroll-mt-28 self-start space-y-4 border-t-4 border-t-primary text-sm shadow-panel">
    <h2 className="flex items-center gap-3 text-xl font-semibold"><CalendarDays className="size-6 shrink-0 text-primary" aria-hidden />{booking ? "Demo reservation submitted" : "Available demo appointments"}</h2>
    {booking ? <div role="status" className="space-y-3 rounded-xl bg-secondary p-4">
      {reservedSlot && <p className="border-b border-border pb-3 font-semibold">
        {day.format(new Date(reservedSlot.startsAt))} · {time.format(new Date(reservedSlot.startsAt))}–{time.format(new Date(reservedSlot.endsAt))} Dhaka · {modeLabel(reservedSlot.mode)}
      </p>}
      <p>Pending · Unpaid · {booking.currency} {(booking.feeMinor / 100).toFixed(2)}</p>
      <p>Held until {time.format(new Date(booking.holdExpiresAt))} Dhaka time.
        Unpaid reservations expire automatically.</p>
      <PayNow visit={booking} />
      <Link className="font-semibold text-primary underline" href="/dashboard/patient/appointments">My appointments</Link>
    </div> : <>
      {error && <p role="alert" className="rounded-xl bg-destructive/10 p-3 text-destructive">{error}</p>}
      {!slots.length ? <p className="rounded-xl border border-dashed border-border bg-background p-5 text-muted-foreground">No appointment slots are currently listed.</p> :
        <form onSubmit={submit} className={followUpOf ? "space-y-4" : "space-y-4 leading-relaxed [&_label]:font-medium [&_textarea]:text-base [&_textarea]:font-normal sm:[&_textarea]:text-sm"}>
          <fieldset className="min-w-0" disabled={busy}>
            <legend className={followUpOf ? undefined : "text-sm font-semibold"}>Choose one consultation slot · Dhaka time (UTC+6)</legend>
            <div className="mt-3 grid max-h-80 gap-2 overflow-auto p-1">
              {slots.map(slot => <label key={slot.id} className="flex cursor-pointer items-center gap-3 rounded-xl border border-border p-3 has-disabled:cursor-not-allowed has-disabled:opacity-70 hover:bg-accent has-checked:border-primary has-checked:bg-secondary motion-safe:transition-colors">
                <input type="checkbox" name="slot" className="accent-primary" disabled={slotStatus(slot, now) !== "available"} checked={selected === slot}
                  onChange={event => setSelection(event.target.checked ? slot.id + slot.version : "")} />
                <span><span className="mb-1 block font-semibold">{day.format(new Date(slot.startsAt))} · {time.format(new Date(slot.startsAt))}–{time.format(new Date(slot.endsAt))}</span>
                  <span className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-primary">
                    {slot.mode === "online" ? <Video size={15} aria-hidden /> : <Hospital size={15} aria-hidden />}
                    {modeLabel(slot.mode)} · {slot.currency} {(slot.feeMinor / 100).toFixed(2)}
                    {slotStatus(slot, now) === "expired" && <strong> · Expired</strong>}</span></span>
              </label>)}
            </div>
          </fieldset>
          {!followUpOf && !selected && !error && (selection || !slots.some(slot => slotStatus(slot, now) === "available")) && (
            <p role="status" className="text-muted-foreground">
              {selection ? "This time is no longer available. Choose another slot." : "No times available. Refresh availability to check again."}
            </p>
          )}
          {isPending ? <p role="status">Checking account…</p> : !data?.user ?
            <Link href="/login" className="font-semibold text-primary underline">Sign in as a Patient to book</Link> :
            data.user.role !== "patient" || data.user.suspended ? <p>Booking requires an active Patient account.</p> :
            <>
              <label className="block">Fictional symptoms or reason for consultation
                <textarea className={input} name="symptoms" required maxLength={1500} rows={3} /></label>
              <label className="block">Fictional history or medicines (optional)
                <textarea className={input} name="history" maxLength={2000} rows={2} /></label>
              <p className="text-muted-foreground">Use made-up details only. The assigned demo operator can read them. This unpaid hold lasts up to 15 minutes or until the visit starts. Payment uses the SSLCommerz sandbox.</p>
              {!followUpOf && selected && <p role="status" className="rounded-lg bg-accent p-3 font-medium text-accent-foreground">
                Selected · {day.format(new Date(selected.startsAt))} · {time.format(new Date(selected.startsAt))} Dhaka · {modeLabel(selected.mode)} · {selected.currency} {(selected.feeMinor / 100).toFixed(2)}
              </p>}
              <Button type="submit" className="w-full" disabled={!selected || busy}>{busy ? "Reserving…" : "Reserve demo appointment"}</Button>
            </>}
        </form>}
      <Button variant="outline" className="w-full" disabled={busy} onClick={refresh ?? (() => router.refresh())}>Refresh availability</Button>
    </>}
  </Card>;
}
