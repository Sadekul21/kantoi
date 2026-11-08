"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, CheckCircle2, ChevronLeft, ChevronRight, Circle, Heart, Lightbulb, Pause, Play, RotateCcw, Star, XCircle } from "lucide-react";
import Mascot from "@/components/brand/Mascot";
import { tr, type Locale } from "@/i18n/config";
import { localStore } from "@/tech/engine/progress";
import { noteAttempt, savedStars } from "@/tech/store";
import Celebration from "../Celebration";
import { runQuest, type QuestRun } from "@/tech/quest/engine";
import { questLevels } from "@/tech/quest/levels";
import type { Goal, QuestLevel } from "@/tech/quest/types";
import { getQuestUI } from "@/tech/quest/ui";
import { useTechProgress } from "@/tech/store";
import { getZone } from "@/tech/zones";
import CodeEditor from "./CodeEditor";
import QuestScene from "./QuestScene";

const HINT_COST = 5;

function goalLabel(ui: ReturnType<typeof getQuestUI>, g: Goal) {
  if (g.type === "lines") return ui.goalText.lines(g.max);
  if (g.type === "use") return ui.goalText.use[g.construct];
  return ui.goalText[g.type];
}

// One Code Quest level: dialog + world + playback on the left, goals + code on the right.
export default function QuestPlayer({ locale, levelId }: { locale: Locale; levelId: string }) {
  const ui = getQuestUI(locale);
  const level = questLevels.find((l) => l.id === levelId) as QuestLevel;
  const guide = getZone(level.zone)!.guide;
  const progress = useTechProgress();
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const [code, setCode] = useState(level.starter);
  const [run, setRun] = useState<QuestRun | null>(null);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [line, setLine] = useState(0); // dialog line
  const [showEx, setShowEx] = useState(false);
  const [hints, setHints] = useState(0);
  const [fails, setFails] = useState(0);
  const [result, setResult] = useState<{ stars: number; gained: number; coins: number; verified: boolean } | null>(null);
  const finished = run !== null && !playing && idx >= Math.max(0, run.frames.length - 1);
  const next = questLevels.find((l) => l.order === level.order + 1);
  const prevLevel = questLevels.find((l) => l.order === level.order - 1);
  const notReady = Boolean(prevLevel && progress && !progress.done[prevLevel.id]);

  const idle = useMemo(() => runQuest(level, "").frames[0], [level]);
  const frame = run && run.frames.length ? run.frames[Math.min(idx, run.frames.length - 1)] : idle;
  const goals = run && finished ? run.goals : level.goals.map((goal) => ({ goal, done: false }));

  useEffect(() => {
    if (!playing || !run) return;
    const timer = window.setTimeout(() => {
      if (idx < run.frames.length - 1) setIdx(idx + 1);
      else setPlaying(false);
    }, 320 / speed);
    return () => window.clearTimeout(timer);
  }, [playing, idx, run, speed]);

  // When a winning run finishes playing, save progress once.
  const savedFor = useRef<QuestRun | null>(null);
  useEffect(() => {
    if (!finished || !run || run.outcome !== "win" || savedFor.current === run) return;
    savedFor.current = run;
    const stars = hints === 0 && fails === 0 ? 3 : hints <= 1 && fails <= 2 ? 2 : 1;
    const xp = Math.max(Math.round(level.xp / 2), level.xp - hints * HINT_COST);
    const coins = Math.max(0, stars - savedStars(level.id)) * 10;
    const gained = localStore.complete(level.id, { stars, xp, points: level.points });
    const timer = window.setTimeout(() => setResult({ stars, gained, coins, verified: false }), 350);
    fetch("/api/techcity/score", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ missionId: level.id, answers: [], code }) })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => data?.saved && setResult((r) => (r ? { ...r, verified: true } : r)))
      .catch(() => {});
    return () => window.clearTimeout(timer);
  }, [finished, run, hints, fails, level, code]);

  function start() {
    noteAttempt(level.id);
    const r = runQuest(level, code);
    setRun(r);
    setIdx(0);
    setResult(null);
    setPlaying(r.frames.length > 1);
    if (r.outcome !== "win") setFails((f) => f + 1);
  }

  function edit(v: string) {
    setCode(v);
    if (run) {
      setRun(null);
      setPlaying(false);
      setIdx(0);
    }
  }

  function insert(snippet: string) {
    const el = editorRef.current;
    const at = el ? el.selectionStart : code.length;
    const before = code.slice(0, at);
    const lineStart = before.lastIndexOf("\n") + 1;
    const indent = before.slice(lineStart).match(/^\s*/)?.[0] ?? "";
    const onEmpty = before.slice(lineStart).trim() === "";
    const text = onEmpty ? snippet : `\n${indent}${snippet}`;
    edit(code.slice(0, at) + text + code.slice(at));
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(at + text.length, at + text.length);
    });
  }

  const err = run?.error;
  const errorLine = finished && err ? err.line : undefined;
  const failMessage = finished && run && run.outcome !== "win" ? (err ? ui.errors[err.code](err.detail) : ui.unfinished) : null;

  return (
    <div className="mx-auto max-w-7xl px-3 pb-16 pt-4 sm:px-4">
      {/* top bar */}
      <div className="mb-3 flex flex-wrap items-center gap-2 rounded-2xl border-2 border-[#3B2A1A] bg-gradient-to-r from-[#2A1B10] to-[#4A3423] px-3 py-2 text-[#FDE68A] shadow-lg">
        <Link href={`/${locale}/tech/quest`} className="flex items-center gap-1 rounded-lg bg-black/25 px-3 py-1.5 text-sm font-extrabold hover:bg-black/40">
          <ArrowLeft size={16} /> {ui.backToMap}
        </Link>
        <span className="font-display text-lg font-extrabold tracking-wide text-white">
          {level.emoji} {ui.level} {level.order}: {tr(level.title, locale)}
        </span>
        <span className="rounded-full bg-black/25 px-3 py-1 text-xs font-bold">
          {ui.concept}: {tr(level.concept, locale)}
        </span>
        <span className="ml-auto font-display font-extrabold text-[#FFD23F]">+{level.xp} XP</span>
      </div>
      {notReady && prevLevel && (
        <p className="mb-3 rounded-xl bg-[#FFF4EC] px-4 py-2 text-sm font-semibold text-orange-dark">
          🔒 {ui.locked}:{" "}
          <Link href={`/${locale}/tech/quest/${prevLevel.id}`} className="underline">
            {ui.level} {prevLevel.order} · {tr(prevLevel.title, locale)}
          </Link>
        </p>
      )}

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_440px]">
        {/* WORLD */}
        <section className="flex flex-col overflow-hidden rounded-[20px] border-4 border-[#3B2A1A] bg-[#2A1B10] shadow-xl">
          <div className="flex items-start gap-3 border-b-4 border-[#3B2A1A] bg-[#FFFBEB] p-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-[#F59E0B] bg-white text-2xl" aria-hidden="true">
              {guide.emoji}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-extrabold text-[#B45309]">{guide.name}</p>
              <p className="text-[15px] font-semibold leading-snug text-ink">{tr(level.dialog[line], locale)}</p>
              <button type="button" onClick={() => setShowEx(!showEx)} aria-expanded={showEx} className="mt-1 text-xs font-extrabold text-[#B45309] underline">
                {showEx ? ui.hideExample : ui.showExample}
              </button>
              {showEx && (
                <div className="mt-2 overflow-hidden rounded-xl border border-[#F59E0B]/50">
                  <pre className="overflow-x-auto bg-[#0D1117] p-3 font-mono text-[12.5px] leading-relaxed text-[#E6EDF3]">{level.example.code}</pre>
                  <p className="bg-white px-3 py-2 text-xs text-body">{tr(level.example.note, locale)}</p>
                </div>
              )}
            </div>
            <div className="flex shrink-0 gap-1 self-end">
              <button type="button" aria-label={ui.back} disabled={line === 0} onClick={() => setLine(line - 1)} className="rounded-full bg-[#F59E0B] p-1 text-white disabled:opacity-30">
                <ChevronLeft size={16} />
              </button>
              <button type="button" aria-label={ui.next} disabled={line >= level.dialog.length - 1} onClick={() => setLine(line + 1)} className="rounded-full bg-[#F59E0B] p-1 text-white disabled:opacity-30">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
          <div className="relative flex flex-1 items-center justify-center bg-[#5E9E52] p-2">
            <QuestScene level={level} frame={frame} agent={progress?.agent} />
            <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-xs font-extrabold text-white">
              <Heart size={13} className="fill-[#F43F5E] text-[#F43F5E]" /> {frame.hero.hp}/{level.heroHp}
            </span>
          </div>
          <div className="flex items-center gap-2 bg-[#1C130B] px-3 py-2 text-white">
            <button type="button" aria-label={playing ? "pause" : "play"} disabled={!run || run.frames.length < 2} onClick={() => (idx >= (run?.frames.length ?? 1) - 1 ? (setIdx(0), setPlaying(true)) : setPlaying(!playing))} className="rounded-lg p-1.5 hover:bg-white/10 disabled:opacity-30">
              {playing ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <input type="range" aria-label="timeline" min={0} max={Math.max(0, (run?.frames.length ?? 1) - 1)} value={idx} disabled={!run} onChange={(e) => (setPlaying(false), setIdx(Number(e.target.value)))} className="flex-1 accent-[#FFD23F]" />
            <span className="text-xs font-bold text-white/60">{ui.speed}</span>
            {[1, 2, 4].map((s) => (
              <button key={s} type="button" aria-pressed={speed === s} onClick={() => setSpeed(s)} className={`rounded-md px-1.5 py-0.5 text-xs font-extrabold ${speed === s ? "bg-[#FFD23F] text-ink" : "bg-white/10"}`}>
                {s}×
              </button>
            ))}
          </div>
          {failMessage && (
            <div role="alert" className="flex items-start gap-3 bg-[#7F1D1D] px-4 py-3 text-white">
              <Mascot size={44} mood="oops" className="h-auto w-10 shrink-0" />
              <div>
                <p className="font-extrabold">{ui.failTitle}</p>
                <p className="text-sm">
                  {failMessage} {errorLine ? ui.fixLine(errorLine) : ""}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* CODE */}
        <section className="flex flex-col overflow-hidden rounded-[20px] border-4 border-[#3B2A1A] bg-[#161B22] shadow-xl">
          <div className="bg-[#1C130B] px-4 py-2.5 text-white">
            <p className="mb-1 font-display text-sm font-extrabold uppercase tracking-wider text-[#FFD23F]">{ui.goals}</p>
            <ul className="flex flex-col gap-1 text-sm">
              {goals.map((g, i) => (
                <li key={i} className="flex items-center gap-2">
                  {g.done ? <CheckCircle2 size={16} className="text-[#4ADE80]" /> : finished && run ? <XCircle size={16} className="text-[#F87171]" /> : <Circle size={16} className="text-white/40" />}
                  <span className={g.done ? "text-[#4ADE80]" : ""}>{goalLabel(ui, g.goal)}</span>
                </li>
              ))}
            </ul>
          </div>
          <CodeEditor ref={editorRef} value={code} onChange={edit} activeLine={playing ? frame.line : undefined} errorLine={errorLine} readOnly={playing} label={ui.editorLabel} />
          <div className="border-t border-white/10 bg-[#161B22] p-3">
            <p className="mb-1.5 text-xs font-extrabold uppercase tracking-wide text-white/50">{ui.methods}</p>
            <div className="flex flex-wrap gap-1.5">
              {level.methods.map((m) => (
                <button key={m} type="button" title={ui.docs[m]} onClick={() => insert(ui.snippets[m])} disabled={playing} className="rounded-md border border-[#30363D] bg-[#21262D] px-2 py-1 font-mono text-[12px] font-bold text-[#79C0FF] hover:border-[#58A6FF] disabled:opacity-40">
                  {m}()
                </button>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={start} disabled={playing} className="flex-1 rounded-xl border-b-4 border-[#0F766E] bg-[#2DD4BF] py-3 font-display text-xl font-extrabold tracking-widest text-[#042F2E] hover:brightness-110 disabled:opacity-60">
                {playing ? ui.running : ui.run}
              </button>
              <button type="button" aria-label={ui.reset} title={ui.reset} onClick={() => edit(level.starter)} disabled={playing} className="rounded-xl border border-[#30363D] px-3 text-white hover:bg-white/10 disabled:opacity-40">
                <RotateCcw size={18} />
              </button>
            </div>
            <div className="mt-3">
              {level.hints.slice(0, hints).map((h, i) => (
                <p key={i} className="mb-1.5 flex gap-2 rounded-lg bg-[#3B2F0B] p-2 text-[13px] text-[#FDE68A]">
                  <Lightbulb size={14} className="mt-0.5 shrink-0" /> {tr(h, locale)}
                </p>
              ))}
              {hints < level.hints.length ? (
                <button type="button" onClick={() => setHints(hints + 1)} className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#FFD23F]/50 py-1.5 text-sm font-bold text-[#FFD23F] hover:bg-[#FFD23F]/10">
                  <Lightbulb size={15} /> {ui.hint} {hints + 1}/{level.hints.length} <span className="text-[#FCA5A5]">{ui.hintCost}</span>
                </button>
              ) : (
                <p className="text-center text-xs text-white/40">{ui.noMoreHints}</p>
              )}
            </div>
          </div>
        </section>
      </div>

      {result && (
        <div role="dialog" aria-modal="true" aria-label={ui.victory} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="quest-pop relative w-full max-w-md overflow-hidden rounded-[28px] border-4 border-[#F59E0B] bg-gradient-to-b from-[#FFFBEB] to-white p-6 text-center shadow-2xl">
            <Celebration xp={result.gained} coins={result.coins} accent="#B45309" />
            <p className="font-display text-4xl font-extrabold text-[#B45309]">🏆 {ui.victory}</p>
            <p className="mt-1 font-bold text-body">
              {level.emoji} {tr(level.title, locale)} · {ui.linesUsed(run?.lines ?? 0)}
            </p>
            <div className="my-4 flex justify-center gap-1">
              {[1, 2, 3].map((n) => (
                <Star key={n} size={44} className={n <= result.stars ? "fill-sun text-sun" : "text-line"} />
              ))}
            </div>
            <p className="font-display text-2xl font-extrabold text-[#7C3AED]">
              +{result.gained} {ui.xpEarned}
            </p>
            {result.gained === 0 && <p className="text-sm text-body">{ui.alreadyEarned}</p>}
            {result.verified && <p className="mt-1 text-sm font-bold text-leaf">✓ {ui.verified}</p>}
            {!next && <p className="mt-2 font-bold text-leaf">{ui.allClear}</p>}
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <button type="button" onClick={() => (setResult(null), setRun(null), setIdx(0))} className="rounded-xl border-2 border-line px-4 py-2.5 font-extrabold hover:bg-page">
                {ui.replay}
              </button>
              <Link href={`/${locale}/tech/quest`} className="rounded-xl border-2 border-line px-4 py-2.5 font-extrabold hover:bg-page">
                {ui.backToMap}
              </Link>
              {next && (
                <Link href={`/${locale}/tech/quest/${next.id}`} className="rounded-xl bg-orange px-4 py-2.5 font-extrabold text-white shadow-[0_4px_0_#C2410C]">
                  {ui.nextLevel}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
