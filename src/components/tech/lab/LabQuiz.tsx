"use client";

import { useState } from "react";
import { tr, type Locale } from "@/i18n/config";
import type { QuizQuestion } from "@/tech/missions";
import { getZoneUI } from "@/tech/zoneUi";
import FeedbackPanel from "./FeedbackPanel";

// 2–3 applied questions after the game. Answers are kept for the server check.
export default function LabQuiz({ locale, quiz, onDone }: { locale: Locale; quiz: QuizQuestion[]; onDone: (answers: number[]) => void }) {
  const ui = getZoneUI(locale);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const q = quiz[index];
  const last = index === quiz.length - 1;

  return (
    <div className="flex flex-col gap-4 rounded-[24px] border border-line bg-white p-5 sm:p-6">
      <p className="text-sm font-extrabold uppercase tracking-wide text-[#7C3AED]">
        {ui.quiz} · {ui.question} {index + 1}/{quiz.length}
      </p>
      <h2 className="font-display text-xl font-extrabold">{tr(q.prompt, locale)}</h2>
      {q.code && <pre className="overflow-x-auto rounded-xl bg-[#120A26] p-4 font-mono text-[14px] leading-relaxed text-[#DDD6FE]">{q.code}</pre>}
      <div className="flex flex-col gap-2" role="radiogroup">
        {q.options.map((option, i) => {
          const state = checked ? (i === q.answer ? "border-leaf bg-leaf-soft" : i === picked ? "border-danger bg-danger/10" : "border-line opacity-60") : picked === i ? "border-[#7C3AED] bg-[#F5F3FF]" : "border-line hover:border-[#A78BFA]";
          return (
            <button key={i} type="button" role="radio" aria-checked={picked === i} disabled={checked} onClick={() => setPicked(i)} className={`rounded-xl border-2 px-4 py-3 text-left font-semibold transition ${state}`}>
              {tr(option, locale)}
            </button>
          );
        })}
      </div>
      {checked && (
        <FeedbackPanel tone={picked === q.answer ? "good" : "bad"} title={picked === q.answer ? ui.correct : ui.wrong}>
          {tr(q.why, locale)}
        </FeedbackPanel>
      )}
      {!checked ? (
        <button type="button" disabled={picked === null} onClick={() => (setChecked(true), setAnswers([...answers, picked!]))} className="rounded-2xl bg-[#7C3AED] px-6 py-3.5 text-lg font-extrabold text-white shadow-[0_4px_0_#4C1D95] disabled:opacity-50">
          {ui.check}
        </button>
      ) : (
        <button
          type="button"
          autoFocus
          onClick={() => {
            if (last) onDone(answers);
            else {
              setIndex(index + 1);
              setPicked(null);
              setChecked(false);
            }
          }}
          className="rounded-2xl bg-orange px-6 py-3.5 text-lg font-extrabold text-white shadow-[0_4px_0_#C2410C]"
        >
          {last ? ui.results : ui.next}
        </button>
      )}
    </div>
  );
}
