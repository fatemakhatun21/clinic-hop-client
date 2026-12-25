"use client";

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
  return <div className="page-container py-12">
    <Card className="mx-auto max-w-xl space-y-4">
      <h1 className="text-2xl font-semibold">{heading || "Payment status"}</h1>
      {!id ? <p>Open payment history to check your transactions.</p> : <>
        {busy && <p role="status">Checking your payment…</p>}
        {error && <p role="alert">{error} <Link href="/login" className="underline">Sign in</Link></p>}
        {payment && <Payment item={payment} />}
        {payment?.status === "pending" && <p>Do not pay again while verification is pending. Contact support with your transaction reference if unresolved.</p>}
        {["failed", "cancelled"].includes(payment?.status) && <p>You can retry from My appointments while the unpaid hold is still active.</p>}
        {(!payment || payment.status === "pending") && <Button disabled={busy} onClick={() => {
          setError(""); setBusy(true); setAttempt(value => value + 1);
        }}>Check again</Button>}
      </>}
      <div className="flex flex-wrap gap-4 text-primary underline">
        <Link href="/dashboard/patient/appointments">My appointments</Link>
        <Link href="/dashboard/patient/payments">Payment history</Link>
      </div>
    </Card>
  </div>;
}
