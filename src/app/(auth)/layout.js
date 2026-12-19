import Link from "next/link";
import { ClinicHopLogo } from "@/components/brand/clinic-hop-logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-dvh flex-col bg-secondary">
      <header className="border-b border-border bg-background">
        <div className="page-container flex min-h-18 items-center justify-between gap-3">
          <Link href="/" aria-label="ClinicHop home" className="rounded-md">
            <ClinicHopLogo />
          </Link>
          <ThemeToggle />
        </div>
      </header>
      <main className="page-container flex flex-1 flex-col justify-center py-8 sm:py-12">
        {children}
      </main>
    </div>
  );
}
