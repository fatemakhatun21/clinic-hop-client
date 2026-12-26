import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";

export function ProfileLink({ href, children, dirty }) {
  const router = useRouter();
  const trigger = useRef(null);
  const [confirm, setConfirm] = useState(false);
  return <>
    <Link ref={trigger} className="text-primary underline" href={href} onNavigate={event => {
      if (!dirty) return;
      event.preventDefault();
      setConfirm(true);
    }}>{children}</Link>
    <ConfirmationDialog title="Leave this profile?" returnFocus={trigger}
      message={confirm ? "Switching profiles will discard your unsaved changes." : ""}
      onCancel={() => setConfirm(false)} onConfirm={() => {
        setConfirm(false);
        router.push(href);
      }} />
  </>;
}
