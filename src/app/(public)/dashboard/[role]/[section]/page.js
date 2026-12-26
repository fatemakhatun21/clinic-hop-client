import { notFound } from "next/navigation";
import { AccountPreview } from "@/features/auth/account-preview";

export default async function Page({ params }) {
  const { role, section } = await params;
  const pages = { admin: ["users", "doctors", "departments", "appointments", "transactions"], patient: ["appointments", "history", "payments"], operator: ["profile", "schedule", "queue"] };
  if (!Object.hasOwn(pages, role) || !pages[role].includes(section)) notFound();
  return <AccountPreview role={role} section={section} />;
}
