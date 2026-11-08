"use client";

import { useState } from "react";
import { CheckCircle2, Link2, Paperclip, XCircle } from "lucide-react";
import { tr, type Locale } from "@/i18n/config";
import { gradeInbox, SIGNS, type EmailAnswer, type EmailResult, type Sign } from "@/tech/engine/phishing";
import { getGamesUI } from "@/tech/gamesUi";
import type { InboxGame as InboxConfig } from "@/tech/missions";
import FeedbackPanel from "./FeedbackPanel";

// A simulated inbox: inspect the sender, hover links, mark Safe/Phishing and pick the warning signs.
export default function InboxGame({ locale, game, cleared, onCleared }: { locale: Locale; game: InboxConfig; cleared: boolean; onCleared: (mistakes: number) => void }) {
  const ui = getGamesUI(locale);
  const [open, setOpen] = useState(game.emails[0].id);
  const [answers, setAnswers] = useState<Record<string, EmailAnswer>>({});
  const [hover, setHover] = useState<string | null>(null);
  const [results, setResults] = useState<EmailResult[] | null>(null);
  const [attempts, setAttempts] = useState(0);
  const email = game.emails.find((e) => e.id === open)!;
  const answer = answers[open] ?? { verdict: null, reasons: [] };
  const result = results?.find((r) => r.id === open);
  const done = game.emails.filter((e) => answers[e.id]?.verdict).length;
  const score = results?.filter((r) => r.correct).length ?? 0;
  const locked = cleared;

  function update(next: EmailAnswer) {
    if (locked) return;
    setAnswers({ ...answers, [open]: next });
    setResults(null);
  }

  function submit() {
    const graded = gradeInbox(game.emails, answers);
    setResults(graded);
    setAttempts(attempts + 1);
    const right = graded.filter((r) => r.correct).length;
    if (right >= game.pass) onCleared(attempts + (game.emails.length - right));
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="grid overflow-hidden rounded-[22px] border border-line bg-white md:grid-cols-[260px_1fr]">
        <ul className="max-h-[520px] overflow-y-auto border-b border-line md:border-b-0 md:border-r" aria-label={ui.inbox}>
          <li className="flex items-center justify-between bg-page px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-muted">
            <span>📥 {ui.inbox}</span>
            <span>
              {done}/{game.emails.length} {ui.answered}
            </span>
          </li>
          {game.emails.map((e) => {
            const a = answers[e.id];
            const r = results?.find((x) => x.id === e.id);
            return (
              <li key={e.id}>
                <button type="button" onClick={() => (setOpen(e.id), setHover(null))} aria-current={open === e.id} className={`flex w-full items-start gap-2 border-b border-line px-4 py-3 text-left transition ${open === e.id ? "bg-cyan-soft" : "hover:bg-page"}`}>
                  <span className="mt-0.5 shrink-0">{r ? r.correct ? <CheckCircle2 size={16} className="text-leaf" /> : <XCircle size={16} className="text-danger" /> : a?.verdict === "phishing" ? "🎣" : a?.verdict === "safe" ? "✅" : "✉️"}</span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-extrabold">{e.fromName}</span>
                    <span className="block truncate text-xs text-body">{e.subject}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <article className="flex min-w-0 flex-col">
          <header className="border-b border-line p-4">
            <h3 className="font-display text-lg font-extrabold leading-tight">{email.subject}</h3>
            <p className="mt-1 break-all text-sm">
              <span className="text-muted">{ui.from}: </span>
              <b>{email.fromName}</b> <span className="font-mono text-[13px] text-[#0F766E]">&lt;{email.fromAddress}&gt;</span>
            </p>
            <p className="text-xs text-muted">{email.time}</p>
          </header>
          <div className="flex flex-col gap-3 p-4 text-[15px] leading-relaxed">
            {email.body.map((p, i) => (
              <p key={i}>{tr(p, locale)}</p>
            ))}
            {email.links.map((link) => (
              <button
                key={link.href}
                type="button"
                onMouseEnter={() => setHover(link.href)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(link.href)}
                onBlur={() => setHover(null)}
                onClick={() => setHover(link.href)}
                className="self-start break-all rounded-lg bg-[#EFF6FF] px-3 py-1.5 text-left font-semibold text-[#1D4ED8] underline"
              >
                {link.text}
              </button>
            ))}
            {email.attachment && (
              <span className="flex items-center gap-2 self-start rounded-lg border border-line bg-page px-3 py-1.5 text-sm font-semibold">
                <Paperclip size={14} /> {ui.attachment}: {email.attachment}
              </span>
            )}
          </div>
          <div className="mt-auto border-t border-line bg-[#0B1F24] px-4 py-2 font-mono text-xs text-[#A7F3D0]" aria-live="polite">
            {hover ? (
              <span className="flex items-center gap-1.5 break-all">
                <Link2 size={13} className="shrink-0" /> {ui.realLink}: {hover}
              </span>
            ) : (
              <span className="text-white/60">{ui.hoverHint}</span>
            )}
          </div>
        </article>
      </div>

      <div className="rounded-[22px] border border-line bg-white p-4">
        <div className="grid grid-cols-2 gap-2">
          {(["safe", "phishing"] as const).map((v) => (
            <button key={v} type="button" disabled={locked} onClick={() => update({ verdict: v, reasons: v === "safe" ? [] : answer.reasons })} aria-pressed={answer.verdict === v} className={`rounded-xl border-2 px-4 py-3 font-extrabold transition ${answer.verdict === v ? (v === "safe" ? "border-leaf bg-leaf-soft" : "border-orange bg-[#FFF4EC]") : "border-line hover:bg-page"}`}>
              {v === "safe" ? ui.safe : ui.phishing}
            </button>
          ))}
        </div>
        {answer.verdict === "phishing" && (
          <fieldset className="mt-3">
            <legend className="mb-2 text-sm font-bold">{ui.whyPhish}</legend>
            <div className="flex flex-wrap gap-2">
              {SIGNS.map((s: Sign) => {
                const on = answer.reasons.includes(s);
                return (
                  <label key={s} className={`flex cursor-pointer items-center gap-2 rounded-xl border-2 px-3 py-2 text-sm font-semibold ${on ? "border-orange bg-[#FFF4EC]" : "border-line"}`}>
                    <input type="checkbox" checked={on} disabled={locked} onChange={() => update({ ...answer, reasons: on ? answer.reasons.filter((r) => r !== s) : [...answer.reasons, s] })} className="accent-[#FF6B2C]" />
                    {ui.signs[s]}
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}
        {result && (
          <div className="mt-3">
            <FeedbackPanel tone={result.correct ? "good" : "bad"} title={result.correct ? "✓" : email.phishing && answer.verdict === "phishing" ? ui.needReason : "✗"}>
              <p>{tr(email.explain, locale)}</p>
              {email.phishing && result.missed.length > 0 && (
                <ul className="mt-2 list-disc pl-5 text-sm">
                  {result.missed.map((s) => (
                    <li key={s}>
                      <b>
                        {ui.missedSigns}: {ui.signs[s]}
                      </b>{" "}
                      — {ui.signWhy[s]}
                    </li>
                  ))}
                </ul>
              )}
              {result.wrongReasons.length > 0 && (
                <p className="mt-2 text-sm">
                  <b>{ui.wrongSigns}:</b> {result.wrongReasons.map((s) => ui.signs[s]).join(", ")}
                </p>
              )}
            </FeedbackPanel>
          </div>
        )}
      </div>

      {results && (
        <FeedbackPanel tone={score >= game.pass ? "good" : "bad"} title={`${ui.score(score, game.emails.length)} · ${score >= game.pass ? ui.passed : ui.passNeed(game.pass)}`} />
      )}
      {!locked && (
        <button type="button" disabled={done < game.emails.length} onClick={submit} className="rounded-2xl bg-teal px-6 py-3.5 text-lg font-extrabold text-white disabled:opacity-50">
          {done < game.emails.length ? `${ui.answerAll} (${done}/${game.emails.length})` : ui.submitInbox}
        </button>
      )}
    </div>
  );
}
