"use client";

import { AdminDashboard } from "@/features/admin/admin-dashboard";
import { OperatorDashboard } from "@/features/operator/operator-dashboard";
import { PatientDashboard } from "@/features/patient/patient-dashboard";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { authenticatedFetch } from "@/lib/authenticated-fetch";
import { RoutePlaceholder } from "@/features/foundation/route-placeholder";
import { Button } from "@/components/ui/button";

function LoadingAccount() {
  return <p className="page-container py-14" role="status">Checking account access…</p>;
}

export function AccountPreview({ role, section }) {
  const { data, isPending, error, refetch } = authClient.useSession();
  const router = useRouter();
  useEffect(() => {
    if (!isPending && !error && !data?.user) router.replace("/login");
  }, [data, error, isPending, router]);

  if (error) return <AccessError retry={() => refetch()} />;
  if (isPending || !data?.user) return <LoadingAccount />;
  return <ProtectedPreview key={data.session.id + ":" + role} role={role} user={data.user} section={section} refetch={refetch} />;
}

function AccessError({ retry }) {
  return (
    <div className="page-container space-y-4 py-14">
      <p role="alert">We couldn’t check your access.</p>
      <Button onClick={retry}>Try again</Button>
    </div>
  );
}

function ProtectedPreview({ user, role, section, refetch }) {
  const router = useRouter();
  const [access, setAccess] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function check() {
      const path = role ? "/api/access/dashboard/" + role : "/api/access/profile";
      try {
        const response = await authenticatedFetch(path, { signal });
        if (signal.aborted) return;
        if (response.status === 401) return router.replace("/login");
        if (response.status === 403) return setAccess("denied");
        if (!response.ok) throw new Error();
        const account = await response.json();
        if (!signal.aborted) setAccess(account.userId === user.id ? account : "denied");
      } catch {
        if (!signal.aborted) setAccess("error");
      }
    }

    check();
    return () => controller.abort();
  }, [user.id, role, router, attempt]);

  if (!access) return <LoadingAccount />;
  if (access === "error") return <AccessError retry={() => {
    setAccess(null);
    setAttempt(attempt + 1);
  }} />;
  if (access === "denied") {
    return (
      <div className="page-container space-y-4 py-14">
        <p role="alert">Your account cannot access this page.</p>
        <Link className="font-medium text-primary underline" href="/">Back to Home</Link>
      </div>
    );
  }

  if (role === "admin" && access.role === "admin") return <AdminDashboard key={section} page={section} actor={user.id} />;
  if (access.role === "patient") {
    const page = role ? section || "overview" : "profile";
    return <PatientDashboard key={page} page={page} user={user} refetch={refetch} />;
  }

  if (access.role === "operator") {
    const page = role ? section || "overview" : "profile";
    return <OperatorDashboard key={page} page={page} />;
  }
  return (
    <RoutePlaceholder title={role ? role[0].toUpperCase() + role.slice(1) + " dashboard" : "Profile settings"}>
      {role ? "Dashboard tools are still in development."
        : "You’re signed in as " + user.name + ". Profile editing is coming soon."}
    </RoutePlaceholder>
  );
}
