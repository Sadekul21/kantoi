"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { tr, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { getDailyQuestion } from "@/data/quick";
import { POINTS } from "@/lib/scoring";
import { recordResult, syncResult, useToday } from "@/lib/progress";
import { celebrate } from "@/lib/celebrate";

// The "Today's case" card: one quick scam-or-not question, same for everyone today.
export default function DailyCard({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const ui = getUI(locale);
  const dateKey = useToday();
  const [answer, setAnswer] = useState<"scam" | "safe" | null>(null);

  // Wait until the browser knows today's date (it can differ from the server's build day).
  if (!dateKey) {
    return <div className="h-80 animate-pulse rounded-3xl bg-white/20" />;
  }

  const question = getDailyQuestion(dateKey);

  const correct = answer !== null && (answer === "scam") === question.isScam;

  function handleAnswer(choice: "scam" | "safe") {
    if (answer || !dateKey) return;
    setAnswer(choice);
    const isRight = (choice === "scam") === question.isScam;
    const levelKey = `daily:${dateKey}`;
    recordResult(levelKey, isRight, POINTS.daily);
    syncResult(levelKey, choice);
    if (isRight) celebrate();
  }

  return (
    <div className={`flex flex-col gap-4 rounded-3xl border border-line bg-page p-5 text-ink ${compact ? "" : "sm:p-6"}`}>
      <div className="flex items-center justify-between">
        <span className="font-extrabold">{ui.home.dailyTitle}</span>
        <span className="rounded-full border border-line bg-white px-3 py-1 text-xs font-semibold text-muted">
          {ui.home.minute}
        </span>
      </div>

      <div className="rounded-2xl border border-line bg-white p-4">
        <p className="text-xs font-semibold text-muted">{tr(question.from, locale)}</p>
        <p className="mt-2 text-[15px] leading-relaxed">{tr(question.text, locale)}</p>
      </div>

      {answer === null ? (
        <>
          <p className="text-[15px] font-bold">{ui.family.isScam}</p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={() => handleAnswer("scam")}
              className="rounded-xl bg-orange-dark py-3.5 font-bold text-white transition hover:brightness-105"
            >
              {ui.family.yes}
            </button>
            <button
              onClick={() => handleAnswer("safe")}
              className="rounded-xl border-2 border-line bg-white py-3 font-bold transition hover:border-cyan"
            >
              {ui.family.no}
            </button>
          </div>
        </>
      ) : (
        <div className={`rounded-2xl p-4 ${correct ? "bg-leaf-soft" : "bg-danger-soft"}`}>
          <p className={`flex items-center gap-2 font-extrabold ${correct ? "text-leaf" : "text-danger"}`}>
            {correct ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
            {correct ? `${ui.common.correct} +${POINTS.daily} IQ` : ui.common.wrong}
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-body">{tr(question.why, locale)}</p>
        </div>
      )}
    </div>
  );
}
