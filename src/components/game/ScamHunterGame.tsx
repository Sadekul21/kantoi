"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Flag, XCircle } from "lucide-react";
import GameShell from "./GameShell";
import CaseComplete from "./CaseComplete";
import LevelPicker from "./LevelPicker";
import { actionLabels, scamLevels, type ScamAction } from "@/data/scamHunter";
import { tr, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { POINTS } from "@/lib/scoring";
import { recordResult, syncResult, useProgress } from "@/lib/progress";
import { showSyncToast } from "@/lib/syncToast";
import { celebrate } from "@/lib/celebrate";

// CASE 02: tap the red flags inside a pretend chat, then decide what to do.
export default function ScamHunterGame({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const [index, setIndex] = useState(0);
  const [found, setFound] = useState<string[]>([]);
  const [shake, setShake] = useState<string | null>(null);
  const [action, setAction] = useState<ScamAction | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [started, setStarted] = useState(false);
  const progress = useProgress();

  const level = scamLevels[index];

  // Every flagged part gets an id like "1-2" (message 1, part 2).
  const allFlags = level
    ? level.messages.flatMap((parts, m) => parts.map((part, p) => (part.flag ? `${m}-${p}` : null)).filter(Boolean) as string[])
    : [];
  const decided = action !== null;
  const correct = decided && level.correctActions.includes(action);

  function handleTapPart(id: string, isFlag: boolean) {
    if (decided) return;
    if (isFlag && !found.includes(id)) {
      setFound([...found, id]);
    } else if (!isFlag) {
      setShake(id);
      setTimeout(() => setShake(null), 400);
    }
  }

  async function handleDecide(choice: ScamAction) {
    if (decided) return;
    setAction(choice);
    const isRight = level.correctActions.includes(choice);
    const levelKey = `scam:${level.id}`;
    recordResult(levelKey, isRight, POINTS.scam);
    if (isRight) {
      setScore(score + 1);
      celebrate();
      showSyncToast(await syncResult(levelKey, choice), ui);
    }
  }

  function handleNext() {
    if (index + 1 >= scamLevels.length) {
      setFinished(true);
      return;
    }
    setIndex(index + 1);
    setFound([]);
    setAction(null);
  }

  function handleRestart() {
    setIndex(0);
    setFound([]);
    setAction(null);
    setScore(0);
    setFinished(false);
  }

  const bossLink = (
    <Link
      href={`/${locale}/boss`}
      className="w-full rounded-xl border-2 border-orange-dark bg-orange-soft px-5 py-3.5 text-center font-extrabold text-[#9A3412]"
    >
      {ui.scamGame.bossCta} →
    </Link>
  );

  // Scam Hunter level ids match the Scam Library, except these two.
  const libraryIds: Record<string, string> = { police: "macau", crypto: "investment" };

  if (!started) {
    return (
      <LevelPicker
        locale={locale}
        title={ui.scamGame.title}
        backHref={`/${locale}#cases`}
        bossHref={`/${locale}/boss`}
        items={scamLevels.map((item) => ({
          id: item.id,
          label: tr(item.type, locale),
          note: `${item.app} · ${tr(item.sender, locale)}`,
          done: Boolean(progress?.completed.includes(`scam:${item.id}`)),
          libraryId: libraryIds[item.id] ?? item.id,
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
      title={ui.scamGame.title}
      subtitle={finished ? undefined : tr(level.type, locale)}
      current={finished ? scamLevels.length : index}
      total={scamLevels.length}
    >
      {finished ? (
        <CaseComplete ui={ui} homeHref={`/${locale}`} score={score} total={scamLevels.length} onRestart={handleRestart} extra={bossLink} />
      ) : (
        <div className="flex flex-col gap-4">
          {/* Pretend phone */}
          <div className="overflow-hidden rounded-[28px] border-[10px] border-ink bg-[#13142A] shadow-xl">
            <div className="flex items-center gap-3 bg-teal px-4 py-3 text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2E5960] text-sm font-bold">
                {tr(level.sender, locale).replace(/[^A-Za-z一-鿿]/g, "").slice(0, 2).toUpperCase() || "?"}
              </span>
              <div className="min-w-0">
                <p className="truncate font-semibold">{tr(level.sender, locale)}</p>
                <p className="truncate text-xs text-[#B9D3D7]">
                  {level.app} · {tr(level.senderNote, locale)}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-2.5 bg-[#F0F2F5] p-4">
              {level.messages.map((parts, m) => (
                <div key={m} className="max-w-[88%] self-start rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 text-[15px] leading-relaxed shadow-sm">
                  {parts.map((part, p) => {
                    const id = `${m}-${p}`;
                    const isFlag = Boolean(part.flag);
                    const isFound = found.includes(id);
                    const reveal = decided && isFlag && !isFound;
                    return (
                      // A span (not a button) so the text wraps naturally inside the chat bubble.
                      <motion.span
                        key={id}
                        role="button"
                        tabIndex={decided ? -1 : 0}
                        onClick={() => handleTapPart(id, isFlag)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            handleTapPart(id, isFlag);
                          }
                        }}
                        animate={shake === id ? { x: [0, -4, 4, -3, 3, 0] } : {}}
                        transition={{ duration: 0.35 }}
                        className={`cursor-pointer rounded px-0.5 transition [box-decoration-break:clone] ${
                          isFound
                            ? "bg-[#FDE2E1] font-semibold text-danger underline decoration-danger decoration-2 underline-offset-2"
                            : reveal
                              ? "bg-sun/40 font-semibold"
                              : "hover:bg-cyan-soft"
                        }`}
                      >
                        {tr(part.text, locale)}
                      </motion.span>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-bold text-body">{ui.scamGame.instruction}</p>
            <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-danger-soft px-3 py-1.5 text-sm font-bold text-danger">
              <Flag size={15} /> {found.length}/{allFlags.length}
            </span>
          </div>

          {found.length > 0 && (
            <ul className="flex flex-col gap-2">
              {found.map((id) => {
                const [m, p] = id.split("-").map(Number);
                const flag = level.messages[m][p].flag;
                return (
                  <li key={id} className="flex gap-2 rounded-xl bg-white px-3.5 py-2.5 text-sm">
                    <span className="text-danger">🚩</span>
                    <span>
                      <b>“{tr(level.messages[m][p].text, locale)}”</b> — {flag && tr(flag, locale)}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}

          {!decided ? (
            <div className="rounded-2xl border border-line bg-white p-4">
              <p className="font-bold">{ui.scamGame.decide}</p>
              {found.length < allFlags.length && <p className="mt-1 text-sm text-muted">{ui.scamGame.findAll}</p>}
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {(Object.keys(actionLabels) as ScamAction[]).map((key) => (
                  <button
                    key={key}
                    onClick={() => handleDecide(key)}
                    className={`rounded-xl px-3 py-3.5 font-bold transition ${
                      key === "reply" ? "border-2 border-line hover:border-danger" : "bg-teal text-white hover:brightness-125"
                    }`}
                  >
                    {tr(actionLabels[key], locale)}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className={`flex flex-col gap-2 rounded-2xl border p-4 ${correct ? "border-[#ABEFC6] bg-leaf-soft" : "border-[#FECDCA] bg-danger-soft"}`}>
              <p className={`flex items-center gap-2 font-extrabold ${correct ? "text-leaf" : "text-danger"}`}>
                {correct ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
                {correct ? `${ui.common.correct} +${POINTS.scam} IQ` : ui.common.wrong}
              </p>
              <p className="leading-relaxed">{tr(level.explanation, locale)}</p>
              {found.length < allFlags.length && (
                <p className="text-sm font-semibold text-[#92400E]">
                  {ui.scamGame.missed}: {allFlags.length - found.length}
                </p>
              )}
              <button onClick={handleNext} className="mt-1 self-end rounded-xl bg-cyan px-6 py-3.5 font-bold text-white">
                {index + 1 >= scamLevels.length ? ui.common.finish : ui.common.next} →
              </button>
            </div>
          )}
        </div>
      )}
    </GameShell>
  );
}
