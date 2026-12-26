import { modeLabel } from "@/lib/consultation-slot.mjs";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { DocumentDownload } from "@/components/dashboard/document-download";
import { Prescriptions } from "@/components/dashboard/clinical-record";
import { ClinicalAction } from "./clinical-actions";
import { EmptyState, Status } from "@/components/dashboard/dashboard-ui";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { request, useResource } from "./api";
import { LoadState } from "./load-state";

const root = "operator/appointments";
const time = value => new Date(value).toLocaleString(undefined, {
  timeZone: "Asia/Dhaka", dateStyle: "medium", timeStyle: "short",
});

export function Queue() {
  const [view, setView] = useState("open");
  const [page, setPage] = useState(1);
  const { data, error, reload } = useResource(root + "?view=" + view + "&page=" + page, true);
  return (
    <>
      <div className="filters" role="group" aria-label="Visit list">
        {["open", "history"].map(value => (
          <Button key={value} variant={view === value ? "default" : "outline"} aria-pressed={view === value}
            onClick={() => { setView(value); setPage(1); }}>{value === "open" ? "Open visits" : "History"}</Button>
        ))}
      </div>
      {!data ? <LoadState error={error} reload={reload} /> : <>
        {!data.items.length && <Card><EmptyState>No appointments in this view.</EmptyState></Card>}
        {data.items.map(item => <Visit key={item._id} visit={item} reload={reload} serverTime={data.serverTime} earlyStartMs={data.earlyStartMs} />)}
        {(data.more || page > 1) && <div className="flex flex-wrap justify-between gap-2">
          <Button variant="outline" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</Button>
          <span className="self-center text-sm text-muted-foreground max-sm:order-first max-sm:w-full max-sm:text-center">Page {page}</span>
          <Button variant="outline" disabled={!data.more} onClick={() => setPage(page + 1)}>Next</Button>
        </div>}
      </>}
    </>
  );
}

function Visit({ visit, reload, serverTime, earlyStartMs }) {
  const opensAt = Date.parse(visit.startsAt) - earlyStartMs;
  const [unlocked, setUnlocked] = useState(null);
  const remaining = opensAt - Date.parse(serverTime);
  useEffect(() => {
    if (!(remaining > 0) || remaining > 2147483647) return;
    const timer = setTimeout(() => setUnlocked(opensAt), remaining);
    return () => clearTimeout(timer);
  }, [remaining, opensAt]);
  const tooEarly = !(remaining <= 0 || unlocked === opensAt);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const path = root + "/" + visit._id;
  async function act(action) {
    setBusy(true);
    try {
      await request(path, "PATCH", { action });
      toast.success("Appointment updated.");
      reload();
    } catch (error) {
      toast.error(error.message);
      setBusy(false);
    }
  }
  const blocked = visit.paymentStatus === undefined ? visit.paymentRequired === true || visit.feeMinor > 0 :
    visit.paymentStatus !== "paid" || visit.status === "pending";
  return (
    <Card className="space-y-3 p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="min-w-0 break-words text-lg font-semibold">{visit.patientName || "Patient account unavailable"}</h2>
        <Status value={visit.status} />
      </div>
      <p className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground">
        <strong className="font-semibold text-foreground">{time(visit.startsAt)} (Dhaka)</strong>
        {[visit.clinic, modeLabel(visit.mode), visit.attendance || "Attendance unmarked"].filter(Boolean).join(" · ")}
      </p>
      <div className="flex flex-wrap gap-2">
        {visit.status !== "cancelled" && <Button aria-expanded={open} variant="outline" onClick={() => setOpen(!open)}>{open ? "Close visit" : "View visit"}</Button>}
        {!blocked && ["pending", "confirmed"].includes(visit.status) && <>
          <Button variant="secondary" disabled={busy || visit.attendance === "present"} onClick={() => act("present")}>Mark present</Button>
          <Button variant="secondary" disabled={busy || visit.attendance === "absent"} onClick={() => act("absent")}>Mark absent</Button>
          <Button disabled={busy || visit.attendance !== "present" || tooEarly}
            onClick={() => act("start")}>Start consultation</Button>
          {tooEarly && Number.isFinite(opensAt) && <p className="w-full text-sm text-muted-foreground">Start available from {time(opensAt)} (Dhaka), 15 minutes before the visit.</p>}
        </>}
        {!blocked && visit.status === "in_progress" && <Button disabled={busy} onClick={() => act("complete")}>Complete visit</Button>}
      </div>
      {blocked && ["pending", "confirmed", "in_progress"].includes(visit.status) && <p className="rounded-lg bg-amber-100 p-3 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-200">Unpaid · Awaiting payment confirmation.{visit.holdExpiresAt && " Held until " + time(visit.holdExpiresAt) + " (Dhaka)"}</p>}
      {open && <Details visit={visit} blocked={blocked} path={path} />}
    </Card>
  );
}

