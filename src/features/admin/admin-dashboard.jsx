import { TicketInbox } from "../contact/ticket-inbox";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { toast } from "sonner";
import { useRef, useState } from "react";
import { DashboardSupport } from "@/components/dashboard/support";
import { EmptyState, PageHeading } from "@/components/dashboard/dashboard-ui";
import { RefreshCw, Headphones, Search, Activity, Users, Stethoscope, Building2, CalendarDays, Receipt } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { request, useResource } from "../operator/api";
import { LoadState } from "../operator/load-state";
import { Doctor, User, Department, field } from "./management";
import { Overview, ReportTable } from "./reports";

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

navigation.push({ id: "support", label: "Support tickets", icon: Headphones, href: "/dashboard/admin/support" });

export function AdminDashboard({ page = "overview", actor }) {
  return <DashboardLayout title="Administration" navigation={navigation} current={page}>
    {page === "support" ? <DashboardSupport admin /> : <AdminSection page={page} actor={actor} />}
  </DashboardLayout>;
}

const descriptions = {
  overview: "Platform activity and verified payments",
  users: "Manage roles, account access and suspension",
  doctors: "Review qualifications, credentials and verification status",
  departments: "Manage specialties and directory availability",
  appointments: "Check visit status and booking details",
  transactions: "Review payments, verification and reported amounts",
};

function AdminSection({ page, actor }) {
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

  return <>
    <ConfirmationDialog title="Confirm changes" message={pending?.message} returnFocus={trigger}
      busy={busy} error={failure} onConfirm={applyChange} onCancel={() => setPending(null)} />
    <PageHeading title={title} description={descriptions[page]}>
      <Button variant="outline" onClick={() => { setNotice(""); reload(); }}><RefreshCw aria-hidden />Refresh</Button>
    </PageHeading>
    {statuses && <form role="search" className="flex flex-wrap items-end gap-3 rounded-xl border border-border bg-card p-4" onSubmit={event => {
      event.preventDefault();
      setNotice("");
      setQuery({ ...Object.fromEntries(new FormData(event.currentTarget)), page: 1 });
    }}>
      <label className="grid flex-[2_1_13rem] gap-1.5 text-xs font-semibold">Search
        <input name="q" type="search" aria-label="Search records" maxLength={80} placeholder={page === "transactions" ? "Transaction or booking ID" : "Search records"} className={field + " w-full font-normal"} />
      </label>
      {page === "users" && <label className="grid flex-[1_1_8rem] gap-1.5 text-xs font-semibold">Role<select className={field} name="role" aria-label="Role">
        <option value="">All roles</option><option>patient</option><option>operator</option><option>admin</option>
      </select></label>}
      <label className="grid flex-[1_1_9rem] gap-1.5 text-xs font-semibold">Status<select name="status" className={field} aria-label="Status" defaultValue={query.status}>
        <option value="">All statuses</option>
        {statuses.map(s => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
      </select></label>
      <Button type="submit"><Search aria-hidden />Apply</Button>
    </form>}
    {notice && <p role="status">{notice}</p>}
    {!data ? <LoadState {...resource} /> : page === "overview" ? <>
      <Overview data={data} />
      <Card className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">Support inbox</h2>
          <Button variant="outline" aria-expanded={inbox} onClick={() => setInbox(!inbox)}>
            {inbox ? "Hide support tickets" : "View support tickets"}
          </Button>
        </div>
        {inbox && <TicketInbox admin />}
      </Card>
    </> :
      <fieldset disabled={busy} className="min-w-0 space-y-3 wrap-anywhere">
        {page === "departments" && <Department save={save} />}
        {!data.rows.length && <Card><EmptyState>No matching records. Try another search or filter.</EmptyState></Card>}
        {data.rows.length > 0 && (page === "appointments" || page === "transactions"
          ? <ReportTable rows={data.rows} transactions={page === "transactions"} />
          : data.rows.map(row => <Card key={row._id} className="space-y-3 p-4 text-sm sm:p-5">
            {page === "users" ? <User user={row} save={save} actor={actor} /> :
              page === "doctors" ? <Doctor row={row} save={save} /> :
              <Department row={row} save={save} />}
          </Card>))}
        {statuses && <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <Button variant="outline" disabled={query.page === 1} onClick={() => setQuery({ ...query, page: query.page - 1 })}>Previous</Button>
          <span className="text-muted-foreground max-sm:order-first max-sm:w-full max-sm:text-center">{data.total} results · Page {query.page} of {pages}</span>
          <Button variant="outline" disabled={query.page >= pages} onClick={() => setQuery({ ...query, page: query.page + 1 })}>Next</Button>
        </div>}
      </fieldset>}
  </>;
}
