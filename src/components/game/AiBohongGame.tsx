"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import GameShell from "./GameShell";
import KantoiStamp from "./KantoiStamp";
import CaseComplete from "./CaseComplete";
import { RobotIcon } from "@/components/brand/CaseIcons";
import { aiLevels } from "@/data/aiBohong";
import { tr, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { POINTS } from "@/lib/scoring";
import { recordResult, syncResult } from "@/lib/progress";
import { showSyncToast } from "@/lib/syncToast";
import { celebrate } from "@/lib/celebrate";

// CASE 01: tap the step where Prof. Yakin made a mistake. One tap per level.
export default function AiBohongGame({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const level = aiLevels[index];
  const answered = picked !== null;
  const correct = picked === level?.wrongStep;

  async function handlePick(stepIndex: number) {
    if (answered) return;
    setPicked(stepIndex);

    const isRight = stepIndex === level.wrongStep;
    const levelKey = `ai:${level.id}`;
    recordResult(levelKey, isRight, POINTS.ai);

    if (isRight) {
      setScore(score + 1);
      celebrate();
      showSyncToast(await syncResult(levelKey, String(stepIndex)), ui);
    }
  }

  function handleNext() {
    if (index + 1 >= aiLevels.length) {
      setFinished(true);
    } else {
      setIndex(index + 1);
      setPicked(null);
    }
  }

  function handleRestart() {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  }

  return (
    <GameShell
      backHref={`/${locale}#cases`}
      backLabel={ui.common.back}
      title={ui.aiGame.title}
      subtitle={finished ? undefined : `${tr(level.topic, locale)} · ${level.level === "school" ? ui.aiGame.school : ui.aiGame.uni}`}
      current={finished ? aiLevels.length : index}
      total={aiLevels.length}
    >
      {finished ? (
        <CaseComplete ui={ui} homeHref={`/${locale}`} score={score} total={aiLevels.length} onRestart={handleRestart} />
      ) : (
        <div className="flex flex-col gap-4">
          {/* Prof. Yakin speaks */}
          <div className="flex gap-3 rounded-2xl border border-line bg-white p-4">
            <RobotIcon size={48} />
            <div>
              <p className="text-sm font-bold text-cyan">{ui.aiGame.tutor}</p>
              <p className="mt-1 text-[16px] leading-relaxed">“{tr(level.intro, locale)}”</p>
            </div>
          </div>

          <p className="text-sm font-bold text-body">{ui.aiGame.instruction}</p>

          <ol className="flex flex-col gap-2.5">
            {level.steps.map((step, stepIndex) => {
              const isWrongStep = stepIndex === level.wrongStep;
              let style = "border-line bg-white hover:border-cyan";
              if (answered && isWrongStep) style = "border-orange-dark border-2 bg-[#FFF1EB]";
              else if (answered && stepIndex === picked) style = "border-line bg-page opacity-70";
              else if (answered) style = "border-line bg-white opacity-80";

              return (
                <li key={stepIndex} className="relative">
                  <button
                    onClick={() => handlePick(stepIndex)}
                    disabled={answered}
                    className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left text-[16px] transition ${style}`}
                  >
                    <b className={answered && isWrongStep ? "text-orange-dark" : "text-muted"}>{stepIndex + 1}</b>
                    <span>{tr(step, locale)}</span>
                  </button>
                  {answered && isWrongStep && correct && <KantoiStamp className="absolute -top-3 right-3" />}
                </li>
              );
            })}
          </ol>

          {answered && (
            <div className={`flex flex-col gap-2 rounded-2xl border p-4 ${correct ? "border-[#ABEFC6] bg-leaf-soft" : "border-[#FECDCA] bg-danger-soft"}`}>
              <p className={`flex items-center gap-2 font-extrabold ${correct ? "text-leaf" : "text-danger"}`}>
                {correct ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
                {correct ? `${ui.common.correct} +${POINTS.ai} IQ` : `${ui.common.wrong} — ${ui.aiGame.whyWrong}`}
              </p>
              <p className="leading-relaxed">{tr(level.explanation, locale)}</p>
              <p className="text-lg font-extrabold text-leaf">✓ {tr(level.answer, locale)}</p>
              <p className="text-sm italic text-body">Prof. Yakin: “{tr(level.excuse, locale)}”</p>
            </div>
          )}

          {answered && (
            <button onClick={handleNext} className="self-end rounded-xl bg-cyan px-6 py-3.5 font-bold text-white hover:brightness-110">
              {index + 1 >= aiLevels.length ? ui.common.finish : ui.common.next} →
            </button>
          )}
        </div>
      )}
    </GameShell>
  );
}