function Details({ visit, path, blocked }) {
  const { data, error, reload } = useResource(path);
  if (!data) return <LoadState error={error} reload={reload} />;
  return (
    <div className="space-y-4 break-words border-t border-border pt-4 text-sm">
      <div className="grid gap-4 rounded-lg bg-background p-4 sm:grid-cols-2">
        <div className="space-y-2">
          <h3 className="font-semibold">History shared for this visit</h3>
          <p className="whitespace-pre-wrap">{data.sharedHistory || "No history shared."}</p>
        </div>
        <div className="space-y-2">
          <h3 className="font-semibold">Symptom log</h3>
          {!data.symptomLogs?.length && <p>No symptoms shared.</p>}
          {data.symptomLogs?.map((entry, index) => <p key={index}>{entry.recordedAt && time(entry.recordedAt) + " · "}{entry.text}</p>)}
        </div>
      </div>
      {(!blocked || visit.status === "completed") && ["prescription", "notes"].map(type => (
        <ClinicalDocument key={type} visit={visit} type={type} saved={data.documents?.[type]}
          data={data} path={path} blocked={blocked} />
      ))}
      {visit.status === "completed" && (!blocked || data.followUp) &&
        <ClinicalAction path={path} followUp={data.followUp} />}
    </div>
  );
}

function ClinicalDocument({ visit, type, saved, data, path, blocked }) {
  const [versions, setVersions] = useState(data.prescriptions ?? []);
  const [revision, setRevision] = useState(data.documentRevisions?.[type] ?? 0);
  const [issued, setIssued] = useState(!!saved?.issuedAt);
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState(saved?.text || "");
  const [confirm, setConfirm] = useState(null);
  const [hasDraft, setHasDraft] = useState(!!saved?.text && !saved.issuedAt);
  const title = type === "notes" ? "Consultation notes" : "Prescription";
  if (type === "prescription" && versions.length) return <>
    <Prescriptions items={versions} id={visit._id} role="operator" />
    {!blocked && <ClinicalAction path={path} current={versions.at(-1)} onIssued={setVersions} />}
  </>;
  if (!issued && visit.status !== "in_progress") return null;
  async function reuse() {
    setBusy(true);
    try {
      const previous = await request(path + "/previous-prescription");
      setText(previous.text);
      toast.success("Copied v" + previous.version + ". Review and save this new draft.");
    } catch (error) {
      toast.error(error.status === 404 ? "No eligible previous prescription." : error.message);
    } finally {
      setBusy(false);
    }
  }
  async function save(issue) {
    setBusy(true);
    try {
      const endpoint = path + "/documents/" + type;
      if (confirm === "discard") {
        await request(endpoint, "DELETE", { revision });
        setRevision(revision + 1);
        setText("");
        setHasDraft(false);
        setConfirm(null);
        toast.success("Draft discarded.");
        return;
      }
      await request(endpoint, "PUT", { text, issue, revision });
      setRevision(revision + 1);
      if (issue && type === "prescription") setVersions((await request(path)).prescriptions);
      setHasDraft(!issue);
      setIssued(issue);
      setConfirm(null);
      toast.success(issue ? "Document issued." : "Draft saved.");
    } catch (error) {
      toast.error(error.status === 409 ? "Document changed or locked. Reopen the visit before retrying." : error.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="space-y-3 border-t border-border pt-4">
      <div className="flex flex-wrap items-center gap-2"><h3 className="text-base font-semibold">{title}</h3>
        {issued ? <Status value="issued" /> : hasDraft && <Status value="pending">Saved draft</Status>}
      </div>
      {issued ? <>
        <p className="whitespace-pre-wrap">{text}</p>
        <DocumentDownload role="operator" id={visit._id} type={type} />
      </> : <>
        {type === "prescription" && data.followUpOf && !hasDraft && !text && (
          <Button variant="outline" disabled={busy} onClick={reuse}>Use previous prescription</Button>
        )}
        <textarea className="w-full rounded-md border border-input bg-background p-3" rows={5} aria-label={title}
          maxLength={5000} disabled={!!confirm || busy} value={text} onChange={event => setText(event.target.value)} />
        {confirm && <p role="status" className="rounded-lg bg-secondary p-3">{confirm === "discard" ? "Discard the saved draft and any unsaved edits?" :
          "Issuing shares this document with the patient permanently. It cannot be edited afterward."}</p>}
        <div className="flex flex-wrap gap-2">
          {confirm ? <>
            <Button variant="outline" disabled={busy} onClick={() => setConfirm(null)}>Go back</Button>
            <Button disabled={busy} onClick={() => save(true)}>{confirm === "discard" ? "Confirm discard" : "Confirm issue"}</Button>
          </> : <>
            <Button variant="outline" disabled={busy || !text.trim()} onClick={() => save(false)}>Save draft</Button>
            {hasDraft && <Button variant="outline" disabled={busy} onClick={() => setConfirm("discard")}>Discard draft</Button>}
            <Button disabled={busy || !text.trim()} onClick={() => setConfirm("issue")}>Issue {type}</Button>
          </>}
        </div>
      </>}
    </section>
  );
}
