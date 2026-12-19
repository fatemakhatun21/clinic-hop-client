import { RoutePlaceholder } from "@/features/foundation/route-placeholder";

export const metadata = { title: "About ClinicHop" };

export default function Page() {
  return (
    <RoutePlaceholder title={"About ClinicHop"}>
      ClinicHop is being developed to help patients find specialists and arrange online or in-person consultations.
    </RoutePlaceholder>
  );
}
