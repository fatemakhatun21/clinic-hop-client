import Link from "next/link";
import { useEffect, useState } from "react";
import { apiOrigin } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { DoctorCard } from "@/components/specialists/doctor-card";
import { specialistHref } from "../specialists/directory-search";
import { minFee, validFee } from "@/lib/consultation-fee";

const departments = {
  cardiology: { en: "Cardiology", bn: "হৃদরোগ" },
  pediatrics: { en: "Pediatrics", bn: "শিশুরোগ" },
  "general-medicine": { en: "General Medicine", bn: "সাধারণ চিকিৎসা" },
  dermatology: { en: "Dermatology", bn: "চর্মরোগ" },
  orthopedics: { en: "Orthopedics", bn: "অর্থোপেডিকস" },
  neurology: { en: "Neurology", bn: "স্নায়ুরোগ" },
};

export function DepartmentMatches({ department, t, locale }) {
  const [result, setResult] = useState(null);
  const [version, setVersion] = useState(0);
  // A fee filter joins only conflict-free future slots before pagination.
  const query = "?department=" + encodeURIComponent(department) + "&minFee=" + minFee + "&sort=rating-desc";
  const label = departments[department]?.[locale] || department;
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    fetch(apiOrigin + "/api/doctors" + query, { signal, cache: "no-store", credentials: "omit" })
      .then(async response => {
        if (!response.ok) throw new Error();
        const { doctors } = await response.json();
        if (!signal.aborted) setResult(doctors.filter(item => item.verified === true && validFee(item.feeMinor)).slice(0, 3));
      }).catch(() => { if (!signal.aborted) setResult("error"); });
    return () => controller.abort();
  }, [query, version]);

  return <section className="space-y-3">
    <h2 className="text-xl font-semibold">{locale === "bn" ? "সংশ্লিষ্ট বিভাগ" : "Related department"} · {label}</h2>
    <h3 className="font-semibold">{t.directory}</h3>
    <p className="text-sm text-muted-foreground">{t.source}</p>
    {!result ? <p role="status">{t.loadingDoctors}</p> : result === "error" ?
      <div><p role="alert">{t.directoryError}</p><Button className="mt-2" variant="outline"
        onClick={() => { setResult(null); setVersion(version + 1); }}>{t.retry}</Button></div> : <>
      <Link className="inline-block font-semibold text-primary underline" href={"/specialists" + query}>
        {t.browse} · {label}</Link>
      {!result.length ? <p>{t.empty}</p> : <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {result.map(item => <li key={item.id}><DoctorCard locale={locale} doctor={{
          ...item, profileHref: specialistHref(item.id),
          rating: Number.isFinite(item.rating) ? Number(item.rating.toFixed(1)) : null,
          consultationFee: item.feeMinor != null ? (locale === "bn" ? "সর্বনিম্ন ফি ৳" : "From BDT ") + (item.feeMinor / 100).toFixed(2) : "",
        }} /></li>)}
      </ul>}
    </>}
  </section>;
}
