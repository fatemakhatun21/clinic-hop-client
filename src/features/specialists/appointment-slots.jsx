"use client";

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

export function AppointmentSlots({ slots: listed }) {
  const slots = listed.filter(slot => slot.currency === "BDT" && validFee(slot.feeMinor));
  const { data, isPending } = authClient.useSession();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [booking, setBooking] = useState(null);
  const [selection, setSelection] = useState("");
  const selected = slots.find(slot => slot.id + slot.version === selection);

  async function submit(event) {
    event.preventDefault();
    if (!selected || busy) return;
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      const response = await authenticatedFetch("/api/patient/appointments", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slotId: selected.id, version: selected.version,
          symptoms: form.get("symptoms"), history: form.get("history") }),
      });
      if (response.ok) {
        setBooking(await response.json());
        router.refresh();
      } else if ([404, 409].includes(response.status)) {
        setSelection("");
        setError("This slot changed, is unavailable or overlaps another appointment. Choose a different time.");
        router.refresh();
      } else if (response.status === 400) setError("Check your symptoms and consultation details.");
      else if ([401, 403].includes(response.status)) setError("Sign in with an active Patient account to book.");
      else throw new Error();
    } catch {
      setError("We couldn’t verify the result. Check My appointments before retrying.");
    } finally {
      setBusy(false);
    }
  }

  return <Card id="available-slots" className="scroll-mt-28 self-start space-y-4 text-sm">
    <h2 className="text-lg font-semibold">{booking ? "Reservation submitted" : "Available appointments"}</h2>
    {booking ? <div role="status" className="space-y-3">
      <p>Pending · Unpaid · {booking.currency} {(booking.feeMinor / 100).toFixed(2)}</p>
      <p>Held until {time.format(new Date(booking.holdExpiresAt))} Dhaka time.
        Unpaid reservations expire automatically.</p>
      <PayNow visit={booking} />
      <Link className="font-semibold text-primary underline" href="/dashboard/patient/appointments">My appointments</Link>
    </div> : <>
      {error && <p role="alert">{error}</p>}
      {!slots.length ? <p>No appointment slots are currently listed.</p> :
        <form onSubmit={submit} className="space-y-4">
          <fieldset disabled={busy}>
            <legend>Choose a consultation slot · Dhaka time (UTC+6)</legend>
            <div className="mt-3 grid max-h-80 gap-2 overflow-auto">
              {slots.map(slot => <label key={slot.id} className="flex cursor-pointer gap-3 rounded-md border border-input p-3 hover:bg-accent has-checked:border-primary">
                <input type="radio" name="slot" required className="accent-primary" checked={selected === slot}
                  onChange={() => setSelection(slot.id + slot.version)} />
                <span><span className="block font-medium">{day.format(new Date(slot.startsAt))} · {time.format(new Date(slot.startsAt))}–{time.format(new Date(slot.endsAt))}</span>
                  {slot.mode === "online" ? "Online" : "In person"} · {slot.currency} {(slot.feeMinor / 100).toFixed(2)}</span>
              </label>)}
            </div>
          </fieldset>
          {isPending ? <p role="status">Checking account…</p> : !data?.user ?
            <Link href="/login" className="font-semibold text-primary underline">Sign in as a Patient to book</Link> :
            data.user.role !== "patient" || data.user.suspended ? <p>Booking requires an active Patient account.</p> :
            <>
              <label className="block">Symptoms or reason for consultation
                <textarea className={input} name="symptoms" required maxLength={1500} rows={3} /></label>
              <label className="block">Relevant history or medicines (optional)
                <textarea className={input} name="history" maxLength={2000} rows={2} /></label>
              <p className="text-muted-foreground">Shared with the assigned specialist. This unpaid hold lasts up to 15 minutes or until the visit starts. Payment uses the SSLCommerz sandbox.</p>
              <Button type="submit" disabled={!selected || busy}>{busy ? "Reserving…" : "Reserve appointment"}</Button>
            </>}
        </form>}
      <Button variant="outline" disabled={busy} onClick={() => router.refresh()}>Refresh availability</Button>
    </>}
  </Card>;
}
