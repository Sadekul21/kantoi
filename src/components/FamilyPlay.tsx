"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import Mascot from "@/components/brand/Mascot";
import { quickQuestions } from "@/data/quick";
import { tr, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { celebrate } from "@/lib/celebrate";

type Answer = "scam" | "safe";

// What a family member sees when they open the challenge link. No account needed.
export default function FamilyPlay({ locale, id }: { locale: Locale; id: string }) {
  const ui = getUI(locale);
  const [challenge, setChallenge] = useState<{ ownerName: string; questionIds: string[] } | null>(null);
  const [notFoundError, setNotFoundError] = useState(false);
  const [name, setName] = useState("");
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [final, setFinal] = useState<{ score: number; total: number } | null>(null);

  useEffect(() => {
    fetch(`/api/family/${id}`)
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then(setChallenge)
      .catch(() => setNotFoundError(true));
  }, [id]);

  if (notFoundError) {
    return <p className="rounded-3xl bg-white p-8 text-center font-semibold">{ui.family.notFound}</p>;
  }
  if (!challenge) {
    return (
      <div className="flex justify-center p-10">
        <Loader2 className="animate-spin text-cyan" size={32} />
      </div>
    );
  }

  const questions = challenge.questionIds
    .map((questionId) => quickQuestions.find((q) => q.id === questionId))
    .filter((q) => q !== undefined);
  const question = questions[index];
  const answered = answers.length > index;
  const lastAnswer = answers[index];
  const correct = answered && (lastAnswer === "scam") === question?.isScam;

  async function handleAnswer(choice: Answer) {
    if (answered) return;
    const next = [...answers, choice];
    setAnswers(next);
    if ((choice === "scam") === question.isScam) celebrate();
  }

  async function handleNext() {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      return;
    }
    const response = await fetch(`/api/family/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, answers }),
    });
    if (response.ok) setFinal(await response.json());
    else setFinal({ score: answers.filter((a, i) => (a === "scam") === questions[i].isScam).length, total: questions.length });
  }

  // Intro: enter a name
  if (!started) {
    return (
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (name.trim()) setStarted(true);
        }}
        className="flex flex-col items-center gap-5 rounded-3xl border border-line bg-white p-8 text-center"
      >
        <Mascot size={150} className="h-auto w-[130px]" />
        <p className="text-lg">
          <b>{challenge.ownerName}</b> {ui.family.playIntro}
        </p>
        <p className="max-w-sm rounded-2xl bg-berry-soft px-4 py-3 text-[15px] font-semibold text-[#831843]">{ui.family.playHow}</p>
        <label className="flex w-full max-w-sm flex-col gap-2 text-left">
          <span className="text-sm font-semibold text-body">{ui.family.yourName}</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={30}
            className="rounded-xl border border-[#C5D2CD] px-4 py-3.5 text-lg outline-none focus:border-cyan"
          />
        </label>
        <button disabled={!name.trim()} className="rounded-xl bg-berry px-8 py-3.5 text-lg font-extrabold text-white disabled:opacity-50">
          {ui.family.startPlay}
        </button>
      </form>
    );
  }

  // Final score
  if (final) {
    const safe = final.score >= 4;
    return (
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-line bg-white p-8 text-center">
        <Mascot size={160} mood={safe ? "wow" : "oops"} className="h-auto w-[140px]" />
        <h2 className="font-display text-2xl font-extrabold">{ui.family.finished}</h2>
        <p className="font-display text-5xl font-extrabold text-cyan">
          {final.score}/{final.total}
        </p>
        <p className={`rounded-full px-4 py-2 font-bold ${safe ? "bg-leaf-soft text-leaf" : "bg-orange-soft text-[#9A3412]"}`}>
          {safe ? ui.family.safe : ui.family.practice}
        </p>
        <Link href={`/${locale}`} className="rounded-xl bg-teal px-6 py-3.5 font-bold text-white">
          {ui.home.ctaPlay}
        </Link>
      </div>
    );
  }

  // One question at a time — big buttons, easy for parents and grandparents.
  return (
    <div className="flex flex-col gap-4">
      <p className="text-center text-sm font-bold text-muted">
        {index + 1} / {questions.length}
      </p>
      <div className="rounded-3xl border border-line bg-white p-5">
        <p className="text-sm font-semibold text-muted">{tr(question.from, locale)}</p>
        <p className="mt-2 text-lg leading-relaxed">{tr(question.text, locale)}</p>
      </div>
      {!answered ? (
        <>
          <p className="text-center text-lg font-extrabold">{ui.family.isScam}</p>
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => handleAnswer("scam")} className="rounded-2xl bg-orange-dark py-5 text-lg font-extrabold text-white">
              {ui.family.yes}
            </button>
            <button onClick={() => handleAnswer("safe")} className="rounded-2xl border-2 border-line bg-white py-5 text-lg font-extrabold">
              {ui.family.no}
            </button>
          </div>
        </>
      ) : (
        <div className={`flex flex-col gap-3 rounded-3xl p-5 ${correct ? "bg-leaf-soft" : "bg-danger-soft"}`}>
          <p className={`flex items-center gap-2 text-lg font-extrabold ${correct ? "text-leaf" : "text-danger"}`}>
            {correct ? <CheckCircle2 /> : <XCircle />}
            {correct ? ui.common.correct : ui.common.wrong}
          </p>
          <p className="text-[17px] leading-relaxed">{tr(question.why, locale)}</p>
          <button onClick={handleNext} className="self-end rounded-xl bg-cyan px-6 py-3.5 font-bold text-white">
            {index + 1 < questions.length ? ui.common.next : ui.common.finish} →
          </button>
        </div>
      )}
    </div>
  );
}
