"use client";

import Link from "next/link";
import { useState } from "react";
import { AlertTriangle, BookOpen, ChevronLeft, Dumbbell, Eye, EyeOff, Medal, PenLine, RefreshCw, Sparkles } from "lucide-react";
import { tr, type Locale } from "@/i18n/config";
import { categories, getTopic, levels, pathForLevel, tierExamples, tierLevel, type Level, type Tier, type Topic } from "@/math";
import { guides, guideSteps } from "@/math/guides";
import { getMathUI } from "@/math/ui";
import { accuracy, masteryScore, recordKey, useMathProgress, type MathProgress } from "@/math/store";
import PracticePanel from "./PracticePanel";
import TestPanel from "./TestPanel";
import TutorCard, { type TutorRequest } from "./TutorCard";
import TierTabs from "./TierTabs";
import StatusBadge from "./StatusBadge";
import { levelStyle } from "./styles";

type Tab = "learn" | "practice" | "test" | "master";

// One topic with its four stages: Learn → Practice → Test → Master.
export default function TopicLab({ locale, topicId, startLevel, fromPath }: { locale: Locale; topicId: string; startLevel: Level; fromPath: boolean }) {
  const ui = getMathUI(locale);
  const topic = getTopic(topicId)!;
  const [tab, setTab] = useState<Tab>("learn");
  const [level, setLevel] = useState<Level>(startLevel);
  const category = categories.find((c) => c.id === topic.category)!;
  // The path you came from stays the same even if you switch difficulty.
  const backHref = fromPath ? `/${locale}/math/path/${levels[startLevel].slug}` : `/${locale}/math`;

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "learn", label: ui.learn, icon: <BookOpen size={18} /> },
    { id: "practice", label: ui.practice, icon: <Dumbbell size={18} /> },
    { id: "test", label: ui.test, icon: <PenLine size={18} /> },
    { id: "master", label: ui.master, icon: <Medal size={18} /> },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:pt-8">
      <Link href={backHref} className="mb-4 inline-flex items-center gap-1 text-sm font-bold text-cyan hover:underline">
        <ChevronLeft size={16} /> {fromPath ? `${tr(levels[startLevel].name, locale)} · ${ui.levelMap}` : ui.backToLab}
      </Link>

      <div className="mb-5 flex items-center gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm" aria-hidden="true">
          {category.emoji}
        </span>
        <div className="min-w-0">
          <p className="text-xs font-extrabold uppercase tracking-wide text-muted">
            {category.no} · {tr(category.name, locale)}
          </p>
          <h1 className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">{tr(topic.title, locale)}</h1>
          <div className="mt-1.5">
            <StatusBadge locale={locale} topicId={topic.id} size="md" />
          </div>
        </div>
      </div>

      {/* Difficulty */}
      {topic.levels.length > 1 && (
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="text-sm font-bold text-body">{ui.classLabel}:</span>
          {topic.levels.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLevel(l)}
              aria-pressed={l === level}
              className={`rounded-full px-3.5 py-1.5 text-sm font-bold transition ${l === level ? `${levelStyle[l].solid} text-white` : `${levelStyle[l].soft} ${levelStyle[l].text}`}`}
            >
              {tr(levels[l].short, locale)}
            </button>
          ))}
        </div>
      )}

      {/* Stage tabs */}
      <div role="tablist" className="sticky top-0 z-10 -mx-4 mb-5 grid grid-cols-4 gap-1 bg-page/95 px-4 py-2 backdrop-blur">
        {tabs.map((item, index) => (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`flex flex-col items-center gap-0.5 rounded-xl py-2 text-xs font-extrabold transition sm:flex-row sm:justify-center sm:gap-2 sm:text-sm ${
              tab === item.id ? "bg-teal text-white" : "bg-white text-body hover:text-ink"
            }`}
          >
            {item.icon}
            <span>
              <span className="hidden sm:inline">{index + 1}. </span>
              {item.label}
            </span>
          </button>
        ))}
      </div>

      {tab === "learn" && <LearnPanel locale={locale} topic={topic} level={level} onPractice={() => setTab("practice")} />}
      {tab === "practice" && <PracticePanel key={`${topic.id}-${level}`} locale={locale} topic={topic} classLevel={level} />}
      {tab === "test" && <TestPanel key={`${topic.id}-${level}`} locale={locale} topic={topic} level={level} fromPath={fromPath} />}
      {tab === "master" && (
        <div className="flex flex-col gap-5">
          <TestPanel key={`master-${topic.id}-${level}`} locale={locale} topic={topic} level={level} fromPath={false} mode="master" />
          <MasterPanel locale={locale} topic={topic} level={level} onTab={setTab} />
        </div>
      )}
    </div>
  );
}

