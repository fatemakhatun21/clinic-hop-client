import { Building2, ClipboardCheck, FileText, ShieldCheck, UsersRound } from "lucide-react";
import { Card } from "@/components/ui/card";

const standards = [
  {
    title: "Credential review",
    description: "Provider identity and qualifications should be reviewed before a profile receives a verified label.",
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

export function AboutClinicHop() {
  return (
    <div className="page-container home-section space-y-10 sm:space-y-12">
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-accent text-accent-foreground">
          <h2 className="text-section-title font-semibold text-foreground">Our vision</h2>
          <p className="mt-3 max-w-[52ch] leading-relaxed">Make it easier for patients to compare care options and find a specialist they can consult with confidence.</p>
        </Card>
        <Card>
          <h2 className="text-section-title font-semibold">Our mission</h2>
          <p className="mt-3 max-w-[52ch] leading-relaxed text-muted-foreground">Bring specialist information, consultation choices, and appointment steps into one place.</p>
        </Card>
      </div>
      <section aria-labelledby="clinical-standards">
        <h2 id="clinical-standards" className="text-section-title font-semibold">Clinical standards</h2>
        <p className="mt-2 text-muted-foreground">Principles that guide the platform as it is built.</p>
        <ul className="mt-5 grid auto-rows-fr gap-4 md:grid-cols-3">
          {standards.map(({ title, description, Icon }) => (
            <li key={title}>
              <Card className="h-full">
                <Icon aria-hidden="true" className="mb-4 size-5 text-primary" />
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </Card>
            </li>
          ))}
        </ul>
      </section>
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-secondary">
          <UsersRound aria-hidden="true" className="mb-3 size-5 text-primary" />
          <h2 className="text-lg font-semibold">Healthcare advisory team</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Advisory team profiles will be published after appointments and credentials are confirmed.</p>
        </Card>
        <Card className="bg-secondary">
          <Building2 aria-hidden="true" className="mb-3 size-5 text-primary" />
          <h2 className="text-lg font-semibold">Partner medical centers</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Partner centers will be listed after affiliations are confirmed.</p>
        </Card>
      </div>
    </div>
  );
}
