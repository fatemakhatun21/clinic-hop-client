"use client";

import { ArrowRight, CalendarDays, CircleCheck, CircleX, Clock3, ReceiptText, ShieldQuestion } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { authenticatedFetch } from "@/lib/authenticated-fetch";
import { modeLabel } from "@/lib/consultation-slot.mjs";
import { ReceiptButton } from "./transaction";
import { amountLabel, localTime, paymentState } from "./payment-display.mjs";
import { authClient } from "@/lib/auth-client";

export function PaymentResult({ id }) {
  const { data, isPending } = authClient.useSession();
  if (isPending) return <p role="status" className="page-container py-12">Checking your session…</p>;
  if (!data?.user) return <p className="page-container py-12"><Link href="/login" className="font-semibold text-primary underline">Sign in</Link> as the booking patient to view this payment.</p>;
  return <Result key={data.session.id} id={id} />;
}

function Result({ id }) {
  const [payment, setPayment] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [busy, setBusy] = useState(true);

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();
    const { signal } = controller;
    authenticatedFetch("/api/patient/payments/" + id + (attempt ? "/verify" : ""),
      { signal, method: attempt ? "POST" : "GET" }).then(async response => {
      if (!response.ok) throw new Error();
      const result = await response.json();
      if (!signal.aborted) setPayment(result);
    }).catch(() => {
      if (!signal.aborted) setError("Unable to verify this payment. Sign in as the booking patient and check payment history.");
    }).finally(() => { if (!signal.aborted) setBusy(false); });
    return () => controller.abort();
  }, [id, attempt]);

  const state = payment && paymentState(payment);
  const paid = state === "paid";
  const visit = payment?.appointment;
  const [heading, Icon] = {
    paid: ["Payment verified", CircleCheck],
    failed: ["Payment failed", CircleX],
    cancelled: ["Payment cancelled", CircleX],
    pending: ["Verification pending", Clock3],
    review: ["Payment under review", ShieldQuestion],
    refunded: ["Payment refunded", ReceiptText],
  }[state] ?? ["Payment status", ReceiptText];
  return <div className="page-container py-8 sm:py-14">
    <Card className="mx-auto max-w-3xl overflow-hidden rounded-3xl p-0 wrap-anywhere shadow-panel sm:p-0">
      <header className="flex flex-wrap items-center justify-between gap-5 border-b border-border bg-linear-to-br from-secondary to-card p-5 sm:p-8">
        <div className="flex min-w-0 items-center gap-4">
          <Icon aria-hidden className="size-12 shrink-0 rounded-2xl bg-card p-2.5 text-primary shadow-panel sm:size-16 sm:p-3.5" />
          <div>
            <p className="text-xs font-semibold tracking-wider text-primary uppercase">SSLCommerz · Sandbox</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{heading}</h1>
          </div>
        </div>
        {payment && <div>
          <p className="text-sm text-muted-foreground">{paid ? "Amount paid" : "Transaction amount"}</p>
          <p className="text-2xl font-bold tabular-nums">{amountLabel(payment)}</p>
        </div>}
      </header>
      <div className="space-y-6 p-5 sm:p-8">
        {!id ? <p>Open payment history to check your transactions.</p> : <>
          {busy && <p role="status" className="motion-safe:animate-pulse">Checking your payment…</p>}
          {error && <p role="alert" className="rounded-xl bg-destructive/10 p-4 text-destructive">{error} <Link href="/login" className="underline">Sign in</Link></p>}
          {payment && <>
            <div className="grid gap-6 sm:grid-cols-2">
              <section className="min-w-0">
                <h2 className="mb-4 flex items-center gap-2 font-semibold"><CalendarDays aria-hidden className="size-5 text-primary" />Appointment</h2>
                {visit ? <dl className="grid gap-3">
                  <Detail label="Doctor" value={visit.doctorName} />
                  <Detail label="Clinic" value={visit.clinic} />
                  <Detail label="Date and time" value={localTime(visit.startsAt)} />
                  <Detail label="Consultation" value={modeLabel(visit.mode)} />
                  <Detail label="Booking status" value={visit.status && visit.status[0].toUpperCase() + visit.status.slice(1).replaceAll("_", " ")} />
                </dl> : <p className="text-sm text-muted-foreground">Appointment details unavailable.</p>}
              </section>
              <section className="min-w-0 border-t border-border pt-5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                <h2 className="mb-4 flex items-center gap-2 font-semibold"><ReceiptText aria-hidden className="size-5 text-primary" />Transaction</h2>
                <dl className="grid gap-3">
                  <Detail label="Payment status" value={paid ? "Paid · Verified" : heading} />
                  <Detail label={paid ? "Verified at" : "Created at"} value={localTime(paid ? payment.verifiedAt : payment.createdAt)} />
                  <Detail label="Transaction ID" value={payment.transactionId} />
                  <Detail label="Booking reference" value={payment.appointmentId} />
                </dl>
              </section>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-muted p-4">
              <p className="min-w-0 flex-[1_1_14rem] text-sm text-muted-foreground">Test transaction only. No real funds were transferred.</p>
              <ReceiptButton primary item={payment} />
            </div>
          </>}
          {(state === "pending" || state === "review") && <p>Do not pay again while verification is pending. Contact support with your transaction reference if unresolved.</p>}
          {["failed", "cancelled"].includes(state) && <p>You can retry from My appointments while the unpaid hold is still active.</p>}
          {(!payment || payment.status === "pending") && <Button disabled={busy} onClick={() => {
            setError(""); setBusy(true); setAttempt(value => value + 1);
          }}>Check again</Button>}
        </>}
        <nav aria-label="Patient records" className="flex flex-wrap justify-between gap-3 border-t border-border pt-5 text-sm font-semibold text-primary underline-offset-4 [&_a:hover]:underline">
          <Link className="inline-flex items-center gap-2" href="/dashboard/patient/appointments"><CalendarDays aria-hidden size={17} />My appointments</Link>
          <Link className="inline-flex items-center gap-2" href="/dashboard/patient/payments">Payment history<ArrowRight aria-hidden size={17} /></Link>
        </nav>
      </div>
    </Card>
  </div>;
}

function Detail({ label, value }) {
  return <div>
    <dt className="text-xs text-muted-foreground">{label}</dt>
    <dd className="mt-1 text-sm font-medium">{value || "Not recorded"}</dd>
  </div>;
}
