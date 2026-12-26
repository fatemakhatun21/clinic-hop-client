import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { toast } from "sonner";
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

function TicketInbox() {
  const [page, setPage] = useState(1);
  const resource = useResource("support?page=" + page);
  if (!resource.data) return <LoadState {...resource} />;
  const { items, hasMore } = resource.data;
  return <div className="mt-4 grid min-w-0 gap-3 text-sm">
    {!items.length && <p>No support tickets yet.</p>}
    {items.map(item => <details key={item._id} className="min-w-0 rounded-xl border border-border p-3 wrap-anywhere">
      <summary className="cursor-pointer font-medium">{item.subject} · {new Date(item.createdAt).toLocaleDateString()}</summary>
      <p className="mt-3">{item.name} · {item.email}</p>
      <p className="mt-2 whitespace-pre-wrap">{item.message}</p>
      <p className="mt-3 text-xs text-muted-foreground">Reference {item._id}</p>
    </details>)}
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</Button>
      <Button variant="outline" disabled={!hasMore} onClick={() => setPage(page + 1)}>Next</Button>
      <Button variant="outline" onClick={resource.reload}>Refresh</Button>
    </div>
  </div>;
}

export function AdminDashboard({ page = "overview", actor }) {
  const [inbox, setInbox] = useState(false);
  const [, title, , statuses] = sections.find(([id]) => id === page);
  const [query, setQuery] = useState({ page: 1, status: page === "doctors" ? "pending" : "" });
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(null);
  const [failure, setFailure] = useState("");
  const submitting = useRef(false);
  const trigger = useRef(null);
  const [busy, setBusy] = useState(false);
  const resource = useResource("admin/" + page + "?" + new URLSearchParams(query),
    ["overview", "appointments", "transactions"].includes(page));
  const { data, reload } = resource;
  const pages = Math.max(1, Math.ceil(data?.total / 20));

  function save(path, values, message) {
    trigger.current = document.activeElement;
    setFailure("");
    setPending({ path, values, message });
  }

  async function applyChange() {
    if (submitting.current || !pending) return;
    submitting.current = true;
    const { path, values } = pending;
    const decision = path.startsWith("doctors/") && ["approved", "rejected"].includes(values.action);
    const success = decision ? "Doctor application " + values.action + "." : "Changes saved.";
    setFailure("");
    setBusy(true);
    setNotice("");
    try {
      await request("admin/" + path, path === "departments" ? "POST" : "PATCH", values, decision ? AbortSignal.timeout(25000) : undefined);
      setPending(null);
      setNotice(success);
      toast.success(success);
      reload();
    } catch (error) {
      if (decision && (!error.status || error.status >= 500 || error.status === 409)) {
        // A lost PATCH response can mean the transaction committed. Never replay the write.
        let record;
        try {
          const id = path.split("/")[1];
          const result = await request("admin/doctors?q=" + id, "GET", undefined, AbortSignal.timeout(10000));
          record = result.rows.find(row => row._id === id);
        } catch {
          // The list reload below offers a separate read-only retry.
        }
        setPending(null);
        const same = record && record.submittedAt === values.version;
        if (same && record.reviewStatus === values.action) {
          setNotice(success);
          toast.success(success);
        } else {
          const message = !record ? "Could not confirm the decision. Refresh before trying again."
            : !same || record.reviewStatus !== "pending" ? "This application changed. Review its latest status."
            : "The application is still pending. Refresh and check the submission before retrying.";
          setNotice(message);
          toast.error(message);
        }
        reload();
      } else {
        const message = error.status ? error.message : "Connection lost. Refresh to check whether the change was saved.";
        setFailure(message);
        toast.error(message);
      }
    } finally {
      submitting.current = false;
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
    {!data ? <LoadState {...resource} /> : page === "overview" ? <>
      <Overview data={data} />
      <Card className="mt-5 min-w-0">
        <Button variant="outline" aria-expanded={inbox} onClick={() => setInbox(!inbox)}>
          {inbox ? "Hide support tickets" : "View support tickets"}
        </Button>
        {inbox && <TicketInbox />}
      </Card>
    </> :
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
