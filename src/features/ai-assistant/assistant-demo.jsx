"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Bot, LockKeyhole, ShieldAlert } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { authenticatedFetch } from "@/lib/authenticated-fetch";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { GuidedChat } from "./guided-chat";
import { DepartmentMatches } from "./department-matches";
import { copy } from "./copy";

export function AssistantDemo() {
  const [locale, setLocale] = useState("en");
  const { data, isPending, error, refetch } = authClient.useSession();
  const t = { ...copy[locale], ...(!data?.user || data.user.role === "patient" ? copy[locale].patient : {}) };
  return <div lang={locale} className="page-container space-y-4 py-6 wrap-anywhere sm:space-y-5 md:py-8 [&_button]:py-2 [&_button]:leading-relaxed [&_button]:text-pretty [&_:lang(bn)]:leading-loose [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal">
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
      <div><p className="mb-2 flex items-center gap-2 text-sm font-semibold text-primary"><Bot aria-hidden className="size-9 shrink-0 rounded-xl bg-primary p-2 text-primary-foreground" />{t.eyebrow}</p>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{t.title}</h1></div>
      <div role="group" aria-label={locale === "bn" ? "ভাষা" : "Language"} className="flex gap-1 rounded-full border border-border bg-card p-1 [&_button]:rounded-full">
        {["en", "bn"].map(code => <Button key={code} lang={code} aria-pressed={locale === code}
          variant={locale === code ? "default" : "outline"} onClick={() => setLocale(code)}>
          {code === "en" ? "English" : "বাংলা"}</Button>)}
      </div>
    </header>
    <Card className="flex items-start gap-3 border-l-4 border-l-primary bg-accent p-4 text-accent-foreground sm:px-5 sm:py-4">
      <ShieldAlert aria-hidden className="size-6 shrink-0" />
      <div className="space-y-2 text-sm leading-relaxed"><p>{t.warning}</p><strong className="block">{t.emergency}</strong></div>
    </Card>
    {isPending ? <p role="status">{t.loading}</p> : error ? <div className="space-y-3"><p role="alert">{t.failed}</p><Button onClick={() => refetch()}>{t.retry}</Button></div> :
      !data?.user ? <Card className="grid justify-items-center gap-5 py-10 text-center sm:py-12"><LockKeyhole aria-hidden className="size-14 rounded-full bg-secondary p-4 text-primary" /><p className="max-w-xl leading-relaxed">{t.restricted}</p>
        <Link className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary-hover" href="/login">{t.signIn}</Link></Card> :
        <Conversation key={data.session.id} locale={locale} t={copy[locale]} patient={data.user.role === "patient"} />}
  </div>;
}

function Conversation({ locale, t: base, patient }) {
  const [catalog, setCatalog] = useState(null);
  const [version, setVersion] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [selection, setSelection] = useState(0);
  const t = catalog?.education ? { ...base, ...base.guide, ...base.patient }
    : catalog?.guide ? { ...base, ...base.guide, ...(catalog.gemini ? base.gemini : {}) } : base;

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    authenticatedFetch(patient ? "/api/assistant/guide/catalog" : "/api/assistant/catalog", { signal })
      .then(async res => {
        if (patient && res.ok) {
          const guide = await res.json();
          if (!guide.education && !guide.gemini) {
            const local = await authenticatedFetch("/api/assistant/catalog", { signal });
            if (local.ok) return setCatalog(await local.json());
          }
          if (!signal.aborted) setCatalog({ ...guide, guide: true });
          return;
        }
        const result = res.ok ? await res.json() : [401, 403].includes(res.status) ? "restricted" : "error";
        if (!signal.aborted) setCatalog(result);
      }).catch(() => { if (!signal.aborted) setCatalog("error"); });
    return () => controller.abort();
  }, [version, patient]);

  if (!catalog) return <p role="status">{t.loading}</p>;
  if (catalog === "restricted") return <Card>{t.restricted}</Card>;
  if (catalog === "error") return <Card><p role="alert">{t.failed}</p>
    <Button className="mt-3" onClick={() => { setCatalog(null); setVersion(version + 1); }}>{t.retry}</Button></Card>;
  if (!accepted) return <Card className="mx-auto max-w-3xl shadow-panel"><form className="space-y-4 leading-relaxed" onSubmit={event => {
    event.preventDefault(); setAccepted(true);
  }}>
    <p className="font-semibold">{t.restricted}</p><p className="text-sm leading-relaxed text-muted-foreground">{t.privacy}</p>
    <label className="flex cursor-pointer gap-3 rounded-xl border border-border bg-background p-4"><input className="mt-1 size-4 shrink-0 accent-primary" required type="checkbox" />{t.consent}</label>
    <Button type="submit" className="w-full sm:w-auto">{t.start}</Button>
  </form></Card>;

  const cases = catalog.education ? [{ id: "general", title: { en: "General health", bn: "সাধারণ স্বাস্থ্য" } }, ...catalog.scenarios] : catalog.scenarios;
  const scenario = cases[selection];
  return <>
    <fieldset className="min-w-0"><legend className="mb-2 text-sm font-semibold">{t.scenario}</legend>
      <div className="flex flex-wrap gap-2">{cases.map((item, i) =>
        <Button key={item.id} variant={selection === i ? "default" : "outline"} aria-pressed={selection === i}
          onClick={() => setSelection(i)}>{item.title[locale]}</Button>)}</div>
    </fieldset>
    {cases.map(item => (
      <div key={item.id} hidden={item.id !== scenario.id} className="space-y-5">
        <GuidedChat scenario={item} locale={locale} t={t} visible={item.id === scenario.id}
          topics={item.id === "general" ? t.examples : catalog.topics}
          education={catalog.education} guide={catalog.guide} gemini={catalog.gemini}
          deny={() => setCatalog("restricted")} />
      </div>
    ))}
    {!catalog.education && <DepartmentMatches key={scenario.id} department={scenario.department} t={t} locale={locale} />}
  </>;
}
