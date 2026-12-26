import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { apiOrigin } from "@/lib/auth-client";
import { DIRECTORY_PATH, specialistHref } from "@/features/specialists/directory-search";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Dhaka", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
});

function useAvailability() {
  const [result, setResult] = useState({ status: "loading" });

  useEffect(() => {
    let timer;
    let request;
    async function refresh() {
      clearTimeout(timer);
      request?.abort();
      if (document.hidden) return;
      const controller = new AbortController();
      request = controller;
      let delay = 60000;
      try {
        const response = await fetch(apiOrigin + "/api/doctors/availability", {
          cache: "no-store", signal: AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]),
        });
        if (!response.ok) throw new Error();
        const { online, inPersonCount } = await response.json();
        if (!Number.isSafeInteger(inPersonCount) || inPersonCount < 0 ||
          (online !== null && (!/^[a-f0-9]{24}$/i.test(online?.doctorId) ||
            !(Date.parse(online.startsAt) > Date.now())))) throw new Error();
        if (controller.signal.aborted) return;
        setResult({ status: "ready", online, inPersonCount });
        if (online) delay = Math.min(delay, Date.parse(online.startsAt) - Date.now());
      } catch {
        if (!controller.signal.aborted) setResult({ status: "error" });
      }
      if (!controller.signal.aborted) {
        timer = setTimeout(() => {
          setResult(previous => previous.online && Date.parse(previous.online.startsAt) <= Date.now()
            ? { status: "loading" } : previous);
          refresh();
        }, delay);
      }
    }
    refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
      document.removeEventListener("visibilitychange", refresh);
      clearTimeout(timer);
      request?.abort();
    };
  }, []);
  return result;
}

function VisitPanel({ label, value, detail, href, action, available }) {
  return (
    <div className="visit-panel glass" data-available={available}>
      <p>{label}</p>
      <div aria-live="polite" aria-atomic="true">
        <div key={value + detail} className="visit-value">
          <strong>{value}</strong>
          <small title={detail}>{detail}</small>
        </div>
      </div>
      <Link href={href} prefetch={false}>
        {action} <ArrowUpRight size={15} aria-hidden />
      </Link>
    </div>
  );
}

export function AvailabilityCards() {
  const { status, online, inPersonCount } = useAvailability();
  const ready = status === "ready";
  const fallback = status === "loading" ? "Checking slots…" : "Slots unavailable";
  const hint = status === "loading" ? "Looking up schedules" : "Couldn’t load schedules";
  return (
    <>
      <VisitPanel label="Online consultation" available={!!online}
        value={online ? formatter.format(new Date(online.startsAt)) + " · Dhaka" : ready ? "No online slots" : fallback}
        detail={online ? online.specialty || "Specialty not listed" : ready ? "Check again later" : hint}
        href={online ? specialistHref(online.doctorId) + "#available-slots" : DIRECTORY_PATH}
        action={online ? "View available slots" : "Explore specialists"} />
      <VisitPanel label="In-person care"
        value={ready ? inPersonCount + (inPersonCount === 1 ? " specialist" : " specialists") : fallback}
        detail={ready ? "Approved profiles with demo slots" : hint}
        href={DIRECTORY_PATH} action="Explore specialists" />
    </>
  );
}
