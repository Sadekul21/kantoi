"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Clock, Lightbulb, XCircle } from "lucide-react";
import { tr, type Locale } from "@/i18n/config";
import { HARD_SECONDS, isCorrect, levels, makeRng, tierLevel, tierQuestion, type Level, type Question, type Tier, type Topic } from "@/math";
import { guideSteps } from "@/math/guides";
import { cheers, getMathUI, oops } from "@/math/ui";
import { accuracy, recordKey, savePractice, useMathProgress } from "@/math/store";
import { celebrate } from "@/lib/celebrate";
import AnswerBox from "./AnswerBox";
import TutorCard from "./TutorCard";
import TierTabs from "./TierTabs";

// A new random seed. Kept outside the component so render stays pure.
export const newSeed = () => Math.floor(Math.random() * 2 ** 31);
const pickLine = (lines: string[]) => lines[newSeed() % lines.length];

// Practice with three steps: Easy → Medium → Hard.
export default function PracticePanel({ locale, topic, classLevel }: { locale: Locale; topic: Topic; classLevel: Level }) {
  const [tier, setTier] = useState<Tier>("easy");
  return (
    <div className="flex flex-col gap-4">
      <TierTabs locale={locale} topic={topic} classLevel={classLevel} tier={tier} onChange={setTier} />
      <PracticeRound key={tier} locale={locale} topic={topic} classLevel={classLevel} tier={tier} />
    </div>
  );
}

type Checked = { correct: boolean; line: string; given: string; timedOut?: boolean };

function PracticeRound({ locale, topic, classLevel, tier }: { locale: Locale; topic: Topic; classLevel: Level; tier: Tier }) {
  const ui = getMathUI(locale);
  const progress = useMathProgress();
  const level = tierLevel(topic, classLevel, tier);
  const hard = tier === "hard";
  const [question, setQuestion] = useState<Question>(() => tierQuestion(topic, classLevel, tier, makeRng(newSeed())));
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState<Checked | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [count, setCount] = useState(0);
  const [left, setLeft] = useState(HARD_SECONDS);

  const record = progress?.practice[recordKey(topic.id, level)];
  const acc = accuracy(record);
  const hint = guideSteps(topic.id, locale);

  function check(value = answer, timedOut = false) {
    if (checked) return;
    if (!timedOut && !value.trim()) return;
    const correct = !timedOut && isCorrect(question, value);
    const saved = savePractice(topic.id, level, correct);
    if (correct && saved.streak > 0 && saved.streak % 5 === 0) celebrate();
    setChecked({ correct, line: timedOut ? ui.timeUpQ : pickLine(correct ? cheers[locale] : oops[locale]), given: value, timedOut });
  }

  function next() {
    setQuestion(tierQuestion(topic, classLevel, tier, makeRng(newSeed())));
    setAnswer("");
    setChecked(null);
    setShowHint(false);
    setLeft(HARD_SECONDS);
    setCount((n) => n + 1);
  }

  // Hard mode: a countdown for every question.
  useEffect(() => {
    if (!hard || checked) return;
    const timer = window.setTimeout(() => {
      if (left <= 1) check("", true);
      else setLeft(left - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hard, checked, left]);

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-3 gap-2 text-center">
        {[
          [ui.streak, `🔥 ${record?.streak ?? 0}`],
          [ui.accuracy, acc === null ? "—" : `${acc}%`],
          [ui.answered, String((record?.right ?? 0) + (record?.wrong ?? 0))],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-line bg-white px-2 py-3">
            <p className="font-display text-xl font-extrabold">{value}</p>
            <p className="text-xs font-bold text-muted">{label}</p>
          </div>
        ))}
      </div>

      <div key={count} className="flex flex-col gap-5 rounded-[24px] border border-line bg-white p-5 sm:p-7">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-extrabold uppercase tracking-wide text-muted">
            {ui[tier]} · {tr(levels[level].short, locale)}
          </p>
          {hard && !checked && (
            <span className={`flex items-center gap-1 rounded-full px-3 py-1 text-sm font-extrabold ${left <= 10 ? "bg-danger-soft text-danger" : "bg-berry-soft text-berry"}`} aria-live="polite">
              <Clock size={14} /> {left}
              {ui.secondsLeft}
            </span>
          )}
        </div>
        <AnswerBox
          locale={locale}
          question={question}
          value={answer}
          onChange={(value) => {
            setAnswer(value);
            if (question.kind === "choice") check(value);
          }}
          onSubmit={() => check()}
          locked={Boolean(checked)}
          reveal={Boolean(checked)}
        />

        {!checked && (
          <div className="flex flex-col gap-3 sm:flex-row">
            {question.kind !== "choice" && (
              <button
                type="button"
                onClick={() => check()}
                disabled={!answer.trim()}
                className="flex-1 rounded-2xl bg-orange px-6 py-3.5 text-lg font-extrabold text-white shadow-[0_4px_0_#C2410C] transition hover:brightness-105 disabled:opacity-50"
              >
                {ui.check}
              </button>
            )}
            {!hard && hint.length > 0 && (
              <button type="button" onClick={() => setShowHint((v) => !v)} aria-expanded={showHint} className="flex items-center justify-center gap-2 rounded-2xl border-2 border-sun bg-[#FFF8DC] px-5 py-3 font-extrabold text-ink">
                <Lightbulb size={18} /> {ui.hint}
              </button>
            )}
          </div>
        )}
        {showHint && !checked && (
          <ol className="flex flex-col gap-1.5 rounded-2xl bg-[#FFF8DC] p-4 text-[15px]">
            {hint.map((step, i) => (
              <li key={i} className="flex gap-2">
                <b>{i + 1}.</b> {step}
              </li>
            ))}
          </ol>
        )}

        {checked && (
          <div className="flex flex-col gap-4">
            <div className={`flex items-start gap-3 rounded-2xl p-4 ${checked.correct ? "bg-leaf-soft" : "bg-danger-soft"}`}>
              {checked.correct ? <CheckCircle2 className="shrink-0 text-leaf" /> : <XCircle className="shrink-0 text-danger" />}
              <div>
                <p className="font-display text-lg font-extrabold">
                  {checked.correct ? ui.correct : ui.wrong} <span className="font-sans text-base font-bold">{checked.line}</span>
                </p>
                {!checked.correct && (
                  <p className="font-semibold">
                    {ui.answerWas}: <b className="font-display text-lg">{question.answer}</b>
                  </p>
                )}
              </div>
            </div>

            <details open={!checked.correct} className="rounded-2xl bg-page p-4">
              <summary className="cursor-pointer font-bold">{ui.showSteps}</summary>
              <ol className="mt-2 flex flex-col gap-1 font-mono text-[15px]">
                {question.steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </details>

            {!checked.correct && !checked.timedOut && (
              <TutorCard
                locale={locale}
                request={{
                  mode: "wrong",
                  topic: topic.title.en,
                  level: levels[level].years.en,
                  question: { question: question.prompt.en, correct: question.answer, given: checked.given },
                  steps: question.steps,
                }}
              />
            )}

            <button
              type="button"
              onClick={next}
              autoFocus
              className="flex items-center justify-center gap-2 rounded-2xl bg-teal px-6 py-3.5 text-lg font-extrabold text-white transition hover:brightness-110"
            >
              {ui.next} <ArrowRight size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
