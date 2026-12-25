import { Card } from "@/components/ui/card";

const date = value => new Date(value).toLocaleString();
const money = (value, currency) => currency + " " + (value / 100).toFixed(2);

export function Overview({ data }) {
  return <>
    <div className="grid gap-3 lg:grid-cols-3">
      {[["Verified revenue", data.revenue.map(r => money(r.amountMinor, r._id)).join(" · ") || "No verified payments"],
        ["Registered users", data.users], ["Active appointments", data.active]].map(([label, value]) =>
        <Card key={label}><p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-2 text-xl font-semibold tabular-nums wrap-anywhere">{value}</p></Card>)}
    </div>
    <Card className="space-y-4"><h2 className="font-semibold">Top specialties by non-cancelled visits</h2>
      {!data.specialties.length && <p>No specialty data yet.</p>}
      {data.specialties.map(item => <div key={item._id}>
        <div className="flex justify-between gap-3 text-sm wrap-anywhere"><span>{item._id}</span>{item.count}</div>
        <div className="mt-2 h-2 rounded-full bg-muted"><div className="h-full rounded-full bg-primary"
          style={{ width: (100 * item.count / data.specialties[0].count) + "%" }} /></div>
      </div>)}
    </Card>
  </>;
}

export function Record({ row }) {
  return <>
    <div className="flex flex-wrap justify-between gap-2">
      <strong>{row.transactionId || row.doctorName}</strong>
      <span className="rounded-md bg-accent px-2 text-accent-foreground">{row.status.replace("_", " ")}</span>
    </div>
    {row.transactionId ? <>
      <p>{money(row.amountMinor, row.currency)} · Created {date(row.createdAt)}</p>
      {row.provider && <p>SSLCommerz sandbox {row.bankId && " · Bank reference " + row.bankId}</p>}
      {row.reviewReason && <p className="font-medium">Review required · {row.reviewReason}
        {row.receivedMinor != null && " · Reported " + money(row.receivedMinor, row.receivedCurrency)}</p>}
      {row.paidAt && <p>Paid {date(row.paidAt)}</p>}
      <p>{row.verifiedAt ? "Verified " + date(row.verifiedAt) : "No verification timestamp"}</p>
    </> : <>
      <p>{date(row.startsAt)} · {row.specialty} {row.clinic}</p>
      {row.paymentStatus && <p className="capitalize">{row.paymentStatus}{row.status === "pending" && row.holdExpiresAt && " · Held until " + date(row.holdExpiresAt)}</p>}
      <p>Patient · {row.patient?.name} {row.patient?.email || row.patientId}</p>
      <p>Specialist ID · {row.doctorId}</p>
    </>}
    <p className="text-muted-foreground">Booking · {row.appointmentId || row._id}</p>
  </>;
}
