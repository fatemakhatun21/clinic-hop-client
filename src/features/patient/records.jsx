import { modeLabel } from "@/lib/consultation-slot.mjs";
import { PayNow } from "../payments/pay-now";
import { DocumentDownload } from "@/components/dashboard/document-download";
import Link from "next/link";
import { useState } from "react";
import { CalendarDays, Download, ReceiptText } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { authenticatedFetch } from "@/lib/authenticated-fetch";

function date(value) {
  return new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

function Status({ value }) {
  const styles = {
    pending: "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200",
    confirmed: "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-200",
    cancelled: "bg-muted text-muted-foreground",
    failed: "bg-destructive/10 text-destructive",
  };
  return <Badge className={styles[value]}>{value[0].toUpperCase() + value.slice(1).replace("_", " ")}</Badge>;
}

export function Empty({ payments, view }) {
  const Icon = payments ? ReceiptText : CalendarDays;
  const filter = view && view !== "all" ? view + " " : "";
  return (
    <div className="flex flex-col items-center gap-3 py-9 text-center">
      <Icon className="size-7 text-primary" aria-hidden />
      <p className="text-sm text-muted-foreground">{payments ? "Your payment history will appear here." : "No " + filter + "appointments."}</p>
      {!payments && ["all", "upcoming"].includes(view) && (
        <Link className="text-sm font-semibold text-primary hover:underline" href="/specialists">Find a specialist</Link>
      )}
    </div>
  );
}

function VisitReview({ item, refresh }) {
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(null);
  if (saved || item.rating) return <p className="text-sm font-semibold text-primary">Your rating · {saved || item.rating}/5</p>;

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const rating = Number(form.get("rating"));
    const comment = form.get("comment").trim();
    const publish = form.has("publish");
    if (publish && !comment) return toast.error("Write a comment or uncheck public sharing.");
    setBusy(true);
    try {
      const response = await authenticatedFetch("/api/patient/appointments/" + item._id + "/review", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating, comment, publish }),
      });
      if (response.status === 409) {
        toast.error("This appointment is no longer available for review.");
        refresh();
      } else if (response.status === 400) toast.error("Check your rating and remove links or contact details.");
      else if (!response.ok) throw new Error();
      else {
        setSaved(rating);
        toast.success("Review saved.");
      }
    } catch {
      toast.error("Could not save your review. Please retry.");
    } finally { setBusy(false); }
  }
  return <details className="rounded-xl border border-border p-4 text-sm">
    <summary className="cursor-pointer font-semibold text-primary">Rate this demo appointment</summary>
    <form onSubmit={submit} className="mt-4 grid max-w-lg gap-3">
      <fieldset><legend className="mb-2">Your rating out of 5</legend>
        <div className="flex flex-wrap gap-2">{[1, 2, 3, 4, 5].map(n =>
          <label key={n} className="flex cursor-pointer items-center gap-1 rounded-lg border border-border px-3 py-2 has-checked:bg-secondary">
            <input type="radio" name="rating" value={n} required className="accent-primary" />{n}
          </label>)}</div>
      </fieldset>
      <label>Feedback about the booking experience (optional)
        <textarea name="comment" rows={3} maxLength={400} className="mt-2 block w-full rounded-md border border-input bg-background p-3" />
      </label>
      <p className="text-muted-foreground">Leave out names, contact details and health information. You can submit once.</p>
      <label className="flex items-start gap-2"><input className="mt-1 accent-primary" type="checkbox" name="publish" />
        Show my comment and score on the homepage without my name.</label>
      <Button type="submit" disabled={busy} className="w-fit">{busy ? "Saving…" : "Submit review"}</Button>
    </form>
  </details>;
}

