"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ShieldAlert } from "lucide-react";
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
  const t = copy[locale];
  return <div lang={locale} className="page-container space-y-6 py-8 md:py-12">
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div><p className="mb-2 text-sm font-semibold text-primary">{t.eyebrow}</p>
        <h1 className="text-section-title font-semibold">{t.title}</h1></div>
      <div className="flex gap-2">
        {["en", "bn"].map(code => <Button key={code} lang={code} aria-pressed={locale === code}
          variant={locale === code ? "default" : "outline"} onClick={() => setLocale(code)}>
          {code === "en" ? "English" : "বাংলা"}</Button>)}
      </div>
    </header>
    <Card className="flex items-start gap-3 bg-accent text-accent-foreground">
      <ShieldAlert aria-hidden className="size-6 shrink-0" />
      <div className="space-y-2 text-sm leading-relaxed"><p>{t.warning}</p><strong className="block">{t.emergency}</strong></div>
    </Card>
    {isPending ? <p role="status">{t.loading}</p> : error ? <Button onClick={() => refetch()}>{t.retry}</Button> :
      !data?.user ? <Card className="space-y-3"><p>{t.restricted}</p>
        <Link className="block font-semibold text-primary underline" href="/login">{t.signIn}</Link></Card> :
        <Evaluator key={data.session.id} locale={locale} t={t} />}
  </div>;
}

function Evaluator({ locale, t }) {
  const [catalog, setCatalog] = useState(null);
  const [version, setVersion] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [selection, setSelection] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    authenticatedFetch("/api/assistant/catalog", { signal })
      .then(async res => {
        const result = res.ok ? await res.json() : [401, 403].includes(res.status) ? "restricted" : "error";
        if (!signal.aborted) setCatalog(result);
      }).catch(() => { if (!signal.aborted) setCatalog("error"); });
    return () => controller.abort();
  }, [version]);

  if (!catalog) return <p role="status">{t.loading}</p>;
  if (catalog === "restricted") return <Card>{t.restricted}</Card>;
  if (catalog === "error") return <Card><p role="alert">{t.failed}</p>
    <Button className="mt-3" onClick={() => { setCatalog(null); setVersion(version + 1); }}>{t.retry}</Button></Card>;
  if (!accepted) return <Card><form className="max-w-2xl space-y-5" onSubmit={event => {
    event.preventDefault(); setAccepted(true);
  }}>
    <p>{t.restricted}</p><p className="text-sm text-muted-foreground">{t.privacy}</p>
    <label className="flex gap-3"><input className="mt-1 size-4 shrink-0 accent-primary" required type="checkbox" />{t.consent}</label>
    <Button type="submit">{t.start}</Button>
  </form></Card>;

  const scenario = catalog.scenarios[selection];
  return <>
    <fieldset className="min-w-0"><legend className="mb-3 font-semibold">{t.scenario}</legend>
      <div className="flex flex-wrap gap-2">{catalog.scenarios.map((item, i) =>
        <Button key={item.id} variant={selection === i ? "default" : "outline"} aria-pressed={selection === i}
          onClick={() => setSelection(i)}>{item.title[locale]}</Button>)}</div>
    </fieldset>
    <GuidedChat key={scenario.id + locale} {...{ scenario, locale, t }} topics={catalog.topics}
      deny={() => setCatalog("restricted")} />
    <DepartmentMatches key={scenario.id} department={scenario.department} t={t} locale={locale} />
  </>;
}
