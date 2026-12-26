import { useEffect, useId, useRef, useState } from "react";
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
  const last = turns.at(-1);
  const followUp = topics.find(item => item.id === last?.next);
  useEffect(() => () => active.current?.abort(), []);
  useEffect(() => { log.current.scrollTop = log.current.scrollHeight; }, [turns, visible]);

  function clear() {
    active.current?.abort();
    active.current = null;
    setDraft("");
    setTurns([]);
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

  return <><Card className="space-y-5 shadow-panel">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="text-xl font-semibold">{t.chat}</h2>
      <Button variant="outline" disabled={!turns.length && !draft} onClick={clear}>{t.clear}</Button>
    </div>
    {scenario.story && <p className="rounded-xl border-l-4 border-primary bg-secondary p-4 font-medium">{scenario.story[locale]}</p>}
    <div ref={log} role="log" aria-label={t.chat} className="max-h-80 wrap-anywhere space-y-4 overflow-y-auto rounded-xl bg-background p-4 text-sm leading-relaxed">
      {!turns.length && <p className="text-muted-foreground">{t.intro}</p>}
      {turns.map((turn, index) => <div key={index} className="space-y-3">
        <p className="ml-auto w-fit max-w-[90%] rounded-xl rounded-br-sm bg-primary px-4 py-3 text-primary-foreground">
          <span className="sr-only">{t.you} </span><span lang={turn.language}>{turn.question}</span></p>
        <div className="max-w-[95%] rounded-xl rounded-bl-sm bg-muted p-4 md:max-w-[80%]">
          <strong className="mb-1 block">{turn.source || t.bot}</strong>
          {turn.loading ? <p role="status" className="motion-safe:animate-pulse">{t.thinking}</p> :
            turn.error ? <><p role="alert">{turn.error}</p>
              {turn === last && <Button variant="outline" className="mt-2" onClick={() => ask(turn.topic, turn)}>{t.retry}</Button>}</> :
              <p lang={turn.locale}>{turn.text}</p>}
        </div>
      </div>)}
    </div>
    {education && <form className="grid gap-2" onSubmit={event => {
      event.preventDefault();
      if (!draft.trim() || active.current) return;
      ask({ label: { [locale]: draft.trim() } });
      setDraft("");
    }}>
      <label htmlFor={inputId} className="font-semibold">{t.ask}</label>
      <input id={inputId} autoComplete="off" spellCheck={false} required maxLength={360} value={draft}
        onChange={event => setDraft(event.target.value)} aria-describedby={inputId + "-privacy"}
        className="min-h-12 min-w-0 rounded-xl border border-input bg-background px-3 text-foreground" />
      <p className="text-sm text-muted-foreground" id={inputId + "-privacy"}>{t.reminder}</p>
      <Button type="submit" disabled={!!last?.loading || !draft.trim()} className="w-fit">{t.send}</Button>
    </form>}
    <fieldset className="min-w-0 border-t pt-4">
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
