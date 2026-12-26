"use client";

import { validFee } from "@/lib/consultation-fee";
import { toast } from "sonner";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { authenticatedFetch } from "@/lib/authenticated-fetch";

export function PayNow({ visit }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [expired, setExpired] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setExpired(true), Math.max(0, Date.parse(visit.holdExpiresAt) - Date.now()));
    return () => clearTimeout(timer);
  }, [visit.holdExpiresAt]);

  function reportError(text) {
    setMessage(text);
    toast.error(text);
  }

  function toggleCheckout() {
    setMessage("");
    setOpen(!open);
  }

  async function checkout(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage("");
    try {
      const response = await authenticatedFetch("/api/patient/appointments/" + visit._id + "/checkout", {
        method: "POST", signal: AbortSignal.timeout(45000), headers: { "Content-Type": "application/json" },
        body: "{}",
      });
      if (response.ok) {
        const url = new URL((await response.json()).url);
        if (url.origin !== "https://sandbox.sslcommerz.com" || url.username || url.password) throw new Error();
        window.location.assign(url.href);
        return;
      }
      reportError({
        400: "Check the reservation amount.",
        401: "Sign in again to continue.",
        403: "Only the booking patient can pay.",
        409: "This reservation is unavailable or a payment is processing. Check payment history before retrying.",
        429: "Please wait before trying again.",
        502: "The sandbox declined checkout. Please try again later.",
      }[response.status] || "Checkout unavailable. Check payment history before trying again.");
    } catch {
      reportError("Unable to verify checkout. Check payment history before trying again.");
    }
    setBusy(false);
  }

  if (expired) return <p role="status">Hold ended. Refresh to check the booking.</p>;
  if (visit.currency !== "BDT" || !validFee(visit.feeMinor)) return <p>This fee is outside the sandbox payment range of BDT 10.00–500,000.00.</p>;
  return <div className="min-w-0 space-y-3">
    <Button type="button" disabled={busy} aria-expanded={open} onClick={toggleCheckout}>
      {open ? "Close checkout" : "Pay Now"}
    </Button>
    {open && <form className="grid max-w-md gap-3 text-sm" onSubmit={checkout}>
      <p className="rounded-xl border border-primary/25 bg-primary/5 p-4 leading-relaxed"><strong>Demo checkout · SSLCommerz sandbox</strong><br />This educational project provides no medical service. We send fictional contact and billing details. Use only test payment details on the next page.</p>
      <Button type="submit" disabled={busy}>{busy ? "Opening checkout…" : "Continue · BDT " + (visit.feeMinor / 100).toFixed(2)}</Button>
    </form>}
    {message && <div role="alert" className="rounded-xl border border-destructive/30 bg-destructive/5 p-3 leading-relaxed">{message}<br /> <Link className="underline" href="/dashboard/patient/payments">Payment history</Link></div>}
  </div>;
}
