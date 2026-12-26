"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarDays, CircleCheck, ClipboardList, LayoutGrid, ReceiptText, UserRound } from "lucide-react";
import { MedicalHistory } from "./medical-history";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useResource } from "../operator/api";
import { Appointment, Empty } from "./records";
import { Payment } from "../payments/transaction";
import { ProfileSettings } from "./profile-settings";

const home = "/dashboard/patient";
const navigation = [
  { id: "overview", label: "Overview", href: home, icon: LayoutGrid },
  { id: "appointments", label: "My appointments", href: home + "/appointments", icon: CalendarDays },
  { id: "history", label: "Medical history", href: home + "/history", icon: ClipboardList },
  { id: "payments", label: "Payment history", href: home + "/payments", icon: ReceiptText },
  { id: "profile", label: "Profile settings", href: "/profile", icon: UserRound },
];

export function PatientDashboard({ page, user, refetch }) {
  const [view, setView] = useState("all");
  const [number, setNumber] = useState(1);
  const [version, setVersion] = useState(0);
  const title = navigation.find(item => item.id === page).label;
  const path = "patient/" + page + "?page=" + number + "&view=" + view;
  return (
    <DashboardLayout title="Patient dashboard" navigation={navigation} current={page}>
      <header>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{page === "overview" ? "Patient dashboard" : title}</h1>
        {page === "overview" && <p className="mt-2 break-words text-muted-foreground">Welcome, {user.name}.</p>}
      </header>
      {page === "appointments" && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Appointment filter">
          {["all", "upcoming", "completed", "cancelled"].map(value => (
            <Button key={value} variant={view === value ? "default" : "outline"} aria-pressed={view === value}
              onClick={() => { setView(value); setNumber(1); }}>{value[0].toUpperCase() + value.slice(1)}</Button>
          ))}
        </div>
      )}
      <PatientData key={path + ":" + version} path={path} page={page} view={view} number={number}
        setNumber={setNumber} refetch={refetch} refresh={() => setVersion(v => v + 1)} />
    </DashboardLayout>
  );
}

function PatientData({ path, page, view, number, setNumber, refresh, refetch }) {
  const { data, error, status } = useResource(path, page !== "profile");
  const router = useRouter();
  useEffect(() => {
    if (status === 401) router.replace("/login");
  }, [status, router]);

  if (!data && !error) return <Card role="status" className="motion-safe:animate-pulse">Loading your information…</Card>;
  if (status === 403) return <Card role="alert">This account cannot access these records. Use an individual patient account.</Card>;
  if (error) return (
    <Card><p role="alert">We couldn’t load this page.</p><Button className="mt-4" onClick={refresh}>Try again</Button></Card>
  );
  if (page === "profile") return <ProfileSettings profile={data} refetch={refetch} />;
  if (page === "overview") return <Overview data={data} refresh={refresh} />;

  return (
    <>
      {page === "history" ? <MedicalHistory items={data.items} /> : <Card className="divide-y divide-border py-0 sm:py-0">
        {data.items.map(item => page === "appointments"
          ? <Appointment key={item._id} item={item} refresh={refresh} />
          : <Payment key={item._id} item={item} />)}
        {!data.items.length && <Empty payments={page === "payments"} view={view} />}
      </Card>}
      {(number > 1 || data.hasMore) && (
        <div className="flex items-center justify-between text-sm">
          <Button variant="outline" disabled={number === 1} onClick={() => setNumber(number - 1)}>Previous</Button>
          Page {number}
          <Button variant="outline" disabled={!data.hasMore} onClick={() => setNumber(number + 1)}>Next</Button>
        </div>
      )}
    </>
  );
}

function Overview({ data, refresh }) {
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-3">
        {[[CalendarDays, "Upcoming", data.scheduled], [CircleCheck, "Completed", data.completed], [ReceiptText, "Paid transactions", data.paid]].map(([Icon, label, count]) => (
          <Card key={label} className="flex items-center gap-3 p-4 sm:flex-col sm:items-start sm:p-5 lg:flex-row lg:items-center">
            <span className="rounded-xl bg-accent p-3 text-primary"><Icon className="size-5" aria-hidden /></span>
            <div><p className="text-2xl font-semibold tabular-nums">{count}</p><p className="text-sm text-muted-foreground">{label}</p></div>
          </Card>
        ))}
      </div>
      <Summary title="Next appointment" href={home + "/appointments"}>
        {data.next ? <Appointment item={data.next} refresh={refresh} /> : <Empty view="upcoming" />}
      </Summary>
      <Summary title="Latest transaction" href={home + "/payments"}>
        {data.recent ? <Payment item={data.recent} /> : <Empty payments />}
      </Summary>
    </>
  );
}

function Summary({ title, href, children }) {
  return (
    <Card className="pb-0 sm:pb-0">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        <Link href={href} className="text-sm font-semibold text-primary hover:underline" aria-label={"View all " + href.split("/").pop()}>View all</Link>
      </div>
      {children}
    </Card>
  );
}
