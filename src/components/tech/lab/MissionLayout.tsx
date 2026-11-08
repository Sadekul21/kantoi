"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { ArrowLeft, Lock } from "lucide-react";
import { tr, type Locale } from "@/i18n/config";
import { getMission, passMark, tiers } from "@/tech";
import { curriculum } from "@/tech/curriculum";
import { localStore } from "@/tech/engine/progress";
import { getGamesUI } from "@/tech/gamesUi";
import { HINT_COST, QUIZ_COST, quizScore, type LabMission, type LabStep } from "@/tech/missions";
import { useTechProgress, noteAttempt } from "@/tech/store";
import { getZone } from "@/tech/zones";
import { getZoneUI } from "@/tech/zoneUi";
import ChartGame from "./ChartGame";
import ShieldGame from "./ShieldGame";
import CleanGame from "./CleanGame";
import HintSystem from "./HintSystem";
import InboxGame from "./InboxGame";
import KnnGame from "./KnnGame";
import LabQuiz from "./LabQuiz";
import LogicRoom from "./LogicRoom";
import MissionResult, { type ResultSummary } from "./MissionResult";
import NetworkGame from "./NetworkGame";
import PasswordGame from "./PasswordGame";
import SqlGame from "./SqlGame";
import { FirewallLab, LogsHunt } from "./SocGames";

type Phase = { kind: "learn" } | { kind: "step"; index: number } | { kind: "quiz" } | { kind: "result"; summary: ResultSummary };

function StepGame({ locale, step, cleared, onCleared }: { locale: Locale; step: LabStep; cleared: boolean; onCleared: (mistakes: number) => void }) {
  const props = { locale, cleared, onCleared };
  switch (step.game.type) {
    case "grid":
      return <LogicRoom {...props} game={step.game} />;
    case "inbox":
      return <InboxGame {...props} game={step.game} />;
    case "password":
      return <PasswordGame {...props} game={step.game} />;
    case "clean":
      return <CleanGame {...props} game={step.game} />;
    case "sql":
      return <SqlGame {...props} game={step.game} />;
    case "knn":
      return <KnnGame {...props} game={step.game} />;
    case "network":
      return <NetworkGame {...props} game={step.game} />;
    case "logs":
      return <LogsHunt {...props} game={step.game} />;
    case "firewall":
      return <FirewallLab {...props} game={step.game} />;
    case "chart":
      return <ChartGame {...props} game={step.game} />;
    case "shield":
      return <ShieldGame {...props} game={step.game} />;
  }
}

