import { Building2, ClipboardCheck, FileText, ShieldCheck, UsersRound } from "lucide-react";
import { Card } from "@/components/ui/card";

const standards = [
  {
    title: "Credential review",
    description: "Admin approval is part of the demo workflow. It does not certify medical qualifications.",
    Icon: ClipboardCheck,
  },
  {
    title: "Clear appointment terms",
    description: "Profiles should make consultation fees, clinic affiliations, and available modes easy to find.",
    Icon: FileText,
  },
  {
    title: "Appropriate use of health information",
    description: "General information can help people prepare for a visit. Clinical advice belongs with a qualified medical professional.",
    Icon: ShieldCheck,
  },
];

function DirectoryList({ entries, empty }) {
  const rows = (entries || "").split("|").map(row => row.trim()).filter(Boolean);
  return rows.length ? <ul className="mt-3 list-inside list-disc space-y-2 text-sm wrap-anywhere">
    {rows.map(row => <li key={row}>{row}</li>)}
  </ul> : <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{empty}</p>;
}

export function AboutClinicHop() {
  return (
    <div className="page-container home-section space-y-7 sm:space-y-9">
      <div className="grid overflow-hidden rounded-3xl border border-border shadow-panel md:grid-cols-2">
        <Card className="rounded-none border-0 bg-illustration text-illustration-foreground sm:p-10">
          <h2 className="text-section-title font-semibold text-footer-accent">Our vision</h2>
          <p className="mt-3 max-w-[52ch] leading-relaxed">Make it easier for patients to compare care options and find a specialist they can consult with confidence.</p>
        </Card>
        <Card className="rounded-none border-0 sm:p-10">
          <h2 className="text-section-title font-semibold">Our mission</h2>
          <p className="mt-3 max-w-[52ch] leading-relaxed text-muted-foreground">Bring specialist information, consultation choices, and appointment steps into one place.</p>
        </Card>
      </div>
      <section aria-labelledby="clinical-standards">
        <h2 id="clinical-standards" className="text-section-title font-semibold">Clinical standards</h2>
        <p className="mt-2 leading-relaxed text-muted-foreground">Principles that guide the platform as it is built.</p>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {standards.map(({ title, description, Icon }) => (
            <li key={title}>
              <Card className="h-full rounded-none border-0 border-t-2 border-primary/30 bg-transparent px-0 py-4 sm:px-0 sm:py-5">
                <Icon aria-hidden="true" className="mb-4 size-7 text-primary" />
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </Card>
            </li>
          ))}
        </ul>
      </section>
      <div className="grid gap-1 divide-y divide-border rounded-2xl bg-secondary md:divide-x md:divide-y-0 md:grid-cols-2">
        <Card className="border-transparent bg-transparent">
          <UsersRound aria-hidden="true" className="mb-3 size-5 text-primary" />
          <h2 className="text-lg font-semibold">Healthcare advisory team</h2>
          <DirectoryList entries={process.env.CLINICHOP_ADVISORS} empty="No confirmed advisory appointments. Demo doctors do not provide clinical oversight." />
        </Card>
        <Card className="border-transparent bg-transparent">
          <Building2 aria-hidden="true" className="mb-3 size-5 text-primary" />
          <h2 className="text-lg font-semibold">Partner medical centers</h2>
          <DirectoryList entries={process.env.CLINICHOP_PARTNERS} empty="No confirmed clinical partnerships. Clinic names in demo profiles do not imply affiliation." />
        </Card>
      </div>
    </div>
  );
}
