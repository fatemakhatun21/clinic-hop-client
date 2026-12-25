import { MessagesSquare } from "lucide-react";
import { PublicPageIntro } from "@/components/layout/public-page-intro";
import { ContactForm } from "@/features/contact/contact-form";
import { SupportInformation } from "@/features/contact/support-information";

export const metadata = { title: "Contact" };

export default function Page() {
  return (
    <>
      <PublicPageIntro icon={MessagesSquare} category="Patient support" title="Contact ClinicHop" description="Find patient support information and check the details of a general inquiry." />
      <div className="page-container home-section grid items-start gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-8">
        <ContactForm />
        <SupportInformation />
      </div>
    </>
  );
}