// Mission page frame for every game mission: instructions | game area | feedback, then quiz and result.
export default function MissionLayout({ locale, mission }: { locale: Locale; mission: LabMission }) {
  const ui = getZoneUI(locale);
  const gui = getGamesUI(locale);
  const zone = getZone(mission.zone)!;
  const progress = useTechProgress();
  const [phase, setPhase] = useState<Phase>({ kind: "learn" });
  const [cleared, setCleared] = useState<boolean[]>(mission.steps.map(() => false));
  const [hints, setHints] = useState<number[]>(mission.steps.map(() => 0));
  const [round, setRound] = useState(0); // remounts the games on replay

  const index = phase.kind === "step" ? phase.index : mission.steps.length - 1;
  const step = mission.steps[index];
  const isLast = index === mission.steps.length - 1;
  const stepWord = mission.validator === "logic-lab" ? ui.room : ui.step;
  const stageIds = curriculum[mission.zone].find((s) => s.tier === mission.stage)!.levels.flatMap((l) => l.missionIds);
  const nextId = stageIds[stageIds.indexOf(mission.id) + 1];
  const nextHref = nextId ? `/${locale}/tech/${mission.zone}/${nextId}` : null;
  const missingPrereq = mission.prerequisites.filter((id) => progress && !progress.done[id]);

  const onCleared = useCallback(() => setCleared((c) => c.map((x, i) => (i === index ? true : x))), [index]);
  const goNext = () => setPhase(isLast ? { kind: "quiz" } : { kind: "step", index: index + 1 });

  function finish(answers: number[]) {
    const right = quizScore(mission, answers);
    const hintCount = hints.reduce((a, b) => a + b, 0);
    const hintPenalty = hintCount * HINT_COST;
    const quizPenalty = (mission.quiz.length - right) * QUIZ_COST;
    const bonus = mission.steps.some((s, i) => s.bonus && cleared[i]) ? (mission.bonusXp ?? 0) : 0;
    const xp = Math.max(Math.round(mission.xp / 2), mission.xp - hintPenalty - quizPenalty) + bonus;
    const misses = hintCount + (mission.quiz.length - right);
    const stars = misses === 0 ? 3 : misses <= 2 ? 2 : 1;
    // League points need a passing quiz, the same rule the server checks.
    const coins = Math.max(0, stars - (progress?.done[mission.id]?.stars ?? 0)) * 10;
    const gained = localStore.complete(mission.id, { stars, xp, points: right >= passMark(mission.quiz.length) ? mission.points : 0 });
    const summary: ResultSummary = { stars, xp, gained, coins, hints: hintCount, hintPenalty, quizRight: right, quizPenalty, bonus, saved: false };
    setPhase({ kind: "result", summary });
    fetch("/api/techcity/score", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ missionId: mission.id, answers: answers.map(String) }) })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.saved) setPhase({ kind: "result", summary: { ...summary, saved: true } });
      })
      .catch(() => {});
  }

  function replay() {
    noteAttempt(mission.id);
    setPhase({ kind: "step", index: 0 });
    setCleared(mission.steps.map(() => false));
    setHints(mission.steps.map(() => 0));
    setRound((r) => r + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="relative isolate">
      {/* District backdrop: the mission happens inside the zone's world */}
      <div className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] overflow-hidden ${zone.colors.card}`} aria-hidden="true">
        <Image src={zone.banner} alt="" fill sizes="100vw" className="object-cover opacity-25 mix-blend-luminosity" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-page" />
      </div>
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-6">
      <div className="mb-5 flex flex-wrap items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-white" style={{ background: `linear-gradient(90deg, #0B1F24 45%, ${zone.colors.accent}59), #0B1F24` }}>
        <Link href={`/${locale}/tech/${mission.zone}?tier=${mission.stage}`} className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-sm font-bold hover:bg-white/20">
          <ArrowLeft size={16} /> {ui.backToZone}
        </Link>
        <span className="font-mono text-sm text-white/80">
          {tr(zone.name, locale)} · {tr(tiers[mission.stage].name, locale)} · {ui.level} {mission.level}
        </span>
        <span className="text-sm" aria-label={`difficulty ${mission.difficulty}`}>
          {"⚡".repeat(mission.difficulty)}
        </span>
        <span className="ml-auto font-display font-extrabold text-sun">+{mission.xp} XP</span>
      </div>

      {phase.kind === "learn" ? (
        <div className="mx-auto flex max-w-3xl flex-col gap-4">
          <section className="rounded-[24px] border border-line bg-white p-5 sm:p-6">
            <p className="text-xs font-extrabold uppercase tracking-wide text-muted">
              {ui.learnTitle} · {ui.minutes(mission.minutes)}
            </p>
            <h1 className="mt-1 font-display text-3xl font-extrabold leading-tight">
              {mission.emoji} {tr(mission.title, locale)}
            </h1>
            <p className="mt-2 text-[15px] leading-relaxed text-body">{tr(mission.story, locale)}</p>
            <p className="mt-4 text-xs font-extrabold uppercase tracking-wide text-muted">{ui.objectives}</p>
            <ul className="mt-1 list-disc pl-5 text-sm text-body">
              {mission.objectives.map((o, i) => (
                <li key={i}>{tr(o, locale)}</li>
              ))}
            </ul>
          </section>
          <section className="rounded-[24px] border-2 border-[#C7D2FE] bg-[#EEF2FF] p-5 sm:p-6">
            <h2 className="font-display text-xl font-extrabold">💡 {ui.learnTitle}</h2>
            <ol className="mt-3 flex flex-col gap-2">
              {mission.learn.points.map((p, i) => (
                <li key={i} className="flex gap-3 text-[15px] leading-relaxed">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#4338CA] text-sm font-extrabold text-white">{i + 1}</span>
                  {tr(p, locale)}
                </li>
              ))}
            </ol>
            <div className="mt-4 overflow-hidden rounded-2xl border border-[#C7D2FE] bg-white">
              <p className="border-b border-[#E0E7FF] px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-[#4338CA]">
                {ui.example}: {tr(mission.learn.example.label, locale)}
              </p>
              <pre className="overflow-x-auto bg-[#0D1117] p-4 font-mono text-[13px] leading-relaxed text-[#E6EDF3]">{mission.learn.example.body}</pre>
              <p className="px-4 py-3 text-sm text-body">{tr(mission.learn.example.note, locale)}</p>
            </div>
          </section>
          <button
            type="button"
            onClick={() => {
              noteAttempt(mission.id);
              setPhase({ kind: "step", index: 0 });
              window.scrollTo({ top: 0, behavior: "smooth" });
            }} className="rounded-2xl bg-orange px-6 py-4 text-lg font-extrabold text-white shadow-[0_4px_0_#C2410C] hover:brightness-105">
            {ui.startMission}
          </button>
        </div>
      ) : phase.kind === "quiz" ? (
        <div className="mx-auto max-w-2xl">
          <LabQuiz locale={locale} quiz={mission.quiz} onDone={finish} />
        </div>
      ) : phase.kind === "result" ? (
        <div className="mx-auto max-w-2xl">
          <MissionResult locale={locale} mission={mission} summary={phase.summary} nextHref={nextHref} onReplay={replay} />
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[300px_1fr]">
          <aside className="flex flex-col gap-4">
            <section className="rounded-[22px] border border-line bg-white p-4">
              <h1 className="font-display text-2xl font-extrabold leading-tight">
                {mission.emoji} {tr(mission.title, locale)}
              </h1>
              <p className="mt-1 text-xs font-extrabold uppercase tracking-wide text-muted">{ui.brief}</p>
              <p className="mt-1 text-sm leading-relaxed text-body">{tr(mission.story, locale)}</p>
              <p className="mt-3 text-xs font-extrabold uppercase tracking-wide text-muted">{ui.objectives}</p>
              <ul className="mt-1 list-disc pl-5 text-sm text-body">
                {mission.objectives.map((o, i) => (
                  <li key={i}>{tr(o, locale)}</li>
                ))}
              </ul>
              {missingPrereq.length > 0 && (
                <p className="mt-2 text-xs text-body">
                  💡 {ui.tip}:{" "}
                  {missingPrereq.map((id) => {
                    const m = getMission(id);
                    return m ? (
                      <Link key={id} href={`/${locale}/tech/${m.district}/${id}`} className="font-bold text-cyan underline">
                        {tr(m.title, locale)}
                      </Link>
                    ) : null;
                  })}
                </p>
              )}
            </section>

            <nav className={`grid gap-1.5 ${mission.steps.length === 3 ? "grid-cols-3" : "grid-cols-2"}`} aria-label={stepWord}>
              {mission.steps.map((s, i) => {
                const open = i === 0 || cleared[i - 1] || Boolean(mission.steps[i - 1].bonus);
                return (
                  <button
                    key={i}
                    type="button"
                    disabled={!open}
                    onClick={() => setPhase({ kind: "step", index: i })}
                    aria-current={index === i}
                    className={`flex flex-col items-center rounded-xl border-2 px-2 py-2 text-xs font-extrabold ${index === i ? "border-orange bg-[#FFF4EC]" : cleared[i] ? "border-leaf bg-leaf-soft" : "border-line bg-white"} disabled:opacity-50`}
                  >
                    {cleared[i] ? "✅" : open ? (s.bonus ? "⭐" : "▶️") : <Lock size={14} />}
                    <span>
                      {stepWord} {i + 1}
                      {s.bonus ? ` · ${gui.bonus}` : ""}
                    </span>
                  </button>
                );
              })}
            </nav>

            <section className="rounded-[22px] border border-line bg-white p-4">
              <p className="font-extrabold">{tr(step.title, locale)}</p>
              <p className="mt-1 text-sm text-body">{tr(step.goal, locale)}</p>
              {step.bonus && mission.bonusXp ? <p className="mt-2 text-xs font-bold text-orange-dark">⭐ +{mission.bonusXp} {ui.bonusXp}</p> : null}
            </section>

            <section className="rounded-[22px] border border-line bg-white p-4">
              <p className="mb-2 text-xs font-extrabold uppercase tracking-wide text-muted">
                {ui.hintsUsed}: {hints.reduce((a, b) => a + b, 0)}
              </p>
              <HintSystem locale={locale} hints={step.hints} shown={hints[index]} onReveal={() => setHints((h) => h.map((x, i) => (i === index ? x + 1 : x)))} />
            </section>
          </aside>

          <div className="flex min-w-0 flex-col gap-4">
            <StepGame key={`${round}-${index}`} locale={locale} step={step} cleared={cleared[index]} onCleared={onCleared} />
            {cleared[index] ? (
              <button type="button" autoFocus onClick={goNext} className="rounded-2xl bg-orange px-6 py-4 text-lg font-extrabold text-white shadow-[0_4px_0_#C2410C] hover:brightness-105">
                {isLast ? ui.toQuiz : mission.validator === "logic-lab" ? ui.nextRoom : ui.nextStep}
              </button>
            ) : (
              step.bonus && (
                <button type="button" onClick={goNext} className="rounded-2xl border-2 border-line bg-white px-6 py-3 font-extrabold hover:bg-page">
                  {gui.skipBonus}
                </button>
              )
            )}
          </div>
        </div>
      )}
    </div>
    </div>
  );
}
