import { modeLabel, slotStatus } from "@/lib/consultation-slot.mjs";
import { useSlotClock } from "../specialists/use-slot-clock";
import { useState } from "react";
import { stepFee, feeHint, parseFee, validFee } from "@/lib/consultation-fee";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { request, useResource } from "./api";
import { EmptyState, Status } from "@/components/dashboard/dashboard-ui";
import { LoadState } from "./load-state";

function localTime(value) {
  return new Date(new Date(value).getTime() + 6 * 3600000).toISOString();
}

function FeeInput({ initial }) {
  const [value, setValue] = useState(initial == null ? "" : String(initial / 100));
  function adjust(direction) {
    setValue(previous => stepFee(previous, direction));
  }
  return (
    <div className="grid min-w-0 gap-2">
      <label htmlFor="slot-fee">Fee (BDT)</label>
      <div className="flex gap-1">
        <Button type="button" variant="outline" size="icon" aria-label="Decrease fee by 1 BDT" onClick={() => adjust(-1)}>−</Button>
        <Input id="slot-fee" name="fee" inputMode="decimal" required value={value}
          aria-describedby="fee-hint" onChange={event => setValue(event.target.value)}
          onKeyDown={event => {
            if (["ArrowUp", "ArrowDown"].includes(event.key)) {
              event.preventDefault();
              adjust(event.key === "ArrowUp" ? 1 : -1);
            }
          }} />
        <Button type="button" variant="outline" size="icon" aria-label="Increase fee by 1 BDT" onClick={() => adjust(1)}>+</Button>
      </div>
      <span id="fee-hint" className="text-xs text-muted-foreground">{feeHint}</span>
    </div>
  );
}

export function Schedule() {
  const { data, error, reload } = useResource("slots", true);
  const now = useSlotClock(data);
  const [editing, setEditing] = useState(null);
  const [removing, setRemoving] = useState(null);
  const [busy, setBusy] = useState(false);

  async function change(method, id, body) {
    setBusy(true);
    try {
      await request(id ? "slots/" + id : "slots", method, body);
      toast.success(method === "DELETE" ? "Slot removed." : "Slot saved.");
      setEditing(null);
      setRemoving(null);
      reload();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }
  function save(event) {
    event.preventDefault();
    const { date, start, end, fee, mode } = Object.fromEntries(new FormData(event.currentTarget));
    if (end <= start) return toast.error("End time must be after start time.");
    const feeMinor = parseFee(fee);
    if (feeMinor === null) return toast.error(feeHint);
    return change(editing ? "PUT" : "POST", editing?._id, { date, start, end, feeMinor, mode });
  }
  if (!data) return <LoadState error={error} reload={reload} />;
  return (
    <>
      <Card>
        <h2 className="text-lg font-semibold">{editing ? "Edit slot" : "New consultation slot"}</h2>
        <p className="mt-1 text-sm text-muted-foreground">All times use Dhaka time (UTC+6). Slots must start in the future and end the same day.</p>
        <form key={editing?._id || "new"} className="mt-5 space-y-4" onSubmit={save}>
          <fieldset disabled={busy} className="grid min-w-0 gap-4 text-sm font-medium sm:grid-cols-2 lg:grid-cols-3">
            <label className="grid min-w-0 gap-2">Date
              <Input name="date" type="date" min={localTime(now).slice(0, 10)} required
                defaultValue={editing && localTime(editing.startsAt).slice(0, 10)} />
            </label>
            {["start", "end"].map(name => (
              <label key={name} className="grid min-w-0 gap-2">{name === "start" ? "Start time" : "End time"}
                <Input name={name} type="time" required defaultValue={editing && localTime(name === "start" ? editing.startsAt : editing.endsAt).slice(11, 16)} />
              </label>
            ))}
            <FeeInput initial={editing?.feeMinor} />
            <label className="grid min-w-0 gap-2">Mode
              <select name="mode" className="h-11 rounded-md border border-input bg-background px-3" defaultValue={editing?.mode}>
                <option value="in_person">In-person</option><option value="online">Online</option>
              </select>
            </label>
          </fieldset>
          {editing && slotStatus(editing, now) === "expired" && <p role="status">This slot has expired. Cancel the edit to create another slot.</p>}
          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={busy || (editing && slotStatus(editing, now) === "expired")}>{editing ? "Save changes" : "Create slot"}</Button>
            {editing && <Button type="button" variant="outline" onClick={() => setEditing(null)}>Cancel edit</Button>}
          </div>
        </form>
      </Card>
      <Card>
        <h2 className="text-lg font-semibold">Upcoming slots <span className="ml-1 text-sm text-muted-foreground">({data.length})</span></h2>
        {!data.length && <EmptyState>No upcoming slots. Add a consultation time above.</EmptyState>}
        {data.map(slot => (
          <div key={slot._id} className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <div className="min-w-0 space-y-1 break-words text-sm text-muted-foreground">
              <p className="font-semibold text-foreground">{localTime(slot.startsAt).slice(0, 10)} · {localTime(slot.startsAt).slice(11, 16)} – {localTime(slot.endsAt).slice(11, 16)}</p>
              <p>{slot.clinic} · {modeLabel(slot.mode)} · BDT {(slot.feeMinor / 100).toFixed(2)}</p>
              {!validFee(slot.feeMinor) && <p className="text-sm text-destructive">Outside the payment range. Unavailable for new bookings.</p>}
            </div>
            {slotStatus(slot, now) === "available" ? (
              <div className="flex flex-wrap gap-2">
                {removing === slot._id ? <>
                  <Button variant="outline" onClick={() => setRemoving(null)}>Keep</Button>
                  <Button variant="destructive" disabled={busy} onClick={() => change("DELETE", slot._id)}>Confirm removal</Button>
                </> : <>
                  <Button variant="outline" onClick={() => { setEditing(slot); window.scrollTo(0, 0); }}>Edit</Button>
                  <Button variant="destructive" onClick={() => setRemoving(slot._id)}>Remove</Button>
                </>}
              </div>
            ) : <Status value={slotStatus(slot, now)} />}
          </div>
        ))}
      </Card>
    </>
  );
}
