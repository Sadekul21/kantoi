"use client";

import { useEffect, useState } from "react";
import { Lightbulb, Sparkles } from "lucide-react";
import Mascot from "@/components/brand/Mascot";
import type { Locale } from "@/i18n/config";
import { getMathUI } from "@/math/ui";

export type TutorRequest = {
  mode: "wrong" | "review" | "plan" | "explain";
  topic: string;
  level: string;
  question?: { question: string; correct: string; given: string };
  steps?: string[];
  items?: { question: string; correct: string; given: string }[];
  stats?: { topic: string; accuracy: number | null; best: number | null }[];
};

type TutorResult = { title: string; message: string; mistake: string; tips: string[] };

// Shows Cikgu Kancil's answer for one request. Change `request` to ask again.
export default function TutorCard({ locale, request }: { locale: Locale; request: TutorRequest }) {
  const ui = getMathUI(locale);
  const [state, setState] = useState<{ key: string; result: TutorResult | null; failed: boolean } | null>(null);
  const key = JSON.stringify(request);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/tutor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ locale, ...request }),
    })
      .then(async (response) => (response.ok ? ((await response.json()) as TutorResult) : null))
      .catch(() => null)
      .then((result) => {
        if (!cancelled) setState({ key, result, failed: !result });
      });
    return () => {
      cancelled = true;
    };
    // `key` covers every field of the request.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, locale]);

  const loading = !state || state.key !== key;
  const mistakeLabel = request.mode === "explain" ? "⚠️" : ui.likelyMistake;

  return (
    <div className="flex gap-3 rounded-2xl border-2 border-mint bg-[#F0FDFA] p-4" aria-live="polite">
      <Mascot size={64} mood={loading ? "happy" : "wow"} className="h-auto w-12 shrink-0 sm:w-14" />
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#0F766E]">
          <Sparkles size={14} aria-hidden="true" /> {ui.tutorTitle}
        </p>
        {loading && (
          <div className="mt-2 flex flex-col gap-2">
            <p className="text-sm font-semibold text-body">{ui.tutorThinking}</p>
            <div className="h-3 w-3/4 animate-pulse rounded bg-mint/40" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-mint/40" />
          </div>
        )}
        {!loading && state?.failed && <p className="mt-1 text-sm font-semibold text-body">{ui.tutorOffline}</p>}
        {!loading && state?.result && (
          <div className="mt-1 flex flex-col gap-2">
            <p className="font-display text-lg font-extrabold leading-snug">{state.result.title}</p>
            {request.mode === "explain" ? (
              <>
                <p className="text-[15px] leading-relaxed">{state.result.message}</p>
                <p className="text-sm text-body">
                  <b>{mistakeLabel}</b> {state.result.mistake}
                </p>
              </>
            ) : (
              <>
                <p className="text-[15px] leading-relaxed">
                  <b>{request.mode === "plan" ? "🎯" : mistakeLabel}:</b> {state.result.mistake}
                </p>
                <p className="text-[15px] leading-relaxed text-body">{state.result.message}</p>
              </>
            )}
            {state.result.tips.length > 0 && (
              <ul className="flex flex-col gap-1.5">
                {state.result.tips.map((tip) => (
                  <li key={tip} className="flex gap-2 text-sm font-semibold">
                    <Lightbulb size={16} className="mt-0.5 shrink-0 text-orange-dark" aria-hidden="true" />
                    {tip}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
