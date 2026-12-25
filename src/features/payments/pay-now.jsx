"use client";

import { validFee } from "@/lib/consultation-fee";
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

  async function checkout(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage("");
    try {
      const response = await authenticatedFetch("/api/patient/appointments/" + visit._id + "/checkout", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))),
      });
      if (response.ok) {
        const url = new URL((await response.json()).url);
        if (url.origin !== "https://sandbox.sslcommerz.com" || url.username || url.password) throw new Error();
        window.location.assign(url.href);
        return;
      }
      setMessage({
        400: "Check the billing details and amount.",
        401: "Sign in again to continue.",
        403: "Only the booking patient can pay.",
        409: "This reservation is unavailable or a payment is processing. Check payment history before retrying.",
        422: "Add a valid phone number to your profile and ensure your email is at most 50 characters.",
        429: "Please wait before trying again.",
        502: "The sandbox declined checkout. Check your billing details before retrying.",
      }[response.status] || "Checkout unavailable. Check payment history before trying again.");
    } catch {
      setMessage("Unable to verify checkout. Check payment history before trying again.");
    }
    setBusy(false);
  }

  if (expired) return <p role="status">Hold ended. Refresh to check the booking.</p>;
  if (visit.currency !== "BDT" || !validFee(visit.feeMinor)) return <p>Outside the sandbox payment range.</p>;
  return <div className="min-w-0 space-y-3">
    <Button type="button" disabled={busy} aria-expanded={open} onClick={() => setOpen(!open)}>
      {open ? "Close checkout" : "Pay Now"}
    </Button>
    {open && <form className="grid max-w-md gap-3 text-sm" onSubmit={checkout}>
      <p>SSLCommerz sandbox · Bangladesh · Test only. Use test billing details and a test account with a phone number.
        Your name, email, phone and billing details go to SSLCommerz.</p>
      {["address", "city", "postcode"].map(key => <label key={key} className="grid gap-1">
        {key === "address" ? "Billing address" : key === "city" ? "City" : "Postcode"}
        <input className="min-w-0 rounded-md border border-input bg-background p-2" name={key} required
          maxLength={key === "postcode" ? 4 : 50} pattern={key === "postcode" ? "[0-9]{4}" : undefined} />
      </label>)}
      <Button type="submit" disabled={busy}>{busy ? "Opening checkout…" : "Continue · BDT " + (visit.feeMinor / 100).toFixed(2)}</Button>
      {message && <div role="alert">{message} <Link className="underline" href="/profile">Profile</Link> · <Link className="underline" href="/dashboard/patient/payments">Payment history</Link></div>}
    </form>}
  </div>;
}
