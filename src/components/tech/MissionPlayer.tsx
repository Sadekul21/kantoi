"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Clock, Lightbulb, ShieldAlert, Sparkles, Star, Swords } from "lucide-react";
import { toast } from "sonner";
import Mascot from "@/components/brand/Mascot";
import TutorCard from "@/components/math/TutorCard";
import { tr, type Locale } from "@/i18n/config";
import { BOSS_SECONDS, checkBoss, getDistrict, getMission, missionsFor, passMark, tierXp, tiers, words, type BossTask } from "@/tech";
import { getTechUI } from "@/tech/ui";
import { noteAttempt, saveMission } from "@/tech/store";
import { celebrate } from "@/lib/celebrate";
import { TaskView } from "./Puzzles";

type Stage = { type: "brief" } | { type: "learn" } | { type: "task"; index: number } | { type: "boss" } | { type: "result" };
type BossRun = { answers: string[]; index: number; endsAt: number };
const clock = () => Date.now(); // read the time only inside event handlers and timers

// Plays one mission: ticket → learn card → puzzles → timed boss → result.
export default function MissionPlayer({ locale, missionId }: { locale: Locale; missionId: string }) {
  const ui = getTechUI(locale);
  const mission = getMission(missionId)!;
  const district = getDistrict(mission.district)!;
  const dark = district.theme === "cyber";

  const [stage, setStage] = useState<Stage>({ type: "brief" });
  const [mistakes, setMistakes] = useState(0);
  const [askAi, setAskAi] = useState(false);
  const [boss, setBoss] = useState<BossRun | null>(null);
  const [now, setNow] = useState(0);
  const [result, setResult] = useState<{ answers: string[]; score: number; passed: boolean; stars: number; xp: number } | null>(null);
  const finishing = useRef(false);

  const steps = ["brief", "learn", ...mission.tasks.map((_, i) => `task-${i}`), "boss"];
  const stageKey = stage.type === "task" ? `task-${stage.index}` : stage.type;
  const stepIndex = stage.type === "result" ? steps.length : steps.indexOf(stageKey);
  const siblings = missionsFor(mission.district, mission.tier);
  const nextMission = siblings[siblings.findIndex((m) => m.id === mission.id) + 1];
  const mapHref = `/${locale}/tech/${mission.district}?tier=${mission.tier}`;

  function startBoss() {
    finishing.current = false;
    const start = clock();
    setNow(start);
    setBoss({ answers: Array(mission.boss.length).fill(""), index: 0, endsAt: start + BOSS_SECONDS * 1000 });
    setStage({ type: "boss" });
  }

  function finishBoss(run: BossRun) {
    if (finishing.current) return;
    finishing.current = true;
    const score = mission.boss.filter((task, i) => checkBoss(task, run.answers[i])).length;
    const passed = score >= passMark(mission.boss.length);
    const perfect = score === mission.boss.length;
    const stars = !passed ? 0 : perfect && mistakes === 0 ? 3 : perfect || mistakes <= 2 ? 2 : 1;
    noteAttempt(mission.id, passed);
    const xp = passed ? saveMission(mission.id, stars) : 0;
    setResult({ answers: run.answers, score, passed, stars, xp });
    setBoss(null);
    setStage({ type: "result" });
    if (passed) {
      celebrate();
      fetch("/api/techcity/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ missionId: mission.id, answers: run.answers }),
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((data: { saved?: boolean } | null) => {
          if (data?.saved) toast.success(ui.savedLeague);
        })
        .catch(() => {});
    }
  }

  // Boss timer
  useEffect(() => {
    if (!boss) return;
    const timer = window.setInterval(() => {
      const time = clock();
      setNow(time);
      if (time >= boss.endsAt) finishBoss(boss);
    }, 250);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [boss]);

  const wide = stage.type === "task" && ["robot", "query"].includes(mission.tasks[stage.index].kind);
  const panel = dark ? "bg-[#0B1F24] text-[#E2E8F0]" : "bg-white text-ink border border-line";

  return (
    <div className={`mx-auto px-4 pb-16 pt-6 ${wide ? "max-w-5xl" : "max-w-3xl"}`}>
      {/* Ticket header */}
      <div className={`mb-4 flex flex-wrap items-center gap-3 rounded-2xl px-4 py-3 ${dark ? "bg-[#0B1F24] text-white" : "bg-teal text-white"}`}>
        <Link href={mapHref} className="rounded-lg bg-white/10 px-2.5 py-1 text-sm font-bold hover:bg-white/20">
          ← {ui.backToDistrict}
        </Link>
        <span className="font-mono text-sm text-mint">
          {ui.ticket} #{mission.ticket}
        </span>
        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-bold">
          {tiers[mission.tier].emoji} {tr(tiers[mission.tier].name, locale)}
        </span>
        <span className="ml-auto text-sm font-bold text-sun">+{tierXp[mission.tier]} {ui.xp}</span>
      </div>

      {/* Progress */}
      <div className="mb-5 flex gap-1.5" aria-hidden="true">
        {steps.map((s, i) => (
          <div key={s} className={`h-2 flex-1 rounded-full ${i < stepIndex ? "bg-leaf" : i === stepIndex ? "bg-orange" : "bg-line"}`} />
        ))}
      </div>

      <h1 className="mb-4 flex items-center gap-3 font-display text-2xl font-extrabold sm:text-3xl">
        <span className="text-4xl" aria-hidden="true">
          {mission.emoji}
        </span>
        {tr(mission.title, locale)}
      </h1>

      {stage.type === "brief" && (
        <div className="flex flex-col gap-4">
          <div className={`rounded-[24px] p-5 ${panel}`}>
            <p className={`mb-3 text-xs font-extrabold uppercase tracking-wide ${dark ? "text-mint" : "text-cyan"}`}>
              {ui.from}: {district.boss.name} · {tr(district.boss.role, locale)}
            </p>
            <div className="flex gap-3">
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-2xl ${dark ? "bg-white/10" : "bg-cyan-soft"}`} aria-hidden="true">
                {district.emoji}
              </span>
              <p className="text-[17px] leading-relaxed">{tr(mission.brief, locale)}</p>
            </div>
          </div>
          {district.id === "cyber" && (
            <p className="flex items-center gap-2 text-sm font-semibold text-body">
              <ShieldAlert size={16} className="shrink-0 text-leaf" /> {ui.safety}
            </p>
          )}
          <button type="button" onClick={() => setStage({ type: "learn" })} className="rounded-2xl bg-orange px-6 py-4 text-lg font-extrabold text-white shadow-[0_4px_0_#C2410C] hover:brightness-105">
            {ui.accept} →
          </button>
        </div>
      )}

      {stage.type === "learn" && (
        <div className="flex flex-col gap-4">
          <div className="rounded-[24px] border-2 border-sun bg-[#FFFBEB] p-5">
            <p className="mb-3 flex items-center gap-2 font-display text-lg font-extrabold">
              <Lightbulb size={20} className="text-orange-dark" /> {ui.learnTitle}
            </p>
            <ul className="flex flex-col gap-2.5">
              {mission.learn.points.map((point, i) => (
                <li key={i} className="flex gap-3 text-[16px] leading-relaxed">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange text-xs font-extrabold text-white">{i + 1}</span>
                  {tr(point, locale)}
                </li>
              ))}
            </ul>
            {mission.learn.example && (
              <div className="mt-4">
                <p className="mb-1 text-sm font-bold text-body">{tr(mission.learn.example.label, locale)}</p>
                <pre className="overflow-x-auto rounded-xl bg-[#0B1F24] p-3 font-mono text-[13px] leading-relaxed text-[#A7F3D0]">{mission.learn.example.body}</pre>
              </div>
            )}
          </div>
          {askAi ? (
            <TutorCard locale={locale} request={{ mode: "explain", topic: mission.title.en, level: tiers[mission.tier].who.en }} />
          ) : (
            <button type="button" onClick={() => setAskAi(true)} className="flex items-center justify-center gap-2 rounded-2xl border-2 border-mint bg-[#F0FDFA] px-5 py-3 font-extrabold text-[#0F766E]">
              <Sparkles size={18} /> {ui.askAi}
            </button>
          )}
          <button
            type="button"
            onClick={() => (mission.tasks.length ? setStage({ type: "task", index: 0 }) : startBoss())}
            className="rounded-2xl bg-orange px-6 py-4 text-lg font-extrabold text-white shadow-[0_4px_0_#C2410C] hover:brightness-105"
          >
            {ui.gotIt} →
          </button>
        </div>
      )}

      {stage.type === "task" && (
        <div key={stage.index} className="flex flex-col gap-4">
          <p className="font-display text-xl font-extrabold leading-snug">
            <span className="mr-2 rounded-lg bg-teal px-2 py-0.5 text-sm text-white">
              {ui.step} {stage.index + 1}/{mission.tasks.length}
            </span>
            {!["choice", "input"].includes(mission.tasks[stage.index].kind) && tr(mission.tasks[stage.index].prompt, locale)}
          </p>
          <TaskView
            locale={locale}
            task={mission.tasks[stage.index]}
            onSolved={(m) => {
              setMistakes(mistakes + m);
              if (stage.index + 1 < mission.tasks.length) setStage({ type: "task", index: stage.index + 1 });
              else setStage({ type: "boss" });
            }}
          />
        </div>
      )}

      {stage.type === "boss" && !boss && (
        <div className={`flex flex-col items-center gap-4 rounded-[24px] p-8 text-center ${dark ? "bg-[#0B1F24] text-white" : "bg-berry-soft"}`}>
          <Swords size={44} className={dark ? "text-orange" : "text-berry"} />
          <h2 className="font-display text-3xl font-extrabold">{ui.bossTitle}</h2>
          <p className="max-w-md">
            {mission.boss.length} × · {BOSS_SECONDS}s · {ui.bossIntro}
          </p>
          <button type="button" onClick={startBoss} className="rounded-2xl bg-orange px-8 py-4 text-lg font-extrabold text-white shadow-[0_4px_0_#C2410C] hover:brightness-105">
            {ui.bossStart} ⚔️
          </button>
        </div>
      )}

      {stage.type === "boss" && boss && <BossRound locale={locale} tasks={mission.boss} run={boss} now={now} dark={dark} onChange={setBoss} onFinish={finishBoss} />}

      {stage.type === "result" && result && (
        <div className="flex flex-col gap-5">
          <div className={`flex flex-col items-center gap-3 rounded-[24px] p-6 text-center ${result.passed ? "bg-leaf-soft" : "bg-orange-soft"}`}>
            <Mascot size={110} mood={result.passed ? "wow" : "oops"} className="h-auto w-24" />
            <h2 className="font-display text-3xl font-extrabold">{result.passed ? ui.passTitle : ui.failTitle}</h2>
            {result.passed ? (
              <>
                <div className="flex gap-1" aria-label={`${result.stars} ${ui.stars}`}>
                  {[1, 2, 3].map((n) => (
                    <Star key={n} size={34} className={n <= result.stars ? "fill-sun text-sun" : "text-line"} />
                  ))}
                </div>
                <p className="font-bold">
                  {result.score}/{mission.boss.length} · {result.xp > 0 ? `+${result.xp} ${ui.xpGained}` : ui.replay}
                </p>
                <p className="text-sm text-body">{ui.pointsNote}</p>
              </>
            ) : (
              <p className="max-w-md">{ui.failText}</p>
            )}
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              {!result.passed && (
                <button type="button" onClick={startBoss} className="rounded-xl bg-orange px-6 py-3 font-extrabold text-white">
                  {ui.retry}
                </button>
              )}
              {result.passed && nextMission && (
                <Link href={`/${locale}/tech/${nextMission.district}/${nextMission.id}`} className="rounded-xl bg-orange px-6 py-3 font-extrabold text-white shadow-[0_4px_0_#C2410C]">
                  {ui.nextMission}: {tr(nextMission.title, locale)} →
                </Link>
              )}
              <Link href={mapHref} className="rounded-xl border-2 border-line bg-white px-6 py-3 font-extrabold">
                {ui.backToDistrict}
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-2 font-display text-lg font-extrabold">{ui.review}</h3>
            <ol className="flex flex-col gap-2.5">
              {mission.boss.map((task, i) => {
                const ok = checkBoss(task, result.answers[i]);
                const given = task.kind === "choice" ? (result.answers[i] ? words(task.options[Number(result.answers[i])], locale) : "—") : result.answers[i] || "—";
                const right = task.kind === "choice" ? words(task.options[task.answer], locale) : `${task.answer}${task.unit ?? ""}`;
                return (
                  <li key={i} className={`rounded-2xl border-2 p-4 ${ok ? "border-leaf bg-white" : "border-danger bg-white"}`}>
                    <p className="font-bold">
                      {ok ? "✅" : "❌"} {tr(task.prompt, locale)}
                    </p>
                    <p className="mt-1 text-sm">
                      {ui.yourAnswer}: <b>{given}</b> · {ui.rightAnswer}: <b className="text-leaf">{right}</b>
                    </p>
                    <p className="mt-1 text-sm text-body">{tr(task.why, locale)}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}

function BossRound({ locale, tasks, run, now, dark, onChange, onFinish }: { locale: Locale; tasks: BossTask[]; run: BossRun; now: number; dark: boolean; onChange: (run: BossRun) => void; onFinish: (run: BossRun) => void }) {
  const ui = getTechUI(locale);
  const task = tasks[run.index];
  const left = Math.max(0, Math.ceil((run.endsAt - now) / 1000));
  const threat = Math.round((1 - left / BOSS_SECONDS) * 100);
  const last = run.index === tasks.length - 1;

  function answer(value: string) {
    const answers = [...run.answers];
    answers[run.index] = value;
    const next = { ...run, answers };
    if (task.kind === "choice") {
      if (last) onFinish(next);
      else onChange({ ...next, index: run.index + 1 });
    } else onChange(next);
  }

  return (
    <div className={`flex flex-col gap-4 rounded-[24px] p-5 sm:p-6 ${dark ? "bg-[#0B1F24] text-white" : "border-2 border-berry bg-white"}`}>
      <div className="flex items-center justify-between gap-3">
        <span className="font-extrabold">
          ⚔️ {ui.bossTitle} · {run.index + 1}/{tasks.length}
        </span>
        <span className={`flex items-center gap-1.5 rounded-full px-3 py-1 font-display font-extrabold ${left <= 15 ? "bg-danger text-white" : "bg-orange-soft text-[#9A3412]"}`} aria-live="polite">
          <Clock size={16} /> {left}s
        </span>
      </div>
      <div>
        <p className={`mb-1 text-xs font-bold ${dark ? "text-[#99F6E4]" : "text-body"}`}>{ui.threat}</p>
        <div className={`h-2.5 rounded-full ${dark ? "bg-white/15" : "bg-line"}`}>
          <div className="h-2.5 rounded-full bg-gradient-to-r from-sun via-orange to-danger transition-all" style={{ width: `${threat}%` }} />
        </div>
      </div>
      <p className="font-display text-xl font-extrabold leading-snug">{tr(task.prompt, locale)}</p>
      {task.code && <pre className="overflow-x-auto rounded-xl bg-black/30 p-3 font-mono text-sm">{task.code}</pre>}
      {task.kind === "choice" ? (
        <div className="flex flex-col gap-2.5">
          {task.options.map((option, i) => (
            <button key={i} type="button" onClick={() => answer(String(i))} className={`rounded-2xl border-2 px-4 py-3 text-left font-semibold transition ${dark ? "border-white/20 bg-white/5 hover:border-mint hover:bg-white/10" : "border-line bg-white hover:border-berry"}`}>
              {words(option, locale)}
            </button>
          ))}
        </div>
      ) : (
        <form
          key={run.index}
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!run.answers[run.index].trim()) return;
            if (last) onFinish(run);
            else onChange({ ...run, index: run.index + 1 });
          }}
        >
          <input
            autoFocus
            value={run.answers[run.index]}
            onChange={(e) => answer(e.target.value)}
            placeholder={ui.typeAnswer}
            aria-label={ui.typeAnswer}
            inputMode="decimal"
            className="min-w-0 flex-1 rounded-2xl border-2 border-line bg-white px-4 py-3 font-display text-xl font-bold text-ink outline-none focus:border-orange"
          />
          {task.unit && <span className="self-center font-bold">{task.unit}</span>}
          <button type="submit" className="rounded-2xl bg-orange px-5 font-extrabold text-white">
            {ui.nextBtn}
          </button>
        </form>
      )}
    </div>
  );
}
