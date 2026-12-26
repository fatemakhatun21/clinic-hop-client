import { Status } from "@/components/dashboard/dashboard-ui";
import { reviewLabel } from "@/lib/review-status";
import { CredentialPreview } from "./credential-preview";
import { Button } from "@/components/ui/button";

export const field = "min-w-0 max-w-full rounded-md border border-input bg-card px-3 py-2 text-sm font-normal";

function Suspension({ user, save }) {
  const action = user.suspended ? "Reactivate" : "Suspend";
  return <Button variant="outline" onClick={() => save("users/" + user._id,
    { suspended: !user.suspended }, action + " " + user.email + " and revoke sessions?")}>{action}</Button>;
}

export function User({ user, save, actor }) {
  return <>
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div><strong className="text-base">{user.name}</strong><p className="text-muted-foreground">{user.email}</p></div>
      <Status value={user.suspended ? "suspended" : "active"} />
    </div>
    <p className="capitalize">{user.role} · {user.emailVerified ? "Verified email" : "Email unverified"}</p>
    {user.role === "operator" && <p>Application · {reviewLabel(user.reviewStatus)}</p>}
    {actor === user._id ? <p>Your account</p> : <div className="flex flex-wrap gap-2">
      {!user.suspended && ["patient", "operator", "admin"].filter(role => role !== user.role).map(role =>
        <Button key={role} variant="secondary" disabled={role === "admin" && !user.emailVerified}
          onClick={() => save("users/" + user._id, { role }, "Change " + user.email + " to " + role + " and revoke sessions?")}>
          Make {role}
        </Button>)}
      <Suspension user={user} save={save} />
    </div>}
  </>;
}

export function Doctor({ row, save }) {
  const { application, account, submittedAt: version } = row;
  const path = "doctors/" + row._id;
  const enabled = row.active && account.operatorVerified;
  return <>
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div><strong className="text-base">{account.name}</strong><p className="text-muted-foreground">{account.email}</p></div>
      <Status value={row.reviewStatus}>{reviewLabel(row.reviewStatus)}</Status>
    </div>
    <p>{account.suspended ? "Suspended" : "Active account"} · Badge {enabled ? "enabled" : "disabled"}</p>
    {row.approved && <p>Listing · {row.approved.specialization} ({row.approved.departmentSlug || "legacy"}) · {row.approved.clinic}</p>}
    <div className="flex flex-wrap gap-2">
      <Suspension user={account} save={save} />
      {row.approved?.clinic && <Button variant="secondary" onClick={() => save(path,
        { action: enabled ? "disable" : "enable" }, "Change verification and operator access for " + account.email + "?")}>
        {enabled ? "Disable" : "Enable"} badge</Button>}
    </div>
    {row.reviewStatus === "pending" && application && <details className="space-y-3 border-t border-border pt-2">
      <summary className="min-h-11 py-3 font-semibold text-primary">Application and private credentials</summary>
      <p>{application.specialization} ({application.departmentSlug || "legacy"}) · {application.experience} years · {application.qualifications}</p>
      <p>{application.clinic} · {application.location} · License {application.licenseNumber}</p>
      <p>{application.bio}</p>
      <div className="flex flex-wrap gap-2">
        {["license", "certificate"].map(file => (
          <CredentialPreview key={path + file + version} path={path} file={file} version={version} />
        ))}
      </div>
      <form className="flex flex-wrap gap-2" onSubmit={event => {
        event.preventDefault();
        const action = event.nativeEvent.submitter.value;
        save(path, { action, version, reason: event.currentTarget.reason.value },
          "Mark this submission from " + account.email + " as " + action + "?");
      }}>
        <input name="reason" required maxLength={500} className={field + " w-full"} placeholder="Decision reason" aria-label="Decision reason" />
        <Button type="submit" value="approved">Approve</Button>
        <Button type="submit" variant="outline" value="rejected">Reject</Button>
      </form>
    </details>}
  </>;
}

export function Department({ row, save }) {
  return <form className="grid gap-3 sm:grid-cols-2" onSubmit={event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    save(row ? "departments/" + row._id : "departments", {
      name: form.get("name"), description: form.get("description"), active: form.has("active"),
    }, "Save " + form.get("name") + "?");
  }}>
    <strong className="sm:col-span-2">{row ? row.name + " · " + row.slug : "New department or specialty"}</strong>
    <label className="grid gap-1.5 font-medium">Department name<input name="name" required className={field} maxLength={80} defaultValue={row?.name} aria-label="Name" placeholder="Name" /></label>
    <label className="grid gap-1.5 font-medium">Description<input name="description" required className={field} maxLength={180} defaultValue={row?.description} aria-label="Description" placeholder="Description" /></label>
    <label className="flex min-h-11 items-center gap-2"><input type="checkbox" name="active" defaultChecked={row?.active ?? true} /> Active</label>
    <Button type="submit" variant={row ? "outline" : "default"}>{row ? "Save changes" : "Create"}</Button>
  </form>;
}
