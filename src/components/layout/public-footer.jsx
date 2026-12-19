import Link from "next/link";
import { ClinicHopLogo } from "@/components/brand/clinic-hop-logo";
import { publicLinks } from "./public-links";

const footerLinkClass = "w-fit rounded-sm hover:text-footer-foreground hover:underline underline-offset-4";

export function PublicFooter() {
  return (
    <footer className="bg-footer text-footer-foreground [--ring:var(--footer-accent)]">
      <div className="page-container py-10 sm:py-12">
        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_0.8fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" aria-label="ClinicHop home" className="inline-flex rounded-md">
              <ClinicHopLogo tone="inverse" />
            </Link>
            <p className="mt-4 text-sm font-semibold">Find. Book. Consult.</p>
            <p className="mt-2 max-w-[30ch] text-sm leading-relaxed text-footer-muted">
              A telehealth platform for finding specialists and arranging consultations.
            </p>
          </div>

          <nav aria-labelledby="footer-explore">
            <h2 id="footer-explore" className="text-sm font-semibold">Explore</h2>
            <ul className="mt-3 grid gap-2.5 text-sm text-footer-muted">
              {publicLinks.filter(({ href }) => href !== "/").map(({ href, label }) => (
                <li key={href}><Link href={href} className={footerLinkClass}>{label}</Link></li>
              ))}
              <li><Link href="/about" className={footerLinkClass}>About ClinicHop</Link></li>
            </ul>
          </nav>

          <section aria-labelledby="footer-support">
            <h2 id="footer-support" className="text-sm font-semibold">Patient support</h2>
            <p className="mt-3 text-sm leading-relaxed text-footer-muted">
              Support channels are being prepared.
            </p>
            <Link href="/contact" className={`mt-2 inline-block text-sm text-footer-accent ${footerLinkClass}`}>
              Contact
            </Link>
          </section>

          <section aria-labelledby="footer-social">
            <h2 id="footer-social" className="text-sm font-semibold">Social</h2>
            <ul className="mt-3 flex gap-2 text-footer-muted">
              <li className="grid size-9 place-items-center rounded-md border border-footer-border">
                <svg role="img" aria-label="X" className="size-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.9 2H22l-6.8 7.8L23.2 22H17l-4.8-7.2L5.8 22H2.6l8-9.2L2.8 2h6.4l4.4 6.7L18.9 2Zm-1.1 18h1.7L8.3 3.9H6.5L17.8 20Z" />
                </svg>
              </li>
              <li className="grid size-9 place-items-center rounded-md border border-footer-border">
                <svg role="img" aria-label="Instagram" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </li>
            </ul>
            <p className="mt-2.5 text-xs text-footer-muted">Profiles pending</p>
          </section>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-footer-border pt-5 text-xs leading-relaxed text-footer-muted sm:flex-row sm:justify-between sm:gap-8">
          <p>ClinicHop content is for general information and cannot replace professional medical advice.</p>
          <p className="shrink-0">© {new Date().getUTCFullYear()} ClinicHop</p>
        </div>
      </div>
    </footer>
  );
}
