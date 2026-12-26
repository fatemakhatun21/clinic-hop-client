import { DocumentDownload } from "./document-download";

export const dhakaTime = value => new Date(value).toLocaleString("en-GB", {
  timeZone: "Asia/Dhaka", dateStyle: "medium", timeStyle: "short",
});

export function Prescriptions({ items, role, id }) {
  if (!items?.length) return null;
  return (
    <section className="space-y-3 border-t border-border pt-4 text-sm">
      <h3 className="font-semibold">Prescription</h3>
      {items.slice().reverse().map(({ version, issuedAt, text, reason }, index) => (
        <details key={version} open={index === 0} className="rounded-xl border border-border px-4 py-3">
          <summary className="cursor-pointer font-medium">
            <span className={index ? "text-muted-foreground" : "text-primary"}>
              {index ? "Previous" : "Current"} · v{version}
            </span>
            <span className="mt-1 block text-xs text-muted-foreground">{dhakaTime(issuedAt)} Dhaka</span>
          </summary>
          {reason && <p className="mt-3 whitespace-pre-wrap rounded-lg bg-muted p-3"><strong>Amendment reason</strong>{"\n"}{reason}</p>}
          <p className="my-4 whitespace-pre-wrap leading-relaxed">{text}</p>
          <DocumentDownload role={role} id={id} type="prescription" version={version} />
        </details>
      ))}
    </section>
  );
}

export function Recommendation({ item }) {
  return (
    <section className="space-y-2 rounded-xl bg-secondary p-4 text-sm text-secondary-foreground">
      <h3 className="font-semibold">Follow-up recommended · {new Date(item.date + "T00:00:00+06:00")
        .toLocaleDateString("en-GB", { timeZone: "Asia/Dhaka", dateStyle: "medium" })}</h3>
      <p className="whitespace-pre-wrap leading-relaxed">{item.instructions}</p>
    </section>
  );
}
