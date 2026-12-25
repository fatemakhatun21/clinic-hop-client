import { reviewLabel } from "@/lib/review-status";
import { useEffect, useState } from "react";
import Image from "next/image";
import { authenticatedFetch } from "@/lib/authenticated-fetch";
import { Button } from "@/components/ui/button";

export const field = "min-w-0 max-w-full rounded-md border border-input bg-background px-3 py-2 text-sm";

function Suspension({ user, save }) {
  const action = user.suspended ? "Reactivate" : "Suspend";
  return <Button variant="outline" onClick={() => save("users/" + user._id,
    { suspended: !user.suspended }, action + " " + user.email + " and revoke sessions?")}>{action}</Button>;
}

export function User({ user, save, actor }) {
  return <>
    <strong>{user.name} · {user.email}</strong>
    <p>{user.role} · {user.suspended ? "Suspended" : "Active"} · {user.emailVerified ? "Verified email" : "Email unverified"}</p>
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

function Credential({ path, file, version }) {
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState("");
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  async function view() {
    if (url) return setUrl("");
    setStatus("Loading…");
    try {
      const response = await authenticatedFetch("/api/admin/" + path + "/" + file + "?version=" + encodeURIComponent(version));
      if (!response.ok || response.headers.get("content-type") !== "image/jpeg") throw new Error();
      setUrl(URL.createObjectURL(await response.blob()));
      setStatus("");
    } catch {
      setStatus("Unable to open this scan. Refresh the application.");
    }
  }
  return <div>
    <Button variant="outline" disabled={status === "Loading…"} onClick={view}>{url ? "Hide " : "Review "}{file}</Button>
    <span role="status">{status}</span>
    {url && <Image unoptimized width={1600} height={1600} src={url} alt={"Submitted " + file} className="mt-3 h-auto w-full" />}
  </div>;
}

export function Doctor({ row, save }) {
  const { application, account, submittedAt: version } = row;
  const path = "doctors/" + row._id;
  const enabled = row.active && account.operatorVerified;
  return <>
    <strong>{account.name} · {account.email}</strong>
    <p>{reviewLabel(row.reviewStatus)} · {account.suspended ? "Suspended" : "Active account"} · Badge {enabled ? "enabled" : "disabled"}</p>
    {row.approved && <p>Listing · {row.approved.specialization} ({row.approved.departmentSlug || "legacy"}) · {row.approved.clinic}</p>}
    <div className="flex flex-wrap gap-2">
      <Suspension user={account} save={save} />
      {row.approved?.clinic && <Button variant="secondary" onClick={() => save(path,
        { action: enabled ? "disable" : "enable" }, "Change verification and operator access for " + account.email + "?")}>
        {enabled ? "Disable" : "Enable"} badge</Button>}
    </div>
    {row.reviewStatus === "pending" && application && <div className="space-y-3 border-t pt-4">
      <p>{application.specialization} ({application.departmentSlug || "legacy"}) · {application.experience} years · {application.qualifications}</p>
      <p>{application.clinic} · {application.location} · License {application.licenseNumber}</p>
      <p>{application.bio}</p>
      {["license", "certificate"].map(file => <Credential key={file} path={path} file={file}
        version={version} />)}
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
    </div>}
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
    <input name="name" required className={field} maxLength={80} defaultValue={row?.name} aria-label="Name" placeholder="Name" />
    <input name="description" required className={field} maxLength={180} defaultValue={row?.description} aria-label="Description" placeholder="Description" />
    <label><input type="checkbox" name="active" defaultChecked={row?.active ?? true} /> Active</label>
    <Button type="submit" variant={row ? "outline" : "default"}>{row ? "Save changes" : "Create"}</Button>
  </form>;
}
