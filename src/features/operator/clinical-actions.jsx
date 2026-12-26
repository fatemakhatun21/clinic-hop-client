import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Recommendation } from "@/components/dashboard/clinical-record";
import { request } from "./api";

const input = "mt-2 block w-full min-w-0 rounded-md border border-input bg-background p-3";

export function ClinicalAction({ path, current, followUp, onIssued }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(followUp);
  const [error, setError] = useState("");
  const label = current ? "Amend prescription" : "Recommend follow-up";
  if (saved) return <Recommendation item={saved} />;
  if (!open) return <Button variant="outline" onClick={() => setOpen(true)}>{label}</Button>;

  async function submit(event) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    if (current) body.version = current.version;
    setBusy(true);
    setError("");
    try {
      await request(path + (current ? "/amendments" : "/follow-up"), "POST", body);
      if (current) onIssued((await request(path)).prescriptions);
      else setSaved(body);
      setOpen(false);
      toast.success(current ? "Amendment issued." : "Follow-up shared with patient.");
    } catch (err) {
      setError(err.status === 409 ? "The record changed or is ineligible. Reopen the visit before retrying." : err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="space-y-4 rounded-xl border border-primary/30 bg-background p-4" onSubmit={submit}>
      <h3 className="text-base font-semibold">{label}</h3>
      {current ? <>
        <label className="block">Revised prescription
          <textarea name="text" required rows={6} maxLength={5000} defaultValue={current.text} className={input} />
        </label>
        <label className="block">Reason for amendment
          <textarea name="reason" required rows={2} maxLength={500} className={input} />
        </label>
        <p>The patient will see this reason and all versions. Issued versions are permanent.</p>
      </> : <>
        <label className="block">Recommended date (Dhaka)
          <input className={input} type="date" name="date" required />
        </label>
        <label className="block">Follow-up instructions
          <textarea name="instructions" required rows={3} maxLength={1500} className={input} />
        </label>
        <p>Choose a future date. The patient chooses an available slot separately.</p>
      </>}
      {error && <p role="alert" className="text-destructive">{error}</p>}
      <div className="flex flex-wrap gap-2">
        <Button disabled={busy} type="submit">{current ? "Issue v" + (current.version + 1) : "Send recommendation"}</Button>
        <Button disabled={busy} type="button" variant="outline" onClick={() => { setOpen(false); setError(""); }}>Cancel</Button>
      </div>
    </form>
  );
}
