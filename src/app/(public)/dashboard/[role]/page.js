import { notFound } from "next/navigation";
import { AccountPreview } from "@/features/auth/account-preview";

export default async function Page({ params }) {
  const { role } = await params;
  if (!["patient", "operator", "admin"].includes(role)) notFound();
  return <AccountPreview role={role} />;
}
