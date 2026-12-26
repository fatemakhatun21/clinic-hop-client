import { ProfileLink } from "../auth/profile-link";
import { reviewLabel } from "@/lib/review-status";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { request, useResource } from "./api";

const fields = [
  ["specialization", "Specialization"], ["qualifications", "Qualifications"],
  ["experience", "Years of experience"], ["licenseNumber", "Medical license number"],
  ["clinic", "Clinic affiliation"], ["location", "Location"],
];

export function ProfessionalProfile({ profile, reload }) {
  const { data, error, reload: retry } = useResource("departments");
  const choices = data?.rows ?? [];
  const current = choices.find(row => profile.details.departmentSlug
    ? row.slug === profile.details.departmentSlug
    : row.name.toLowerCase() === profile.details.specialization?.trim().toLowerCase());
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    for (const field of ["license", "certificate"]) {
      if (form.get(field).size > 4 * 1024 * 1024) return toast.error("Each scan must be 4 MB or smaller.");
    }
    setBusy(true);
    try {
      await request("operator/profile", "PUT", form);
      toast.success("Profile submitted for admin review.");
      reload();
    } catch (error) {
      toast.error(error.message);
      setBusy(false);
    }
  }
  return (
    <Card>
      <p className="mb-3 text-sm text-muted-foreground">
        Manage your name, photo and contact details in your{" "}
        <ProfileLink dirty={dirty} href="/profile">personal profile</ProfileLink>.
      </p>
      <p className="mb-5 rounded-lg bg-secondary p-3 text-sm">Application status — <strong>{reviewLabel(profile.reviewStatus)}</strong>. {profile.reviewReason}
        {profile.verified && profile.reviewStatus !== "approved" && " Your previously approved listing remains active."}</p>
      <form onSubmit={submit} onChange={() => setDirty(true)}>
        <fieldset disabled={busy} className="min-w-0 space-y-5">
          <h2 className="text-lg font-semibold">Qualifications and practice</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid min-w-0 gap-2 text-sm font-medium">Department
              <select key={current?.slug ?? ""} required name="departmentSlug" defaultValue={current?.slug ?? ""}
                className="min-w-0 rounded-md border border-input bg-background px-3 py-2">
                <option value="" disabled>{error ? "Departments unavailable" : !data ? "Loading…" : choices.length ? "Choose an active department" : "No active departments"}</option>
                {choices.map(row => <option key={row.slug} value={row.slug}>{row.name}</option>)}
              </select>
            </label>
            {error && <Button type="button" variant="outline" onClick={retry}>Retry departments</Button>}
            {fields.map(([name, label]) => (
              <label key={name} className="grid min-w-0 gap-2 text-sm font-medium">{label}
                <Input name={name} defaultValue={profile.details[name]} required maxLength={180}
                  {...(name === "experience" ? { type: "number", min: 0, max: 80 } : {})} />
              </label>
            ))}
          </div>
          <label className="grid gap-2 text-sm font-medium">Professional bio
            <textarea name="bio" required maxLength={1500} rows={4} defaultValue={profile.details.bio}
              className="rounded-md border border-input bg-background p-3 font-normal" />
          </label>
          <div className="space-y-3 border-t border-border pt-5">
            <h2 className="font-semibold">Private verification documents</h2>
            <p className="text-sm text-muted-foreground">Attach both scans with each submission. Use JPEG or PNG up to 4 MB each. These files are for admin review only.</p>
            {["license", "certificate"].map(field => (
              <label key={field} className="grid min-w-0 gap-2 text-sm font-medium">
                {field === "license" ? "Medical license" : "Qualification certificate"}
                <input type="file" name={field} accept="image/jpeg,image/png" required
                  className="w-full min-w-0 rounded-md border border-input file:mr-2 file:cursor-pointer file:bg-secondary file:p-3 file:text-foreground" />
              </label>
            ))}
          </div>
          <Button disabled={busy} type="submit">{busy ? "Submitting…" : "Submit for review"}</Button>
        </fieldset>
      </form>
    </Card>
  );
}
