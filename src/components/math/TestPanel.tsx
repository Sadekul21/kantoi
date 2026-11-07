"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Clock, RotateCcw, XCircle } from "lucide-react";
import { toast } from "sonner";
import { tr, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { isCorrect, levels, makeMasterQuestions, makeQuestions, MASTER_PASS, MASTER_SECONDS, MASTER_SIZE, pathForLevel, PASS_MARK, TEST_SECONDS, TEST_SIZE, type Level, type Question, type Topic } from "@/math";
import { getMathUI } from "@/math/ui";
import { saveMaster, saveTest } from "@/math/store";
import { syncAccount } from "@/lib/accountSync";
import { celebrate } from "@/lib/celebrate";
import AnswerBox from "./AnswerBox";
import TutorCard from "./TutorCard";
import { newSeed } from "./PracticePanel";

type Running = { seed: number; questions: Question[]; answers: string[]; index: number; endsAt: number };
type Finished = { questions: Question[]; answers: string[]; score: number; passed: boolean; timeUp: boolean };

type Mode = "test" | "master";

// Test: 10 questions, 5 minutes, 8/10 to pass.
// Master: 8 mixed hard questions, 4 minutes, 7/8 to master the topic.
// Both are marked again on the server from the same seed.
export default function TestPanel({ locale, topic, level, fromPath, mode = "test" }: { locale: Locale; topic: Topic; level: Level; fromPath: boolean; mode?: Mode }) {
  const ui = getMathUI(locale);
  const master = mode === "master";
  const size = master ? MASTER_SIZE : TEST_SIZE;
  const seconds = master ? MASTER_SECONDS : TEST_SECONDS;
  const passMark = master ? MASTER_PASS : PASS_MARK;
  const [running, setRunning] = useState<Running | null>(null);
  const [finished, setFinished] = useState<Finished | null>(null);
  const [now, setNow] = useState(0);
  const finishing = useRef(false);

  function start() {
    const seed = newSeed();
    finishing.current = false;
    setFinished(null);
    setNow(Date.now());
    const questions = master ? makeMasterQuestions(topic, level, seed) : makeQuestions(topic, level, seed, size);
    setRunning({ seed, questions, answers: Array(size).fill(""), index: 0, endsAt: Date.now() + seconds * 1000 });
  }

  function finish(state: Running, timeUp: boolean) {
    if (finishing.current) return;
    finishing.current = true;
    const score = state.questions.filter((q, i) => isCorrect(q, state.answers[i])).length;
    const passed = score >= passMark;
    if (master) saveMaster(topic.id, level, score, size, passed);
    else saveTest(topic.id, level, score, size, passed);
    syncAccount();
    setRunning(null);
    setFinished({ questions: state.questions, answers: state.answers, score, passed, timeUp });
    if (passed) celebrate();

    // The server marks the same questions again and saves league points for signed-in players.
    fetch("/api/math/score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode, topicId: topic.id, level, seed: state.seed, answers: state.answers }),
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((result: { saved: boolean; already: boolean } | null) => {
        const common = getUI(locale).common;
        if (result?.saved) toast.success(common.savedToCampus);
        else if (result?.already) toast(common.alreadyCounted);
      })
      .catch(() => {});
  }

  // Ticking clock. When time runs out, the test is handed in automatically.
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      const time = Date.now();
      setNow(time);
      if (time >= running.endsAt) finish(running, true);
    }, 500);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  if (running) {
    const question = running.questions[running.index];
    const left = Math.max(0, Math.ceil((running.endsAt - now) / 1000));
    const setAnswer = (value: string) => {
      const answers = [...running.answers];
      answers[running.index] = value;
      setRunning({ ...running, answers });
    };
    const go = (index: number) => setRunning({ ...running, index });
    const last = running.index === size - 1;

    return (
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <p className="font-bold">
            {ui.question} {running.index + 1} {ui.of} {size}
          </p>
          <p className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 font-display font-extrabold ${left <= 30 ? "bg-danger-soft text-danger" : "bg-cyan-soft text-[#0B5566]"}`} aria-live="polite">
            <Clock size={16} aria-hidden="true" /> {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {running.questions.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => go(index)}
              aria-label={`${ui.question} ${index + 1}`}
              className={`h-9 w-9 rounded-lg text-sm font-extrabold ${
                index === running.index ? "bg-teal text-white" : running.answers[index].trim() ? "bg-cyan-soft text-[#0B5566]" : "border border-line bg-white text-muted"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
        <div className="rounded-[24px] border border-line bg-white p-5 sm:p-7">
          <AnswerBox key={running.index} locale={locale} question={question} value={running.answers[running.index]} onChange={setAnswer} onSubmit={() => (last ? finish(running, false) : go(running.index + 1))} />
        </div>
        <div className="flex gap-3">
          {!last && (
            <button type="button" onClick={() => go(running.index + 1)} className="flex-1 rounded-2xl bg-teal px-5 py-3.5 font-extrabold text-white hover:brightness-110">
              {running.answers[running.index].trim() ? ui.next : ui.skip}
            </button>
          )}
          <button
            type="button"
            onClick={() => finish(running, false)}
            className={`rounded-2xl px-5 py-3.5 font-extrabold ${last ? "flex-1 bg-orange text-white shadow-[0_4px_0_#C2410C]" : "border-2 border-line bg-white"}`}
          >
            {ui.submit}
          </button>
        </div>
      </div>
    );
  }

  if (finished) {
    const path = pathForLevel(level);
    const here = path.findIndex((t) => t.id === topic.id);
    const nextTopic = fromPath && here >= 0 ? path[here + 1] : undefined;
    const wrong = finished.questions.map((q, i) => ({ q, given: finished.answers[i] })).filter(({ q, given }) => !isCorrect(q, given));

    return (
      <div className="flex flex-col gap-5">
        <div className={`flex flex-col items-center gap-2 rounded-[24px] p-6 text-center ${finished.passed ? "bg-leaf-soft" : "bg-orange-soft"}`}>
          {finished.timeUp && <p className="font-bold text-danger">⏰ {ui.timeUp}</p>}
          <p className="text-sm font-extrabold uppercase tracking-wide text-muted">{ui.score}</p>
          <p className="font-display text-6xl font-extrabold">
            {finished.score}
            <span className="text-3xl text-muted">/{size}</span>
          </p>
          <p className="font-display text-xl font-extrabold">{finished.passed ? (master ? ui.masterPass : `🎉 ${ui.resultPass}`) : master ? ui.masterFail : ui.resultFail}</p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={start} className="flex items-center gap-2 rounded-xl border-2 border-line bg-white px-5 py-3 font-extrabold">
              <RotateCcw size={18} /> {ui.retry}
            </button>
            {!master && finished.passed && nextTopic && (
              <Link href={`/${locale}/math/topic/${nextTopic.id}?level=${level}&path=1`} className="rounded-xl bg-orange px-5 py-3 font-extrabold text-white shadow-[0_4px_0_#C2410C]">
                {ui.nextTopic}: {tr(nextTopic.title, locale)} →
              </Link>
            )}
          </div>
        </div>

        {wrong.length > 0 && (
          <div>
            <h3 className="mb-2 font-display text-lg font-extrabold">{ui.aiReview}</h3>
            <TutorCard
              locale={locale}
              request={{
                mode: "review",
                topic: topic.title.en,
                level: levels[level].years.en,
                items: wrong.slice(0, 6).map(({ q, given }) => ({ question: q.prompt.en, correct: q.answer, given })),
              }}
            />
          </div>
        )}

        <div>
          <h3 className="mb-2 font-display text-lg font-extrabold">{ui.review}</h3>
          <ol className="flex flex-col gap-2.5">
            {finished.questions.map((q, i) => {
              const ok = isCorrect(q, finished.answers[i]);
              return (
                <li key={i} className="rounded-2xl border border-line bg-white p-4">
                  <div className="flex gap-2">
                    {ok ? <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-leaf" /> : <XCircle size={20} className="mt-0.5 shrink-0 text-danger" />}
                    <div className="min-w-0">
                      <p className="font-bold">
                        {i + 1}. {tr(q.prompt, locale)}
                      </p>
                      <p className="text-sm">
                        {ui.yourAnswer}: <b>{finished.answers[i] || "—"}</b> · {ui.answerWas}: <b className="text-leaf">{q.answer}</b>
                      </p>
                      {!ok && <p className="mt-1 font-mono text-sm text-body">{q.steps.join("  →  ")}</p>}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 rounded-[24px] border border-line bg-white p-8 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-berry-soft text-3xl" aria-hidden="true">
        {master ? "🏆" : "📝"}
      </span>
      <h3 className="font-display text-2xl font-extrabold">{tr(topic.title, locale)}</h3>
      <p className="font-bold text-berry">{master ? ui.masterIntro : ui.testIntro}</p>
      <p className="max-w-md text-body">{master ? ui.masterRules : ui.testRules}</p>
      <button type="button" onClick={start} className="rounded-2xl bg-berry px-8 py-4 text-lg font-extrabold text-white shadow-[0_4px_0_#6B0F35] hover:brightness-110">
        {master ? ui.startMaster : ui.startTest}
      </button>
    </div>
  );
}
