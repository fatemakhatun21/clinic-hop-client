"use client";

import { useState } from "react";
import { MessageSquareText, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { request, useResource } from "@/features/operator/api";
import { LoadState } from "@/features/operator/load-state";

const labels = { open: "Open", in_progress: "In Progress", resolved: "Resolved", closed: "Closed" };
const colors = {
  open: "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-200",
  in_progress: "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200",
  resolved: "bg-secondary text-primary", closed: "bg-muted text-muted-foreground",
};
const date = value => new Date(value).toLocaleString("en-GB", {
  timeZone: "Asia/Dhaka", dateStyle: "medium", timeStyle: "short",
}) + " Dhaka";

function ManageTicket({ item, refresh }) {
  const [status, setStatus] = useState(item.status);
  const [reply, setReply] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const closed = item.status === "closed";
  async function update(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await request("support/" + item._id, "PATCH", { version: item.version, status, reply: reply.trim() });
      toast.success("Ticket updated.");
      refresh();
    } catch (err) {
      setError(err.status === 409 ? "This ticket changed. Copy your draft and refresh before trying again."
        : "Could not confirm the update. Refresh the history before retrying.");
      setBusy(false);
    }
  }
  return <form onSubmit={update} className="mt-4 grid gap-3 border-t border-border pt-4">
    {!item.linked && <p className="text-muted-foreground">Guest or older ticket. Notes stay in the staff inbox. No email is sent.</p>}
    {!closed && <>
      <label className="grid gap-2 font-medium">{item.linked ? "Reply to requester" : "Staff note"}
        <textarea className="rounded-lg border border-input bg-background p-3 font-normal" rows={3} disabled={busy}
          maxLength={2000} value={reply} onChange={event => setReply(event.target.value)} />
      </label>
      <p className="text-xs text-muted-foreground">Keep personal, medical and billing details out of responses.</p>
    </>}
    <div className="flex flex-wrap items-end gap-3">
      <label className="grid gap-1">Status
        <select className="h-11 rounded-md border border-input bg-background px-3" disabled={busy} value={status}
          onChange={event => setStatus(event.target.value)}>
          {Object.entries(labels).filter(([key]) => !closed || ["closed", "open"].includes(key))
            .map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </select>
      </label>
      <Button type="submit" disabled={busy || (!reply.trim() && status === item.status)}>
        {busy ? "Saving…" : closed ? "Reopen ticket" : reply.trim() && item.linked ? "Post reply" : "Save update"}
      </Button>
    </div>
    {error && <p role="alert" className="text-destructive">{error}</p>}
  </form>;
}

export function TicketInbox({ admin = false, dashboard = admin }) {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("");
  const resource = useResource((admin ? "support" : "support/mine") + "?page=" + page + (filter ? "&status=" + filter : ""));
  const { data, reload } = resource;
  if (!data) return <LoadState {...resource} compact={!dashboard} />;
  return <div className="mt-4 grid min-w-0 gap-4 text-sm">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <select aria-label="Filter by ticket status" className="h-11 rounded-md border border-input bg-background px-3" value={filter}
        onChange={event => { setPage(1); setFilter(event.target.value); }}>
        <option value="">All statuses</option>
        {Object.entries(labels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select>
      <Button variant="outline" onClick={reload}><RefreshCw aria-hidden />Refresh</Button>
    </div>
    {data.sessionOnly && <p className="rounded-lg bg-secondary p-3">For privacy, only tickets submitted during this sign-in are visible here.</p>}
    {!data.items.length && <p className="text-muted-foreground">No tickets to show.</p>}
    {data.items.map(item => <details key={item._id} className="min-w-0 rounded-xl border border-border p-4 wrap-anywhere">
      <summary className="cursor-pointer font-semibold">
        <span className={"mr-2 inline-block rounded-full px-2.5 py-1 text-xs " + colors[item.status]}>{labels[item.status]}</span>
        {item.subject}
        <span className="mt-2 block text-xs font-normal text-muted-foreground">{date(item.createdAt)} · {item._id}</span>
      </summary>
      <p className="my-4 whitespace-pre-wrap leading-relaxed">{item.message}</p>
      <ol className="grid gap-2">
        {item.events.map((entry, index) => <li key={index} className="rounded-lg bg-muted p-3">
          <p className="flex flex-wrap items-center gap-2 text-xs font-medium">
            <MessageSquareText aria-hidden size={15} />{entry.reply ? item.linked ? "Support reply" : "Staff note" : "Status update"} · {labels[entry.status]}
            <time className="text-muted-foreground" dateTime={entry.at}>{date(entry.at)}</time>
          </p>
          {entry.reply && <p className="mt-2 whitespace-pre-wrap leading-relaxed">{entry.reply}</p>}
        </li>)}
      </ol>
      {admin && <ManageTicket item={item} refresh={reload} />}
    </details>)}
    {(page > 1 || data.hasMore) && <div className="flex flex-wrap items-center justify-between gap-2">
      <Button variant="outline" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</Button>
      <span>Page {page}</span>
      <Button variant="outline" disabled={!data.hasMore} onClick={() => setPage(page + 1)}>Next</Button>
    </div>}
  </div>;
}
