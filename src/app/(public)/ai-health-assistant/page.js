import { RoutePlaceholder } from "@/features/foundation/route-placeholder";

export const metadata = { title: "AI Health Assistant" };

export default function Page() {
  return (
    <RoutePlaceholder title={"AI Health Assistant"}>
      The assistant is currently unavailable. For health concerns, consult a qualified medical professional.
    </RoutePlaceholder>
  );
}
