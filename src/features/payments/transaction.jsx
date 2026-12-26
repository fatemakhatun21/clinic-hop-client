import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Download, ReceiptText } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { authenticatedFetch } from "@/lib/authenticated-fetch";
import { modeLabel } from "@/lib/consultation-slot.mjs";
import { amountLabel, localTime, paymentState } from "./payment-display.mjs";

const badges = {
  paid: ["Paid", "bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200"],
  pending: ["Pending", "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200"],
  review: ["Under review", "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200"],
  failed: ["Failed", "bg-destructive/10 text-destructive"],
  cancelled: ["Cancelled", "bg-muted text-muted-foreground"],
  refunded: ["Refunded", "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-200"],
};

export function ReceiptButton({ item, primary = false }) {
  const [busy, setBusy] = useState(false);
  if (paymentState(item) !== "paid") return null;
  async function download() {
    setBusy(true);
    try {
      const response = await authenticatedFetch("/api/patient/payments/" + item._id + "/receipt",
        { signal: AbortSignal.timeout(20000) });
      if (!response.ok || !response.headers.get("content-type")?.startsWith("application/pdf")) throw new Error();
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
  return <Button variant={primary ? "default" : "outline"} disabled={busy} onClick={download}
    className={primary ? "h-12 w-full rounded-xl sm:w-auto sm:px-7" : "w-full sm:w-auto"}>
    <Download aria-hidden />{busy ? "Preparing…" : "Download receipt"}
  </Button>;
}

export function Payment({ item }) {
  const state = paymentState(item);
  const [label, color] = badges[state] ?? ["Unknown", "bg-muted"];
  const visit = item.appointment;
  return <article className="flex min-w-0 flex-wrap items-center gap-4 py-5 text-sm wrap-anywhere">
    <ReceiptText aria-hidden className="hidden size-11 shrink-0 rounded-xl bg-secondary p-2.5 text-primary md:block" />
    <div className="min-w-0 flex-[1_1_17rem] space-y-1.5">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-lg font-bold tabular-nums">{amountLabel(item)}</h3>
        <span className={"rounded-full px-2.5 py-1 text-xs font-semibold " + color}>{label}</span>
      </div>
      {visit && <p className="font-medium">{visit.doctorName} · {modeLabel(visit.mode)}</p>}
      <p className="text-muted-foreground">{localTime(item.paidAt || item.createdAt)}</p>
      <p className="text-xs text-muted-foreground">Transaction ID · <span className="font-mono">{item.transactionId}</span></p>
      <p className="text-xs text-muted-foreground">{item.provider ? "SSLCommerz sandbox" : "Demo payment"} · Booking {item.appointmentId}</p>
    </div>
    <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
      {item.provider && <Link className="inline-flex min-h-11 items-center gap-1 font-semibold text-primary hover:underline"
        href={"/payment/" + (state === "paid" ? "success" : state === "failed" ? "failure" : state === "cancelled" ? "cancel" : "pending") + "?id=" + item._id}>
        {item.status === "pending" ? "Check verification" : "View details"}<ArrowUpRight aria-hidden size={16} />
      </Link>}
      <ReceiptButton item={item} />
    </div>
  </article>;
}
