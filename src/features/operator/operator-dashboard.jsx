"use client";

import { reviewLabel } from "@/lib/review-status";
import Link from "next/link";
import { CalendarDays, ClipboardList, LayoutGrid, Stethoscope, Star, Wallet } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { ActionLink, Breakdown, Metric, PageHeading, Status } from "@/components/dashboard/dashboard-ui";
import { LoadState } from "./load-state";
import { Card } from "@/components/ui/card";
import { useResource } from "./api";
import { ProfessionalProfile } from "./professional-profile";
import { Schedule } from "./schedule";
import { Queue } from "./queue";

const home = "/dashboard/operator";
const navigation = [
  { id: "overview", label: "Overview", href: home, icon: LayoutGrid },
  { id: "queue", label: "Patient queue", href: home + "/queue", icon: ClipboardList },
  { id: "schedule", label: "Schedule", href: home + "/schedule", icon: CalendarDays },
  { id: "profile", label: "Professional profile", href: home + "/profile", icon: Stethoscope },
];

export function OperatorDashboard({ page }) {
  const { data, error, reload } = useResource("operator/profile");
  return (
    <DashboardLayout title="Doctor dashboard" navigation={navigation} current={page}>
      <PageHeading title={navigation.find(item => item.id === page).label}
        description={{ overview: "Consultations, revenue and patient feedback", schedule: "Manage consultation times, fees and availability",
          queue: "Manage attendance, consultations and clinical documents", profile: "Clinic details and professional verification" }[page]}>
        {data && <Status value={data.reviewStatus}>Application · {reviewLabel(data.reviewStatus)}</Status>}
      </PageHeading>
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
      <div className="flex flex-wrap items-center gap-4">
        <ActionLink href={home + "/queue"}>Open patient queue</ActionLink>
        <Link className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline" href={home + "/schedule"}>
          <CalendarDays aria-hidden className="size-4" />Manage availability
        </Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Metric icon={ClipboardList} label="Open appointments">
          <Link href={home + "/queue"} className="text-primary hover:underline">{data.open}</Link>
        </Metric>
        <Metric icon={CalendarDays} label="Total appointments" hint="Includes cancellations">{data.totalAppointments}</Metric>
        <Metric icon={Wallet} label="Verified revenue">
          {data.revenue.map(({ currency, amountMinor }) => {
            const format = new Intl.NumberFormat(undefined, { style: "currency", currency, currencyDisplay: "code" });
            return <p key={currency} className="text-lg">{format.format(amountMinor / 10 ** format.resolvedOptions().maximumFractionDigits)}</p>;
          })}
          {!data.revenue.length && <span className="text-base">No verified payments</span>}
        </Metric>
        <Metric icon={Star} label="Patient rating" hint={data.rating.count ? data.rating.count + " reviews" : undefined}>
          {data.rating.count ? data.rating.average.toFixed(1) + " / 5" : <span className="text-base">No ratings yet</span>}
        </Metric>
      </div>
      <Breakdown title="Monthly appointments" caption="Excludes cancelled appointments. Months use Dhaka time."
        items={data.monthly.map(({ month, count }) => ({ label: month, count }))} empty="No appointments yet." />
    </>
  );
}
