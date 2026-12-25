"use client";

import { CircleCheck, CircleX, Clock3, ReceiptText, ShieldQuestion } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { authenticatedFetch } from "@/lib/authenticated-fetch";
import { Payment } from "../patient/records";

export function PaymentResult({ id }) {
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

  const heading = payment?.reviewReason ? "Payment under review" :
    ({ paid: "Payment verified · Appointment confirmed", failed: "Payment failed",
      cancelled: "Payment cancelled", pending: "Verification pending" })[payment?.status];
  const StatusIcon = payment?.reviewReason ? ShieldQuestion :
    ({ paid: CircleCheck, failed: CircleX, cancelled: CircleX, pending: Clock3 })[payment?.status] || ReceiptText;
  return <div className="page-container py-10 sm:py-16">
    <Card className="mx-auto max-w-xl space-y-5 rounded-3xl bg-linear-to-b from-secondary via-card to-card wrap-anywhere shadow-panel sm:p-10">
      <div className="flex items-center gap-3 text-sm font-semibold text-primary">
        <StatusIcon aria-hidden className="size-12 shrink-0 rounded-2xl bg-card p-3 shadow-panel" />
        SSLCommerz · Sandbox
      </div>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{heading || "Payment status"}</h1>
      {!id ? <p>Open payment history to check your transactions.</p> : <>
        {busy && <p role="status" className="motion-safe:animate-pulse">Checking your payment…</p>}
        {error && <p role="alert" className="rounded-xl bg-destructive/10 p-4 text-destructive">{error} <Link href="/login" className="underline">Sign in</Link></p>}
        {payment && <section className="border-y border-dashed border-border"><h2 className="sr-only">Transaction details</h2><Payment item={payment} /></section>}
        {payment?.status === "pending" && <p>Do not pay again while verification is pending. Contact support with your transaction reference if unresolved.</p>}
        {["failed", "cancelled"].includes(payment?.status) && <p>You can retry from My appointments while the unpaid hold is still active.</p>}
        {(!payment || payment.status === "pending") && <Button disabled={busy} onClick={() => {
          setError(""); setBusy(true); setAttempt(value => value + 1);
        }}>Check again</Button>}
      </>}
      <div className="flex flex-wrap justify-between gap-4 border-t border-dashed border-input pt-5 text-sm font-semibold text-primary underline-offset-4 [&_a:hover]:underline">
        <Link href="/dashboard/patient/appointments">My appointments</Link>
        <Link href="/dashboard/patient/payments">Payment history</Link>
      </div>
    </Card>
  </div>;
}
