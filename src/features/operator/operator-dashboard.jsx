"use client";

import { reviewLabel } from "@/lib/review-status";
import Link from "next/link";
import { CalendarDays, ClipboardList, LayoutGrid, Stethoscope } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Badge } from "@/components/ui/badge";
import { LoadState } from "./load-state";
import { Card } from "@/components/ui/card";
import { useResource } from "./api";
import { ProfessionalProfile } from "./professional-profile";
import { Schedule } from "./schedule";
import { Queue } from "./queue";

const home = "/dashboard/operator";
const navigation = [
  { id: "overview", label: "Overview", href: home, icon: LayoutGrid },
  { id: "profile", label: "Professional profile", href: home + "/profile", icon: Stethoscope },
  { id: "schedule", label: "Schedule", href: home + "/schedule", icon: CalendarDays },
  { id: "queue", label: "Patient queue", href: home + "/queue", icon: ClipboardList },
];

export function OperatorDashboard({ page }) {
  const { data, error, reload } = useResource("operator/profile");
  return (
    <DashboardLayout title="Operator dashboard" navigation={navigation} current={page}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {page === "overview" ? "Operator dashboard" : navigation.find(item => item.id === page).label}
        </h1>
        {data && <Badge>Application · {reviewLabel(data.reviewStatus)}</Badge>}
      </div>
      {!data ? <LoadState error={error} reload={reload} /> :
        page === "profile" ? <ProfessionalProfile profile={data} reload={reload} /> :
        !data.verified ? (
          <Card className="space-y-3">
            <h2 className="font-semibold">{data.reviewStatus === "approved" ? "Operator access disabled" : "Verification required"}</h2>
            <p className="text-muted-foreground">Application status — {reviewLabel(data.reviewStatus)}. Only active, verified specialists can manage consultations.</p>
            <Link className="inline-block font-semibold text-primary underline" href={home + "/profile"}>Review professional profile</Link>
          </Card>
        ) : page === "schedule" ? <Schedule /> : page === "queue" ? <Queue /> : <Overview />}
    </DashboardLayout>
  );
}

function Overview() {
  const { data, error, reload } = useResource("analytics/operator", true);
  if (!data) return <LoadState error={error} reload={reload} />;
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Card><p className="text-sm text-muted-foreground">Total Appointments</p>
          <p className="mt-2 text-2xl font-semibold tabular-nums">{data.totalAppointments}</p>
          <p className="text-xs text-muted-foreground">All time, including cancellations</p>
        </Card>
        <Card><p className="text-sm text-muted-foreground">Open appointments</p>
          <Link href={home + "/queue"} className="mt-2 block text-2xl font-semibold text-primary underline">{data.open}</Link>
        </Card>
        <Card><p className="text-sm text-muted-foreground">Verified revenue</p>
          {data.revenue.map(({ currency, amountMinor }) => {
            const format = new Intl.NumberFormat(undefined, { style: "currency", currency, currencyDisplay: "code" });
            return <p key={currency} className="mt-2 break-words text-xl font-semibold">{format.format(amountMinor / 10 ** format.resolvedOptions().maximumFractionDigits)}</p>;
          })}
          {!data.revenue.length && <p className="mt-2 font-medium">No verified payments</p>}
        </Card>
        <Card><p className="text-sm text-muted-foreground">Patient rating</p>
          <p className="mt-2 font-semibold">{data.rating.count ? data.rating.average.toFixed(1) + " / 5 (" + data.rating.count + ")" : "No ratings yet"}</p>
        </Card>
      </div>
      <Card>
        <h2 className="mb-3 text-lg font-semibold">Monthly appointments</h2>
        {!data.monthly.length && <p className="text-muted-foreground">No appointments yet.</p>}
        {data.monthly.map(({ month, count }) => (
          <div className="flex justify-between border-t border-border py-3" key={month}><span>{month}</span><strong>{count}</strong></div>
        ))}
        <p className="mt-3 text-xs text-muted-foreground">Excludes cancelled appointments. Months use Dhaka time.</p>
      </Card>
    </>
  );
}
