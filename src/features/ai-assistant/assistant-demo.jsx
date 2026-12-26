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
  const t = { ...copy[locale], ...(!data?.user ? copy[locale].guide : {}) };
  return <div lang={locale} className="page-container space-y-5 py-8 md:py-10 [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal">
    <header className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-linear-to-br from-secondary to-card p-5 shadow-panel sm:p-9">
      <div><p className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary"><Bot aria-hidden className="size-9 shrink-0 rounded-xl bg-primary p-2 text-primary-foreground" />{t.eyebrow}</p>
        <h1 className="text-section-title font-semibold">{t.title}</h1></div>
      <div className="flex gap-1 rounded-full border border-border bg-card p-1 [&_button]:rounded-full">
        {["en", "bn"].map(code => <Button key={code} lang={code} aria-pressed={locale === code}
          variant={locale === code ? "default" : "outline"} onClick={() => setLocale(code)}>
          {code === "en" ? "English" : "বাংলা"}</Button>)}
      </div>
    </header>
    <Card className="flex items-start gap-4 border-l-4 border-l-primary bg-accent text-accent-foreground sm:py-5">
      <ShieldAlert aria-hidden className="size-6 shrink-0" />
      <div className="space-y-2 text-sm leading-relaxed"><p>{t.warning}</p><strong className="block">{t.emergency}</strong></div>
    </Card>
    {isPending ? <p role="status">{t.loading}</p> : error ? <Button onClick={() => refetch()}>{t.retry}</Button> :
      !data?.user ? <Card className="grid justify-items-center gap-5 py-10 text-center sm:py-12"><LockKeyhole aria-hidden className="size-14 rounded-full bg-secondary p-4 text-primary" /><p className="max-w-xl leading-relaxed">{t.restricted}</p>
        <Link className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary-hover" href="/login">{t.signIn}</Link></Card> :
        <Evaluator key={data.session.id} locale={locale} t={t} patient={data.user.role === "patient"} />}
  </div>;
}

function Evaluator({ locale, t: base, patient }) {
  const [catalog, setCatalog] = useState(null);
  const [version, setVersion] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [selection, setSelection] = useState(0);
  const t = catalog?.guide ? { ...base, ...base.guide, ...(catalog.gemini ? base.gemini : {}) } : base;

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    authenticatedFetch("/api/assistant/catalog", { signal })
      .then(async res => {
        if (res.status === 403 && patient) {
          const guide = await authenticatedFetch("/api/assistant/guide/catalog", { signal });
          if (!signal.aborted && guide.ok) return setCatalog({ ...await guide.json(), guide: true });
          res = guide;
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
  if (!accepted) return <Card className="shadow-panel"><form className="mx-auto max-w-2xl space-y-5" onSubmit={event => {
    event.preventDefault(); setAccepted(true);
  }}>
    <p>{t.restricted}</p><p className="text-sm text-muted-foreground">{t.privacy}</p>
    <label className="flex gap-3 rounded-xl border border-border bg-background p-4"><input className="mt-1 size-4 shrink-0 accent-primary" required type="checkbox" />{t.consent}</label>
    <Button type="submit">{t.start}</Button>
  </form></Card>;

  const scenario = catalog.scenarios[selection];
  return <>
    <fieldset className="min-w-0"><legend className="mb-3 font-semibold">{t.scenario}</legend>
      <div className="flex flex-wrap gap-2">{catalog.scenarios.map((item, i) =>
        <Button key={item.id} variant={selection === i ? "default" : "outline"} aria-pressed={selection === i}
          onClick={() => setSelection(i)}>{item.title[locale]}</Button>)}</div>
    </fieldset>
    <GuidedChat key={scenario.id + locale} {...{ scenario, locale, t }} topics={catalog.topics} guide={catalog.guide} gemini={catalog.gemini}
      deny={() => setCatalog("restricted")} />
    <DepartmentMatches key={scenario.id} department={scenario.department} t={t} locale={locale} />
  </>;
}
