import { useEffect, useId, useRef, useState } from "react";
import { LoaderCircle, RotateCcw, Send, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { authenticatedFetch } from "@/lib/authenticated-fetch";
import { DepartmentMatches } from "./department-matches";

export function GuidedChat({ scenario, locale, visible, topics, t, deny, guide, gemini, education }) {
  const inputId = useId();
  const [draft, setDraft] = useState("");
  const [turns, setTurns] = useState([]);
  const active = useRef(null);
  const log = useRef(null);
  const composer = useRef(null);
  const last = turns.at(-1);
  const followUp = topics.find(item => item.id === last?.next);
  useEffect(() => () => active.current?.abort(), []);
  useEffect(() => { log.current.scrollTop = log.current.scrollHeight; }, [turns, visible]);

  function clear() {
    active.current?.abort();
    active.current = null;
    setDraft("");
    setTurns([]);
    composer.current?.focus();
  }

  async function ask(topic, retry) {
    if (active.current) return;
    const controller = new AbortController();
    active.current = controller;
    const previous = retry ? turns.slice(0, -1) : turns;
    // Keep submitted wording independent of the current UI language.
    const turn = { topic, question: retry?.question ?? topic.label[locale], language: retry?.language ?? locale, locale };
    setTurns([...previous, { ...turn, loading: true }]);
    try {
      const endpoint = education ? "/api/assistant/guide/questions" : guide ? "/api/assistant/guide/chat" : "/api/assistant/chat";
      const res = await authenticatedFetch(endpoint, {
        method: "POST", signal: controller.signal, headers: { "Content-Type": "application/json" },
        body: JSON.stringify(education ? {
          scenario: scenario.id, question: turn.question, locale, accepted: true,
          previous: previous.filter(item => item.educational).slice(-2).map(item => item.question),
        } : { scenario: scenario.id, topic: topic.id, locale, accepted: true,
          ...(gemini && { previous: previous.filter(turn => turn.text).slice(-3).map(turn => turn.topic.id) }),
        }),
      });
      if (controller.signal.aborted) return;
      if ([401, 403].includes(res.status)) return deny();
      if (!res.ok) turn.error = res.status === 429 ? t.limit : res.status === 504 ? t.timeout : t.unavailable;
      else {
        const result = await res.json();
        if (gemini && result.model !== "gemini") throw new Error();
        turn.text = result.text;
        if (gemini) turn.next = result.next;
        if (education) {
          turn.educational = result.kind === "education";
          turn.text = turn.educational ? result.text : result.kind === "emergency" ? t.emergency : t.decline;
          turn.source = turn.educational ? t.bot : t.safety;
          if (turn.educational) turn.department = result.department;
        } else if (guide) turn.source = result.model ? t.model : t.authored;
      }
    } catch {
      turn.error = t.unavailable;
    } finally {
      if (active.current === controller && !controller.signal.aborted) {
        active.current = null;
        setTurns([...previous, turn]);
      }
    }
  }

  return <><Card className="min-w-0 space-y-4 p-3 shadow-panel sm:p-6">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="text-xl font-semibold">{t.chat}</h2>
      <Button variant="ghost" className="text-sm text-muted-foreground" disabled={!turns.length && !draft} onClick={clear}>{t.clear}</Button>
    </div>
    {scenario.story && <p className="rounded-xl border-l-4 border-primary bg-secondary p-4 font-medium">{scenario.story[locale]}</p>}
    <div ref={log} role="log" tabIndex={0} aria-live="polite" aria-relevant="additions text" aria-label={t.chat}
      className="max-h-[clamp(14rem,44dvh,30rem)] space-y-6 overflow-y-auto rounded-xl border border-border bg-background p-3 text-[0.9375rem] leading-7 wrap-anywhere sm:p-5">
      {!turns.length && <p className="max-w-prose py-2 text-muted-foreground">{t.intro}</p>}
      {turns.map((turn, index) => <div key={index} className="space-y-3">
        <p className="ml-auto w-fit max-w-[92%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 whitespace-pre-wrap text-primary-foreground sm:max-w-[78%]">
          <span className="sr-only">{t.you} </span><span lang={turn.language}>{turn.question}</span>
        </p>
        <div className="w-fit max-w-full rounded-2xl rounded-bl-sm border border-border bg-card px-4 py-3 sm:max-w-[85%] lg:max-w-[72ch]">
          <strong lang={turn.source ? turn.locale : locale} className="mb-1 flex items-center gap-2 text-sm text-primary">
            {turn.source && !turn.educational && education && <ShieldAlert aria-hidden className="size-4 shrink-0" />}
            {turn.source || t.bot}
          </strong>
          {turn.loading ? <p role="status" className="flex items-center gap-2 text-muted-foreground">
            <LoaderCircle aria-hidden className="size-4 shrink-0 motion-safe:animate-spin" />{t.thinking}
          </p> : turn.error ? <>
            <p role="alert" lang={turn.locale} className="text-destructive">{turn.error}</p>
            {turn === last && <Button variant="outline" className="mt-2" onClick={() => ask(turn.topic, turn)}>
              <RotateCcw aria-hidden />{t.retry}
            </Button>}
          </> : <p lang={turn.locale} className="whitespace-pre-wrap">{turn.text}</p>}
        </div>
      </div>)}
    </div>
    {education && <form className="grid gap-2" onSubmit={event => {
      event.preventDefault();
      if (!draft.trim() || active.current) return;
      ask({ label: { [locale]: draft.trim() } });
      setDraft("");
      composer.current?.focus();
    }}>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={inputId} className="text-sm font-semibold">{t.ask}</label>
        <span aria-hidden className="text-xs text-muted-foreground tabular-nums">{draft.length}/360</span>
      </div>
      <div className="grid items-end gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
        <textarea ref={composer} id={inputId} rows={2} autoComplete="off" spellCheck={false} required maxLength={360} value={draft}
          onChange={event => setDraft(event.target.value)} aria-describedby={inputId + "-privacy"}
          onKeyDown={event => {
            if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              event.currentTarget.form.requestSubmit();
            }
          }}
          className="w-full min-w-0 scroll-mt-28 resize-y rounded-xl border border-input bg-card px-3 py-2 text-base leading-6 focus-visible:border-ring" />
        <Button type="submit" disabled={!!last?.loading || !draft.trim()} className="gap-2 sm:self-stretch">
          <Send aria-hidden />{t.send}
        </Button>
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground" id={inputId + "-privacy"}>{t.reminder}</p>
    </form>}
    <fieldset className="min-w-0 border-t border-border pt-3">
      <legend className="pr-3 text-sm font-semibold">{t.topics}</legend>
      <div className="flex flex-wrap gap-2">
        {followUp && <Button variant="default" className="h-auto max-w-full py-2 text-left whitespace-normal"
          onClick={() => ask(followUp)}>{t.followUp} · {followUp.label[locale]}</Button>}
        {topics.filter(item => item !== followUp).map(topic =>
        <Button variant="outline" className="h-auto max-w-full py-2 text-left whitespace-normal" key={topic.id}
          disabled={!!last?.loading} onClick={() => ask(topic)}>{topic.label[locale]}</Button>)}</div>
    </fieldset>
  </Card>
    {visible && education && last?.department && <DepartmentMatches key={last.department} department={last.department} t={t} locale={locale} />}
  </>;
}
