"use client";

import { validFee } from "@/lib/consultation-fee";
import { toast } from "sonner";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { authenticatedFetch } from "@/lib/authenticated-fetch";

const phoneMessage = "Add a valid phone number in Profile Settings (7–15 digits, optional leading +), then retry checkout.";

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

  async function toggleCheckout() {
    setMessage("");
    if (open) return setOpen(false);
    setBusy(true);
    try {
      const response = await authenticatedFetch("/api/patient/profile", { signal: AbortSignal.timeout(10000) });
      if (!response.ok) {
        return reportError(response.status === 401 ? "Sign in again to continue." : "Could not check your profile. Retry before paying.");
      }
      const { phone } = await response.json();
      if (typeof phone !== "string" || !/^\+?\d{7,15}$/.test(phone.replace(/[ ()-]/g, ""))) {
        setMessage(phoneMessage);
        toast.warning(phoneMessage);
        return;
      }
      setOpen(true);
    } catch {
      reportError("Could not check your profile. Check your connection and retry.");
    } finally {
      setBusy(false);
    }
  }

  async function checkout(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage("");
    try {
      const response = await authenticatedFetch("/api/patient/appointments/" + visit._id + "/checkout", {
        method: "POST", signal: AbortSignal.timeout(45000), headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))),
      });
      if (response.ok) {
        const url = new URL((await response.json()).url);
        if (url.origin !== "https://sandbox.sslcommerz.com" || url.username || url.password) throw new Error();
        window.location.assign(url.href);
        return;
      }
      const field = response.status === 422 ? (await response.json().catch(() => ({}))).field : null;
      reportError({
        400: "Check the billing details and amount.",
        401: "Sign in again to continue.",
        403: "Only the booking patient can pay.",
        409: "This reservation is unavailable or a payment is processing. Check payment history before retrying.",
        422: field === "email" ? "Checkout requires an account email of at most 50 characters."
          : phoneMessage,
        429: "Please wait before trying again.",
        502: "The sandbox declined checkout. Check your billing details before retrying.",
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
      {open ? "Close checkout" : busy ? "Checking profile…" : "Pay Now"}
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
    </form>}
    {message && <div role="alert" className="rounded-xl border border-destructive/30 bg-destructive/5 p-3 leading-relaxed">{message}<br /> <Link className="underline" href="/profile">Profile Settings</Link> · <Link className="underline" href="/dashboard/patient/payments">Payment history</Link></div>}
  </div>;
}
