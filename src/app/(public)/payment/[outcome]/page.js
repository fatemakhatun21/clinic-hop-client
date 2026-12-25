import { notFound } from "next/navigation";
import { PaymentResult } from "@/features/payments/payment-result";

export const metadata = { title: "Payment status", robots: { index: false }, referrer: "no-referrer" };

export default async function Page({ params, searchParams }) {
  const { outcome } = await params;
  const { id } = await searchParams;
  if (!["success", "failure", "cancel", "pending"].includes(outcome)) notFound();
  return <PaymentResult key={id} id={typeof id === "string" && /^[0-9a-f]{24}$/.test(id) ? id : null} />;
}
