import { notFound } from "next/navigation";
import { AccountPreview } from "@/features/auth/account-preview";

export default async function Page({ params }) {
  const { role, section } = await params;
  if (role !== "patient" || !["appointments", "payments"].includes(section)) notFound();
  return <AccountPreview role={role} section={section} />;
}
