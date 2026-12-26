import Link from "next/link";
import { CalendarDays, Users, Wallet, Stethoscope, ArrowRight, ReceiptText } from "lucide-react";
import { Metric, Breakdown, Status } from "@/components/dashboard/dashboard-ui";
import { Card } from "@/components/ui/card";

const date = value => new Date(value).toLocaleString();
const money = (value, currency) => currency + " " + (value / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function Overview({ data }) {
  return <>
    <div className="grid gap-3 sm:grid-cols-3">
      <Metric label="Registered users" icon={Users}>{data.users}</Metric>
      <Metric label="Active appointments" icon={CalendarDays}>{data.active}</Metric>
      <Metric label="Verified revenue" icon={Wallet}>
        {data.revenue.length ? data.revenue.map(r => money(r.amountMinor, r._id)).join(" · ") :
          <span className="text-base">No verified payments</span>}
      </Metric>
    </div>
    <div className="grid items-start gap-5 md:grid-cols-[1.5fr_1fr]">
      <Breakdown title="Top specialties" caption="By number of non-cancelled visits" empty="No specialty data yet."
        items={data.specialties.map(item => ({ label: item._id, count: item.count }))} />
      <Card>
        <h2 className="mb-2 text-lg font-semibold">Admin tasks</h2>
        {[["doctors", "Review applications", Stethoscope], ["users", "Manage accounts", Users],
          ["transactions", "Check transactions", ReceiptText]].map(([path, label, Icon]) => (
          <Link key={path} href={"/dashboard/admin/" + path} className="flex min-h-12 items-center gap-3 border-b border-border text-sm font-medium last:border-0 hover:text-primary">
            <Icon className="size-4 shrink-0 text-primary" aria-hidden />{label}<ArrowRight aria-hidden className="ml-auto size-4 shrink-0" />
          </Link>
        ))}
      </Card>
    </div>
  </>;
}

export function ReportTable({ rows, transactions }) {
  return (
    <Card className="overflow-hidden p-0 sm:p-0">
      <table className="w-full table-fixed text-left text-sm">
        <caption className="sr-only">{transactions ? "Transactions" : "Appointments"}</caption>
        <thead className="bg-background text-xs text-muted-foreground max-sm:sr-only">
          <tr>
            <th scope="col" className="sm:w-1/3 sm:p-4">{transactions ? "Transaction" : "Consultation"}</th>
            <th scope="col" className="sm:p-4">{transactions ? "Payment details" : "Visit details"}</th>
            <th scope="col" className="sm:w-36 sm:p-4">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map(row => (
            <tr key={row._id} className="align-top hover:bg-accent/40 max-sm:grid max-sm:gap-3 max-sm:py-4">
              <th scope="row" className="space-y-1 font-semibold sm:p-4">
                <p>{transactions ? row.transactionId : row.doctorName}</p>
                <p className="font-normal text-muted-foreground">{transactions ? "Created " + date(row.createdAt) : date(row.startsAt)}</p>
                <p className="text-xs font-normal text-muted-foreground">Booking · {row.appointmentId || row._id}</p>
              </th>
              <td className="space-y-1 sm:p-4">
                {transactions ? <>
                  <strong className="tabular-nums">{money(row.amountMinor, row.currency)}</strong>
                  {row.provider && <p>SSLCommerz sandbox {row.bankId && " · Bank reference " + row.bankId}</p>}
                  {row.reviewReason && <p className="rounded-lg bg-destructive/10 p-3 font-medium text-destructive">
                    Review required · {row.reviewReason}
                    {row.receivedMinor != null && " · Reported " + money(row.receivedMinor, row.receivedCurrency)}
                  </p>}
                  {row.paidAt && <p>Paid {date(row.paidAt)}</p>}
                  <p className="text-muted-foreground">{row.verifiedAt ? "Verified " + date(row.verifiedAt) : "No verification timestamp"}</p>
                </> : <>
                  <p>{[row.specialty, row.clinic].filter(Boolean).join(" · ")}</p>
                  {row.paymentStatus && <p className="capitalize">{row.paymentStatus}{row.status === "pending" && row.holdExpiresAt && " · Held until " + date(row.holdExpiresAt)}</p>}
                  <details>
                    <summary className="min-h-11 py-3 font-medium text-primary">Patient and specialist details</summary>
                    <p>Patient · {row.patient?.name} {row.patient?.email || row.patientId}</p>
                    <p>Specialist ID · {row.doctorId}</p>
                  </details>
                </>}
              </td>
              <td className="sm:p-4"><Status value={row.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
