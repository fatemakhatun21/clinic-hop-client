import { MapPin, Stethoscope, CalendarDays, Hospital } from "lucide-react";
import Link from "next/link";
import { CareOrbit } from "./care-orbit";
import "./hero.css";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DIRECTORY_PATH, MAX_SEARCH_LENGTH } from "@/features/specialists/directory-search";

export function HomeHero() {
  return (
    <section aria-labelledby="home-title" className="care-hero">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pt-16 lg:pb-24">
        <div className="min-w-0">
          <p className="glass mb-7 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground sm:text-sm">
            <span className="size-2.5 shrink-0 rounded-full bg-mint" />
            Specialist appointments &amp; telehealth
          </p>
          <h1 id="home-title" className="text-4xl leading-[1.06] font-bold tracking-tight sm:text-5xl xl:text-6xl">
            Find. Book.
            <br />
            <span className="brand-text">Consult.</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Find the right specialist for an online or in-person consultation. Search by specialty or city.
          </p>
          <form
            action={DIRECTORY_PATH}
            method="get"
            role="search"
            aria-label="Find a specialist"
            className="glass mt-7 grid max-w-xl gap-2 rounded-2xl p-2.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]"
          >
            <div>
              <label htmlFor="hero-specialty" className="sr-only">Specialty</label>
              <div className="relative">
                <Stethoscope aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 z-10 size-4 -translate-y-1/2 text-primary" />
                <Input id="hero-specialty" name="specialty" placeholder="Specialty" maxLength={MAX_SEARCH_LENGTH} className="min-w-0 pl-9 md:text-sm" />
              </div>
            </div>
            <div>
              <label htmlFor="hero-city" className="sr-only">City</label>
              <div className="relative">
                <MapPin aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 z-10 size-4 -translate-y-1/2 text-primary" />
                <Input id="hero-city" name="city" placeholder="City" maxLength={MAX_SEARCH_LENGTH} className="min-w-0 pl-9 md:text-sm" />
              </div>
            </div>
            <Button type="submit" className="brand-button rounded-xl font-bold">
              Find specialists
            </Button>
          </form>
          <div className="mt-7 grid gap-3 sm:grid-cols-3 sm:[&_a]:flex-col sm:[&_a]:items-start xl:[&_a]:flex-row xl:[&_a]:items-center xl:gap-4">
            {[
              [Stethoscope, "Specialists", "Search by city", DIRECTORY_PATH],
              [Hospital, "Departments", "Browse care", "/clinics-departments"],
              [CalendarDays, "Appointments", "How it works", "/how-it-works"],
            ].map(([Icon, title, detail, href]) => (
              <Link key={title} href={href} className="glass flex min-w-0 items-center gap-2 rounded-2xl p-3 wrap-anywhere hover:border-primary xl:p-4">
                <Icon className="size-9 shrink-0 rounded-xl border border-primary/20 bg-primary/10 p-2 text-primary" aria-hidden />
                <span><strong className="block text-sm">{title}</strong>
                  <span className="text-xs text-muted-foreground">{detail}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
        <CareOrbit />
      </div>
    </section>
  );
}
