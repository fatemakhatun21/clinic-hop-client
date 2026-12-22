"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { RoutePlaceholder } from "@/features/foundation/route-placeholder";

export function AccountPreview({ role }) {
  const { data, isPending } = authClient.useSession();
  const user = data?.user;
  if (isPending) return <p className="page-container py-14" role="status">Loading account…</p>;
  if (!user) return <div className="page-container py-14"><Link href="/login">Sign in to continue</Link></div>;
  if (role && role !== user.role) {
    return <p className="page-container py-14">Your account cannot access this dashboard.</p>;
  }

  const pending = role === "operator" && !user.operatorVerified;
  return (
    <RoutePlaceholder title={role ? role[0].toUpperCase() + role.slice(1) + " dashboard" : "Profile settings"}>
      {pending ? "Your operator account is awaiting admin approval."
        : role ? "Dashboard tools are still in development."
        : "You’re signed in as " + user.name + ". Profile editing is coming soon."}
    </RoutePlaceholder>
  );
}
