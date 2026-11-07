"use client";

import { useState } from "react";
import { CheckCircle2, ImageIcon, PlayCircle, Share2, XCircle } from "lucide-react";
import GameShell from "./GameShell";
import CaseComplete from "./CaseComplete";
import LevelPicker from "./LevelPicker";
import KantoiStamp from "./KantoiStamp";
import { faktaPosts } from "@/data/faktaAuta";
import { tr, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { POINTS } from "@/lib/scoring";
import { recordResult, syncResult, useProgress } from "@/lib/progress";
import { showSyncToast } from "@/lib/syncToast";
import { celebrate } from "@/lib/celebrate";

// CASE 03: decide whether a viral post is true (Fakta) or fake (Auta).
export default function FaktaAutaGame({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<"fakta" | "auta" | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [started, setStarted] = useState(false);
  const progress = useProgress();

  const post = faktaPosts[index];
  const answered = choice !== null;
  const correct = answered && (choice === "fakta") === post.isTrue;

  async function handleChoose(value: "fakta" | "auta") {
    if (answered) return;
    setChoice(value);
    const isRight = (value === "fakta") === post.isTrue;
    const levelKey = `fakta:${post.id}`;
    recordResult(levelKey, isRight, POINTS.fakta);
    if (isRight) {
      setScore(score + 1);
      celebrate();
      showSyncToast(await syncResult(levelKey, value), ui);
    }
  }

  function handleNext() {
    if (index + 1 >= faktaPosts.length) {
      setFinished(true);
      return;
    }
    setIndex(index + 1);
    setChoice(null);
  }

  function handleRestart() {
    setIndex(0);
    setChoice(null);
    setScore(0);
    setFinished(false);
  }

  if (!started) {
    const short = (text: string) => (text.length > 70 ? `${text.slice(0, 68)}…` : text);
    return (
      <LevelPicker
        locale={locale}
        title={ui.faktaGame.title}
        backHref={`/${locale}#cases`}
        items={faktaPosts.map((item) => ({
          id: item.id,
          label: short(tr(item.text, locale)),
          note: tr(item.source, locale),
          done: Boolean(progress?.completed.includes(`fakta:${item.id}`)),
        }))}
        onPick={(picked) => {
          setIndex(picked);
          setStarted(true);
        }}
      />
    );
  }

  return (
    <GameShell
      backHref={`/${locale}#cases`}
      backLabel={ui.common.back}
      title={ui.faktaGame.title}
      subtitle={finished ? undefined : ui.faktaGame.instruction}
      current={finished ? faktaPosts.length : index}
      total={faktaPosts.length}
    >
      {finished ? (
        <CaseComplete ui={ui} homeHref={`/${locale}`} score={score} total={faktaPosts.length} onRestart={handleRestart} />
      ) : (
        <div className="flex flex-col gap-4">
          {/* The viral post */}
          <article className="relative overflow-hidden rounded-3xl border border-line bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <span className="h-10 w-10 rounded-full bg-berry-soft" />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold">{tr(post.source, locale)}</p>
                <p className="flex items-center gap-1 text-xs text-muted">
                  <Share2 size={12} /> {ui.faktaGame.shared} {post.shares.toLocaleString()} {ui.faktaGame.times}
                </p>
              </div>
            </div>
            {post.kind !== "text" && (
              <div className="flex h-44 items-center justify-center bg-gradient-to-br from-[#CBD5E1] to-[#94A3B8] text-white">
                {post.kind === "video" ? <PlayCircle size={64} strokeWidth={1.5} /> : <ImageIcon size={64} strokeWidth={1.5} />}
              </div>
            )}
            <p className="px-4 py-4 text-[17px] font-semibold leading-relaxed">{tr(post.text, locale)}</p>
            {answered && correct && !post.isTrue && <KantoiStamp className="absolute right-4 top-16 text-2xl" />}
          </article>

          {!answered ? (
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => handleChoose("fakta")} className="rounded-2xl border-2 border-line bg-white py-4 text-lg font-extrabold hover:border-leaf">
                ✓ {ui.faktaGame.fakta}
              </button>
              <button onClick={() => handleChoose("auta")} className="rounded-2xl bg-berry py-4 text-lg font-extrabold text-white hover:brightness-110">
                ✗ {ui.faktaGame.auta}
              </button>
            </div>
          ) : (
            <div className={`flex flex-col gap-3 rounded-2xl border p-4 ${correct ? "border-[#ABEFC6] bg-leaf-soft" : "border-[#FECDCA] bg-danger-soft"}`}>
              <p className={`flex items-center gap-2 font-extrabold ${correct ? "text-leaf" : "text-danger"}`}>
                {correct ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
                {correct ? `${ui.common.correct} +${POINTS.fakta} IQ` : ui.common.wrong}
                <span className="ml-auto rounded-full bg-white px-3 py-1 text-sm text-ink">
                  {post.isTrue ? ui.faktaGame.fakta : ui.faktaGame.auta}
                </span>
              </p>
              <p className="text-sm font-bold text-body">{ui.faktaGame.clues}</p>
              <ul className="flex flex-col gap-2">
                {post.clues.map((clue, clueIndex) => (
                  <li key={clueIndex} className="flex gap-2 rounded-xl bg-white px-3.5 py-2.5 text-[15px]">
                    <span>🔍</span>
                    {tr(clue, locale)}
                  </li>
                ))}
              </ul>
              <button onClick={handleNext} className="self-end rounded-xl bg-cyan px-6 py-3.5 font-bold text-white">
                {index + 1 >= faktaPosts.length ? ui.common.finish : ui.common.next} →
              </button>
            </div>
          )}
        </div>
      )}
    </GameShell>
  );
}
