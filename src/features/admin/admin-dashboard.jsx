import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { useRef, useState } from "react";
import { Activity, Users, Stethoscope, Building2, CalendarDays, Receipt } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { request, useResource } from "../operator/api";
import { LoadState } from "../operator/load-state";
import { Doctor, User, Department, field } from "./management";
import { Overview, Record } from "./reports";

const sections = [
  ["overview", "Overview", Activity],
  ["doctors", "Doctor review", Stethoscope, ["pending", "approved", "rejected"]],
  ["users", "Users", Users, ["active", "suspended"]],
  ["departments", "Departments", Building2],
  ["appointments", "Appointments", CalendarDays, ["pending", "confirmed", "in_progress", "completed", "cancelled"]],
  ["transactions", "Transactions", Receipt, ["pending", "paid", "failed", "cancelled", "refunded"]],
];
const navigation = sections.map(([id, label, icon]) => ({
  id, label, icon, href: "/dashboard/admin" + (id === "overview" ? "" : "/" + id),
}));

export function AdminDashboard({ page = "overview", actor }) {
  const [, title, , statuses] = sections.find(([id]) => id === page);
  const [query, setQuery] = useState({ page: 1, status: page === "doctors" ? "pending" : "" });
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(null);
  const [failure, setFailure] = useState("");
  const trigger = useRef(null);
  const [busy, setBusy] = useState(false);
  const resource = useResource("admin/" + page + "?" + new URLSearchParams(query));
  const { data, reload } = resource;
  const pages = Math.max(1, Math.ceil(data?.total / 20));

  function save(path, values, message) {
    trigger.current = document.activeElement;
    setFailure("");
    setPending({ path, values, message });
  }

  async function applyChange() {
    if (busy || !pending) return;
    const { path, values } = pending;
    setFailure("");
    setBusy(true);
    setNotice("");
    try {
      await request("admin/" + path, path === "departments" ? "POST" : "PATCH", values);
      setPending(null);
      setNotice("Changes saved.");
      reload();
    } catch (error) {
      setFailure(error.message);
    } finally {
      setBusy(false);
    }
  }

  return <DashboardLayout title="Administration" navigation={navigation} current={page}>
    <ConfirmationDialog title="Confirm changes" message={pending?.message} returnFocus={trigger}
      busy={busy} error={failure} onConfirm={applyChange} onCancel={() => setPending(null)} />
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <Button variant="outline" onClick={() => { setNotice(""); reload(); }}>Refresh</Button>
    </div>
    {statuses && <form className="flex flex-wrap gap-2" onSubmit={event => {
      event.preventDefault();
      setNotice("");
      setQuery({ ...Object.fromEntries(new FormData(event.currentTarget)), page: 1 });
    }}>
      <input name="q" type="search" aria-label="Search records" maxLength={80} placeholder={page === "transactions" ? "Transaction or booking ID" : "Search records"} className={field + " flex-1"} />
      {page === "users" && <select className={field} name="role" aria-label="Role">
        <option value="">All roles</option><option>patient</option><option>operator</option><option>admin</option>
      </select>}
      <select name="status" className={field} aria-label="Status" defaultValue={query.status}>
        <option value="">All statuses</option>
        {statuses.map(s => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
      </select>
      <Button type="submit">Apply</Button>
    </form>}
    {notice && <p role="status">{notice}</p>}
    {!data ? <LoadState {...resource} /> : page === "overview" ? <Overview data={data} /> :
      <fieldset disabled={busy} className="min-w-0 space-y-3 wrap-anywhere">
        {page === "departments" && <Department save={save} />}
        {!data.rows.length && <Card>No matching records.</Card>}
        {data.rows.map(row => <Card key={row._id} className="space-y-3 text-sm">
          {page === "users" ? <User user={row} save={save} actor={actor} /> :
            page === "doctors" ? <Doctor row={row} save={save} /> :
            page === "departments" ? <Department row={row} save={save} /> : <Record row={row} />}
        </Card>)}
        {statuses && <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <Button variant="outline" disabled={query.page === 1} onClick={() => setQuery({ ...query, page: query.page - 1 })}>Previous</Button>
          {data.total} results · Page {query.page} of {pages}
          <Button variant="outline" disabled={query.page >= pages} onClick={() => setQuery({ ...query, page: query.page + 1 })}>Next</Button>
        </div>}
      </fieldset>}
  </DashboardLayout>;
}