function LearnPanel({ locale, topic, level, onPractice }: { locale: Locale; topic: Topic; level: Level; onPractice: () => void }) {
  const ui = getMathUI(locale);
  const [askedAi, setAskedAi] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <section className="rounded-[24px] border border-line bg-white p-5 sm:p-6">
        <h2 className="mb-2 font-display text-lg font-extrabold text-cyan">{ui.explanation}</h2>
        <p className="text-[17px] leading-relaxed">{tr(topic.explain, locale)}</p>
      </section>

      <section className="rounded-[24px] bg-teal p-5 text-white sm:p-6">
        <h2 className="mb-3 font-display text-lg font-extrabold text-mint">{ui.formulas}</h2>
        <ul className="flex flex-wrap gap-2">
          {topic.formulas.map((formula) => (
            <li key={formula} className="max-w-full whitespace-pre-wrap break-words rounded-xl bg-white/10 px-3 py-2 font-mono text-[15px]">
              {formula}
            </li>
          ))}
        </ul>
      </section>

      <TierLesson locale={locale} topic={topic} classLevel={level} />

      <section className="rounded-[24px] border border-line bg-white p-5 sm:p-6">
        <h2 className="mb-3 font-display text-lg font-extrabold text-orange-dark">{ui.examples}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {topic.examples.map((example) => (
            <div key={example.q} className="rounded-2xl bg-page p-4">
              <p className="font-bold">{example.q}</p>
              <ol className="mt-2 flex flex-col gap-1">
                {example.steps.map((step, index) => (
                  <li key={index} className="flex gap-2 font-mono text-[15px]">
                    <span className="text-muted">{index + 1}.</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      {askedAi ? (
        <TutorCard locale={locale} request={{ mode: "explain", topic: topic.title.en, level: levels[level].years.en }} />
      ) : (
        <button type="button" onClick={() => setAskedAi(true)} className="flex items-center justify-center gap-2 rounded-2xl border-2 border-mint bg-[#F0FDFA] px-5 py-3.5 font-extrabold text-[#0F766E] hover:bg-mint/20">
          <Sparkles size={18} /> {ui.explainAgain}
        </button>
      )}

      <button type="button" onClick={onPractice} className="rounded-2xl bg-orange px-6 py-4 text-lg font-extrabold text-white shadow-[0_4px_0_#C2410C] hover:brightness-105">
        {ui.goPractice} →
      </button>
    </div>
  );
}

// The Easy / Medium / Hard lesson: method, three worked examples, and the common mistake.
function TierLesson({ locale, topic, classLevel }: { locale: Locale; topic: Topic; classLevel: Level }) {
  const ui = getMathUI(locale);
  const [tier, setTier] = useState<Tier>("easy");
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState<number[]>([]);
  const examples = tierExamples(topic, classLevel, tier, page);
  const steps = guideSteps(topic.id, locale);
  const mistake = guides[topic.id]?.mistake;
  const level = tierLevel(topic, classLevel, tier);

  return (
    <section className="flex flex-col gap-4 rounded-[24px] border border-line bg-white p-5 sm:p-6">
      <TierTabs
        locale={locale}
        topic={topic}
        classLevel={classLevel}
        tier={tier}
        onChange={(next) => {
          setTier(next);
          setPage(0);
          setOpen([]);
        }}
      />

      {steps.length > 0 && (
        <div className="rounded-2xl bg-cyan-soft p-4">
          <h3 className="mb-2 font-display text-lg font-extrabold text-[#0B5566]">
            {ui.howToSolve} · {ui.whyWorks}
          </h3>
          <ol className="flex flex-col gap-2">
            {steps.map((step, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-relaxed">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan text-xs font-extrabold text-white">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      )}

      <div>
        <h3 className="mb-2 font-display text-lg font-extrabold">
          {ui.tierExamples} · {ui[tier]} <span className="text-sm font-bold text-muted">({tr(levels[level].years, locale)})</span>
        </h3>
        <ol className="flex flex-col gap-3">
          {examples.map((q, i) => {
            const shown = open.includes(i);
            return (
              <li key={`${page}-${i}`} className="rounded-2xl bg-page p-4">
                <p className="font-bold leading-snug">
                  {i + 1}. {tr(q.prompt, locale)}
                </p>
                {q.choices && <p className="mt-1 text-sm text-body">{q.choices.join("  ·  ")}</p>}
                <button
                  type="button"
                  onClick={() => setOpen(shown ? open.filter((n) => n !== i) : [...open, i])}
                  aria-expanded={shown}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-sm font-bold text-cyan ring-1 ring-line hover:ring-cyan"
                >
                  {shown ? <EyeOff size={15} /> : <Eye size={15} />} {shown ? ui.hideSolution : ui.showSolution}
                </button>
                {shown && (
                  <div className="mt-3 rounded-xl bg-white p-3">
                    <ol className="flex flex-col gap-1 font-mono text-[15px]">
                      {q.steps.map((step, n) => (
                        <li key={n} className="flex gap-2">
                          <span className="text-muted">{n + 1}.</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                    <p className="mt-2 font-bold text-leaf">
                      ✓ {ui.answerWas}: {q.answer}
                    </p>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
        <button
          type="button"
          onClick={() => {
            setPage(page + 1);
            setOpen([]);
          }}
          className="mt-3 inline-flex items-center gap-2 rounded-xl border-2 border-line px-4 py-2 text-sm font-extrabold hover:border-cyan"
        >
          <RefreshCw size={15} /> {ui.moreExamples}
        </button>
      </div>

      {mistake && (
        <div className="flex gap-3 rounded-2xl bg-danger-soft p-4">
          <AlertTriangle size={20} className="mt-0.5 shrink-0 text-danger" />
          <div>
            <h3 className="font-extrabold text-danger">{ui.commonMistake}</h3>
            <p className="text-[15px] leading-relaxed">{tr(mistake, locale)}</p>
          </div>
        </div>
      )}
    </section>
  );
}

// Weak spots across every topic: low practice accuracy or a failed test.
function findWeakSpots(progress: MathProgress) {
  const keys = new Set([...Object.keys(progress.practice), ...Object.keys(progress.tests)]);
  const spots: { topic: Topic; level: Level; score: number; acc: number | null; best: number | null }[] = [];
  keys.forEach((key) => {
    const [id, levelText] = key.split(":");
    const topic = getTopic(id);
    if (!topic) return;
    const level = Number(levelText) as Level;
    const practice = progress.practice[key];
    const test = progress.tests[key];
    const acc = accuracy(practice);
    const answered = practice ? practice.right + practice.wrong : 0;
    const weakPractice = acc !== null && answered >= 3 && acc < 70;
    const weakTest = test && !test.passed;
    if (weakPractice || weakTest) spots.push({ topic, level, score: masteryScore(practice, test) ?? 0, acc, best: test?.best ?? null });
  });
  return spots.sort((a, b) => a.score - b.score).slice(0, 6);
}

function MasterPanel({ locale, topic, level, onTab }: { locale: Locale; topic: Topic; level: Level; onTab: (tab: Tab) => void }) {
  const ui = getMathUI(locale);
  const progress = useMathProgress();
  const [aiPlan, setAiPlan] = useState<TutorRequest | null>(null);
  if (!progress) return null;

  const weak = findWeakSpots(progress);
  const practice = progress.practice[recordKey(topic.id, level)];
  const test = progress.tests[recordKey(topic.id, level)];
  const acc = accuracy(practice);
  const answered = practice ? practice.right + practice.wrong : 0;

  // Simple rules for the quick plan (works even without AI).
  const quickPlan = !practice && !test ? ui.planStart : test?.passed ? ui.planNext : acc !== null && acc < 70 ? ui.planEasier : answered >= 8 ? ui.planTest : ui.planStart;

  const statsForAi = [
    { topic: `${topic.title.en} (${levels[level].years.en})`, accuracy: acc, best: test?.best ?? null },
    ...weak.filter((w) => w.topic.id !== topic.id).map((w) => ({ topic: `${w.topic.title.en} (${levels[w.level].years.en})`, accuracy: w.acc, best: w.best })),
  ];

  // Path progress for context: how far this class path has been completed.
  const path = pathForLevel(level);
  const pathPassed = path.filter((t) => progress.tests[recordKey(t.id, level)]?.passed).length;

  return (
    <div className="flex flex-col gap-5">
      <section className="rounded-[24px] border border-line bg-white p-5 sm:p-6">
        <h2 className="mb-4 flex flex-wrap items-center gap-2 font-display text-xl font-extrabold">
          {ui.masterTitle} <StatusBadge locale={locale} topicId={topic.id} size="md" />
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {topic.levels.map((l) => {
            const p = progress.practice[recordKey(topic.id, l)];
            const t = progress.tests[recordKey(topic.id, l)];
            const score = masteryScore(p, t);
            const status = !p && !t ? ui.statusLabels.none : t?.passed ? ui.statusLabels.proficient : ui.statusLabels.attempted;
            return (
              <div key={l} className={`rounded-2xl border-2 p-4 ${l === level ? levelStyle[l].ring : "border-line"}`}>
                <div className="flex items-center justify-between">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-extrabold ${levelStyle[l].soft} ${levelStyle[l].text}`}>{tr(levels[l].years, locale)}</span>
                  <span className="text-xs font-bold text-muted">{status}</span>
                </div>
                <p className="mt-3 font-display text-4xl font-extrabold">
                  {score ?? "—"}
                  {score !== null && <span className="text-lg text-muted">/100</span>}
                </p>
                <p className="text-xs font-bold text-muted">{ui.masterScore}</p>
                <dl className="mt-3 grid grid-cols-3 gap-1 text-center text-xs">
                  <div>
                    <dt className="font-bold text-muted">{ui.practiceAcc}</dt>
                    <dd className="font-display text-base font-extrabold">{accuracy(p) === null ? "—" : `${accuracy(p)}%`}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-muted">{ui.bestTest}</dt>
                    <dd className="font-display text-base font-extrabold">{t ? `${t.best}/10` : "—"}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-muted">{ui.attempts}</dt>
                    <dd className="font-display text-base font-extrabold">{t?.attempts ?? 0}</dd>
                  </div>
                </dl>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-sm font-semibold text-body">
          {tr(levels[level].name, locale)}: {pathPassed}/{path.length} {ui.passedCount}
        </p>
      </section>

      <section className="rounded-[24px] border border-line bg-white p-5 sm:p-6">
        <h2 className="mb-3 font-display text-xl font-extrabold">{ui.plan}</h2>
        <p className="mb-3 rounded-2xl bg-orange-soft p-4 font-semibold">
          <b>{ui.localPlan}:</b> {quickPlan}
        </p>
        <div className="mb-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => onTab("practice")} className="rounded-xl bg-white px-4 py-2 text-sm font-bold ring-1 ring-line hover:ring-cyan">
            {ui.practice}
          </button>
          <button type="button" onClick={() => onTab("test")} className="rounded-xl bg-white px-4 py-2 text-sm font-bold ring-1 ring-line hover:ring-cyan">
            {ui.test}
          </button>
        </div>
        {aiPlan ? (
          <TutorCard locale={locale} request={aiPlan} />
        ) : (
          <button
            type="button"
            onClick={() => setAiPlan({ mode: "plan", topic: topic.title.en, level: levels[level].years.en, stats: statsForAi.slice(0, 10) })}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-mint bg-[#F0FDFA] px-5 py-3.5 font-extrabold text-[#0F766E] hover:bg-mint/20"
          >
            <Sparkles size={18} /> {ui.makePlan}
          </button>
        )}
      </section>

      <section className="rounded-[24px] border border-line bg-white p-5 sm:p-6">
        <h2 className="mb-3 font-display text-xl font-extrabold">{ui.weakSpots}</h2>
        {weak.length === 0 ? (
          <p className="text-body">{ui.noWeak}</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {weak.map((w) => (
              <li key={`${w.topic.id}-${w.level}`} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-page px-4 py-3">
                <div>
                  <p className="font-bold">{tr(w.topic.title, locale)}</p>
                  <p className="text-xs font-semibold text-muted">
                    {tr(levels[w.level].short, locale)} · {ui.practiceAcc} {w.acc ?? "—"}% · {ui.bestTest} {w.best ?? "—"}/10
                  </p>
                </div>
                <Link href={`/${locale}/math/topic/${w.topic.id}?level=${w.level}`} className="rounded-xl bg-teal px-4 py-2 text-sm font-extrabold text-white">
                  {ui.revise}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
