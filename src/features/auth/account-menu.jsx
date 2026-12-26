"use client";

import { profileImage } from "@/lib/profile-image.mjs";
import { Avatar } from "@base-ui/react/avatar";
import { Menu } from "@base-ui/react/menu";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { useResource } from "@/features/operator/api";
import { reviewLabel } from "@/lib/review-status";
import { Badge } from "@/components/ui/badge";

const item = "block cursor-pointer rounded-md px-3 py-3 text-sm data-highlighted:bg-accent";

function ApplicationStatus() {
  const { data, error } = useResource("operator/profile");
  return <p className="px-3 py-2 text-xs text-muted-foreground" role="status">
    Application · {data ? reviewLabel(data.reviewStatus) : error ? "Status unavailable" : "Checking…"}
  </p>;
}

export function AccountMenu({ user, onSelect }) {
  const router = useRouter();
  const pathname = usePathname();
  const [busy, setBusy] = useState(false);
  const label = { patient: "Patient", operator: "Operator", admin: "Admin" }[user.role];

  async function logout() {
    setBusy(true);
    const id = toast.loading("Signing out…");
    try {
      const { error } = await authClient.signOut();
      if (error) throw new Error();
      onSelect?.();
      const protectedPage = pathname === "/profile" || pathname.startsWith("/dashboard/");
      router.replace(protectedPage ? "/login" : "/");
      toast.success("Signed out.", { id });
    } catch {
      toast.error("Could not sign out. Please try again.", { id });
    } finally {
      setBusy(false);
    }
  }

  return (
    <Menu.Root>
      <Menu.Trigger disabled={busy} className="flex cursor-pointer items-center gap-2 rounded-lg p-1 hover:bg-muted">
        <Avatar.Root className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary">
          <Avatar.Image src={user.image ? profileImage(user.image) : undefined} alt="" referrerPolicy="no-referrer" className="size-full object-cover" />
          <Avatar.Fallback>{user.name.slice(0, 1)}</Avatar.Fallback>
        </Avatar.Root>
        <span className="grid justify-items-start gap-0.5 text-sm">
          <span className="max-w-24 truncate font-semibold">{user.name}</span>
          <Badge>{label}</Badge>
        </span>
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={8} className="z-[60]">
          <Menu.Popup className="w-56 rounded-xl border border-border bg-background p-2 text-foreground shadow-panel">
            {user.role === "operator" && <ApplicationStatus />}
            {label && (
              <Menu.LinkItem className={item} onClick={onSelect} render={<Link href={`/dashboard/${user.role}`} />}>
                {label} dashboard
              </Menu.LinkItem>
            )}
            {user.role === "operator" && (
              <Menu.LinkItem className={item} onClick={onSelect} render={<Link href="/dashboard/operator/queue" />}>
                Patient queue
              </Menu.LinkItem>
            )}
            {user.role === "patient" && (
              <Menu.LinkItem className={item} onClick={onSelect} render={<Link href="/dashboard/patient/appointments" />}>
                My appointments
              </Menu.LinkItem>
            )}
            <Menu.LinkItem className={item} onClick={onSelect} render={<Link href="/profile" />}>
              Profile settings
            </Menu.LinkItem>
            <Menu.Item className={item} onClick={logout}>Log out</Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
