"use client";

import { authClient } from "@/lib/auth-client";
import { AccountMenu } from "@/features/auth/account-menu";
import { Dialog } from "@base-ui/react/dialog";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ClinicHopLogo } from "@/components/brand/clinic-hop-logo";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { publicLinks } from "./public-links";
import { ThemeToggle } from "./theme-toggle";

function PublicLinks({ mobile = false, onSelect }) {
  const pathname = usePathname();

  return (
    <ul className={mobile ? "grid gap-1" : "flex items-center gap-1"}>
      {publicLinks.map(({ href, label }) => {
        const active = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              onClick={onSelect}
              className={cn(
                "flex min-h-11 items-center rounded-md px-3 text-sm font-medium whitespace-nowrap transition-colors motion-reduce:transition-none",
                active
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function AccountActions({ className, onSelect }) {
  const { data, isPending } = authClient.useSession();
  if (isPending || data?.user) {
    return (
      <div className={onSelect ? "mt-5 border-t border-border pt-5" : "hidden xl:block"}>
        {isPending ? <span role="status" className="text-sm">Loading…</span> :
          <AccountMenu user={data.user} onSelect={onSelect} />}
      </div>
    );
  }

  return (
    <div className={className}>
      <Link
        href="/login"
        onClick={onSelect}
        data-slot="button"
        className={cn(buttonVariants({ variant: "outline" }))}
      >
        Login
      </Link>
      <Link
        href="/register"
        onClick={onSelect}
        data-slot="button"
        className={buttonVariants()}
      >
        Register
      </Link>
    </div>
  );
}

function MobileNavigation() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Match Tailwind's xl breakpoint where the inline navigation takes over.
    const desktop = window.matchMedia("(min-width: 80rem)");
    function closeOnDesktop(event) {
      if (event.matches) setOpen(false);
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        render={<Button variant="outline" size="icon" />}
        aria-label="Open navigation"
      >
        <Menu aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-slate-950/45 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <Dialog.Popup className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col overflow-y-auto bg-background p-5 text-foreground shadow-panel transition-transform duration-200 data-ending-style:translate-x-full data-starting-style:translate-x-full motion-reduce:transition-none">
          <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
            <Dialog.Title className="text-lg font-semibold">Menu</Dialog.Title>
            <Dialog.Close
              render={<Button variant="ghost" size="icon" />}
              aria-label="Close navigation"
            >
              <X aria-hidden="true" />
            </Dialog.Close>
          </div>
          <nav aria-label="Main navigation">
            <PublicLinks mobile onSelect={closeMenu} />
          </nav>
          <AccountActions
            className="mt-5 grid grid-cols-2 gap-3 border-t border-border pt-5"
            onSelect={closeMenu}
          />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function PublicNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="page-container grid min-h-18 grid-cols-[1fr_auto] items-center gap-3 py-3 xl:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label="ClinicHop home" className="w-fit rounded-md">
          <ClinicHopLogo />
        </Link>
        <nav aria-label="Main navigation" className="hidden xl:block">
          <PublicLinks />
        </nav>
        <div className="flex items-center gap-2 justify-self-end">
          <ThemeToggle />
          <AccountActions className="hidden items-center gap-2 xl:flex" />
          <div className="xl:hidden">
            <MobileNavigation />
          </div>
        </div>
      </div>
    </header>
  );
}
