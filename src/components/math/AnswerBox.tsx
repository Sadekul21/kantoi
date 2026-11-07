"use client";

import { tr, type Locale } from "@/i18n/config";
import type { Question } from "@/math";
import { getMathUI } from "@/math/ui";

type AnswerBoxProps = {
  locale: Locale;
  question: Question;
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  locked?: boolean; // after checking
  reveal?: boolean; // colour the right/wrong choice
};

// One question: the prompt plus either choice buttons or a typed answer.
export default function AnswerBox({ locale, question, value, onChange, onSubmit, locked = false, reveal = false }: AnswerBoxProps) {
  const ui = getMathUI(locale);

  return (
    <div className="flex flex-col gap-4">
      <p className="whitespace-pre-line font-display text-2xl font-extrabold leading-snug sm:text-[28px]">{tr(question.prompt, locale)}</p>

      {question.kind === "choice" ? (
        <div className="grid gap-2.5 sm:grid-cols-2">
          {question.choices!.map((choice) => {
            const picked = value === choice;
            const right = reveal && choice === question.answer;
            const wrong = reveal && picked && choice !== question.answer;
            return (
              <button
                key={choice}
                type="button"
                disabled={locked}
                onClick={() => onChange(choice)}
                className={`rounded-2xl border-2 px-4 py-3.5 text-left text-lg font-bold transition ${
                  right ? "border-leaf bg-leaf-soft" : wrong ? "border-danger bg-danger-soft" : picked ? "border-cyan bg-cyan-soft" : "border-line bg-white hover:border-cyan"
                }`}
              >
                {choice}
              </button>
            );
          })}
        </div>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (!locked && value.trim()) onSubmit();
          }}
          className="flex flex-col gap-2"
        >
          <label className="text-sm font-bold text-body" htmlFor="math-answer">
            {ui.yourAnswer}
          </label>
          <input
            id="math-answer"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            disabled={locked}
            autoComplete="off"
            inputMode="text"
            className="rounded-2xl border-2 border-line bg-white px-4 py-3.5 font-display text-2xl font-bold outline-none focus:border-cyan disabled:bg-page"
          />
          {!locked && (
            <div className="flex flex-wrap items-center gap-2">
              {["−", "/", ".", ","].map((symbol) => (
                <button
                  key={symbol}
                  type="button"
                  onClick={() => onChange(value + (symbol === "−" ? "-" : symbol === "," ? ", " : symbol))}
                  className="h-10 min-w-10 rounded-xl border border-line bg-white px-3 font-display text-lg font-bold hover:border-cyan"
                  aria-label={symbol}
                >
                  {symbol}
                </button>
              ))}
              <span className="text-xs font-semibold text-muted">{question.kind === "set" ? ui.bothRoots : ui.inputHint}</span>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
