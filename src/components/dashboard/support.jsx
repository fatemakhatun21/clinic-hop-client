import { TicketInbox } from "@/features/contact/ticket-inbox";
import { Card } from "@/components/ui/card";
import { ActionLink, PageHeading } from "./dashboard-ui";

export function DashboardSupport({ admin = false }) {
  return <>
    <PageHeading title="Support tickets" description={admin ? "Review messages and update ticket status." : "Track your messages and support replies."}>
      {!admin && <ActionLink href="/contact">Contact support</ActionLink>}
    </PageHeading>
    <Card className="pt-1 sm:pt-1"><TicketInbox admin={admin} dashboard /></Card>
  </>;
}
