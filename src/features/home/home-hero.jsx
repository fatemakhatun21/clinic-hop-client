import { MapPin, Search, Stethoscope } from "lucide-react";
import * as motion from "motion/react-client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DIRECTORY_PATH, MAX_SEARCH_LENGTH } from "@/features/specialists/directory-search";

export function HomeHero() {
  return (
    <section aria-labelledby="home-title" className="relative isolate bg-illustration text-white">
      <Image
        src="/images/hero/hero-banner.png"
        alt=""
        fill
        sizes="100vw"
        preload
        className="-z-20 object-cover object-[68%_center] sm:object-[60%_center] lg:object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-illustration/80 via-illustration/65 to-illustration/35 lg:from-illustration/45 lg:via-illustration/20 lg:to-transparent"
      />
      <div className="page-container py-15 sm:py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0.86, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="motion-reduce:transform-none! motion-reduce:opacity-100!"
        >
          <p className="mb-5 text-sm font-semibold text-illustration-foreground">
            Specialist appointments &amp; telehealth
          </p>
          <h1 id="home-title" className="text-display font-semibold">
            Find. Book.
            <br />
            <span className="text-illustration-foreground"> Consult.</span>
          </h1>
          <p className="mt-5 max-w-[40ch] text-base leading-relaxed text-illustration-foreground sm:text-lg">
            Find the right specialist for an online or in-person consultation. Start with a specialty or the city where you’d like to receive care.
          </p>
          <form
            action={DIRECTORY_PATH}
            method="get"
            role="search"
            aria-label="Find a specialist"
            className="mt-8 grid max-w-2xl items-end gap-3 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-panel sm:grid-cols-[1fr_1fr_auto]"
          >
            <div>
              <label htmlFor="hero-specialty" className="mb-1.5 block text-sm font-medium">Specialty</label>
              <div className="relative">
                <Stethoscope aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 z-10 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="hero-specialty" name="specialty" placeholder="e.g. Cardiology" maxLength={MAX_SEARCH_LENGTH} className="pl-9" />
              </div>
            </div>
            <div>
              <label htmlFor="hero-city" className="mb-1.5 block text-sm font-medium">City</label>
              <div className="relative">
                <MapPin aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 z-10 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="hero-city" name="city" placeholder="e.g. Dhaka" maxLength={MAX_SEARCH_LENGTH} className="pl-9" />
              </div>
            </div>
            <Button type="submit">
              <Search aria-hidden="true" />
              Find specialists
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