export function Appointment({ item, refresh }) {
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);

  async function cancel() {
    setBusy(true);
    try {
      const response = await authenticatedFetch("/api/patient/appointments/" + item._id + "/cancel", { method: "PATCH" });
      if (response.status === 409) toast.error("Booking changed or payment is pending. Check payment history.");
      else if (response.ok) toast.success("Appointment cancelled.");
      else throw new Error();
      refresh();
    } catch {
      toast.error("Could not cancel the appointment. Please try again.");
      setBusy(false);
    }
  }

  return (
    <article className="space-y-4 py-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0 space-y-1 break-words">
          <div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold">{item.doctorName}</h3><Status value={item.status} /></div>
          <p className="text-sm">{date(item.startsAt)}</p>
          {item.paymentStatus && <p className="text-sm capitalize">{item.paymentStatus} · {item.currency} {(item.feeMinor / 100).toFixed(2)}</p>}
          {item.status === "pending" && item.holdExpiresAt && <p className="text-sm">Held until {date(item.holdExpiresAt)}</p>}
          {item.cancellationReason === "expired" && <p className="text-sm">Reservation expired</p>}
          <p className="text-sm text-muted-foreground">{[item.specialty, modeLabel(item.mode), item.clinic].filter(Boolean).join(" · ")}</p>
        </div>
        {item.status === "pending" && !confirm && (
          <Button variant="outline" onClick={() => setConfirm(true)}>Cancel appointment</Button>
        )}
      </div>
      {item.status === "pending" && item.paymentStatus === "unpaid" && item.holdExpiresAt && !confirm && <PayNow visit={item} />}
      {item.status === "completed" && <VisitReview key={item._id} item={item} refresh={refresh} />}
      {item.documents && (
        <div className="flex flex-wrap gap-2">
          {["notes", "prescription"].map(type => item.documents[type]?.issuedAt && (
            <DocumentDownload key={type} role="patient" type={type} id={item._id} />
          ))}
        </div>
      )}
      {confirm && (
        <div className="rounded-lg bg-muted p-4" role="group" aria-label="Confirm cancellation">
          <p className="mb-3 text-sm">Cancel this appointment? This cannot be undone.</p>
          <div className="flex flex-wrap gap-2">
            <Button disabled={busy} variant="outline" onClick={() => setConfirm(false)}>Keep appointment</Button>
            <Button disabled={busy} variant="destructive" onClick={cancel}>{busy ? "Cancelling…" : "Yes, cancel"}</Button>
          </div>
        </div>
      )}
    </article>
  );
}

export function Payment({ item }) {
  const [busy, setBusy] = useState(false);
  const money = new Intl.NumberFormat(undefined, { style: "currency", currency: item.currency, currencyDisplay: "code" });
  const amount = item.amountMinor / 10 ** money.resolvedOptions().maximumFractionDigits;

  async function download() {
    setBusy(true);
    try {
      const response = await authenticatedFetch("/api/patient/payments/" + item._id + "/receipt");
      if (!response.ok || !response.headers.get("content-type")?.includes("application/pdf")) throw new Error();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(await response.blob());
      link.download = "ClinicHop-receipt-" + item._id + ".pdf";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      toast.success("Receipt download started.");
    } catch {
      toast.error("Receipt unavailable. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="flex flex-wrap items-center justify-between gap-4 py-5">
      <div className="min-w-0 space-y-1">
        <div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold">{money.format(amount)}</h3><Status value={item.status} /></div>
        <p className="text-sm">{date(item.paidAt || item.createdAt)}</p>
        <p className="break-all text-xs text-muted-foreground">Transaction {item.transactionId}</p>
      </div>
      {item.provider && <div className="space-y-1 text-sm wrap-anywhere">
        <p>SSLCommerz sandbox · Booking {item.appointmentId}</p>
        {item.reviewReason && <p>Administrative review required</p>}
        {item.status === "pending" && <Link className="text-primary underline" href={"/payment/pending?id=" + item._id}>Check verification</Link>}
      </div>}
      {item.status === "paid" && (!item.provider || item.verifiedAt) && (
        <Button variant="outline" disabled={busy} onClick={download}><Download aria-hidden />{busy ? "Preparing…" : "Download receipt"}</Button>
      )}
    </article>
  );
}
