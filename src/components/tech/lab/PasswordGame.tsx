"use client";

import { useState } from "react";
import { CheckCircle2, Circle, XCircle } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { analysePassword, passwordPasses } from "@/tech/engine/phishing";
import { getGamesUI } from "@/tech/gamesUi";
import type { PasswordGame as PasswordConfig } from "@/tech/missions";
import FeedbackPanel from "./FeedbackPanel";

const levelColor = ["bg-danger", "bg-orange", "bg-teal", "bg-leaf"];

// Live password-strength builder: length, variety, common words and an entropy meter.
export default function PasswordGame({ locale, game, cleared, onCleared }: { locale: Locale; game: PasswordConfig; cleared: boolean; onCleared: (mistakes: number) => void }) {
  const ui = getGamesUI(locale);
  const [pw, setPw] = useState("");
  const r = analysePassword(pw);
  const ok = passwordPasses(r, game.minEntropy);
  const pct = Math.min(100, Math.round((r.entropy / 100) * 100));
  const checks = [
    { ok: r.length >= 12, label: ui.pwLength(r.length) },
    { ok: r.lower, label: ui.pwLower },
    { ok: r.upper, label: ui.pwUpper },
    { ok: r.digit, label: ui.pwDigit },
    { ok: r.symbol, label: ui.pwSymbol },
  ];

  return (
    <div className="flex flex-col gap-4 rounded-[22px] border border-line bg-white p-5">
      <label className="flex flex-col gap-1.5 font-bold">
        {ui.pwLabel}
        <input
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          disabled={cleared}
          autoComplete="off"
          spellCheck={false}
          aria-describedby="pw-warn"
          className="rounded-xl border-2 border-line px-4 py-3 font-mono text-lg font-semibold outline-none focus:border-cyan"
          placeholder="e.g. Kancil-Runs-7-Rivers!"
        />
      </label>
      <p id="pw-warn" className="text-xs font-semibold text-orange-dark">
        ⚠️ {ui.pwWarn}
      </p>
      <div>
        <div className="h-3 overflow-hidden rounded-full bg-line" role="meter" aria-valuenow={r.entropy} aria-valuemin={0} aria-valuemax={100} aria-label={ui.pwEntropy(r.entropy)}>
          <div className={`h-3 rounded-full transition-all ${levelColor[r.level]}`} style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-1 text-sm font-bold">
          {ui.pwEntropy(r.entropy)} · {ui.pwLevels[r.level]}
        </p>
      </div>
      <ul className="grid gap-1.5 text-sm sm:grid-cols-2">
        {checks.map((c) => (
          <li key={c.label} className="flex items-center gap-2">
            {c.ok ? <CheckCircle2 size={16} className="text-leaf" /> : <Circle size={16} className="text-muted" />} {c.label}
          </li>
        ))}
        <li className="flex items-center gap-2">
          {pw && r.common ? <XCircle size={16} className="text-danger" /> : <CheckCircle2 size={16} className={pw ? "text-leaf" : "text-muted"} />}
          {pw && r.common ? ui.pwCommon(r.common) : ui.pwNoCommon}
        </li>
      </ul>
      <p className="rounded-xl bg-page p-3 text-sm">
        🎯 {ui.pwGoal(game.minEntropy)}
        <br />
        💡 {ui.pwTip}
      </p>
      {(ok || cleared) && <FeedbackPanel tone="good" title={ui.pwDone} />}
      {ok && !cleared && (
        <button type="button" onClick={() => onCleared(0)} className="rounded-2xl bg-teal px-6 py-3.5 text-lg font-extrabold text-white">
          ✓ {ui.pwDone}
        </button>
      )}
    </div>
  );
}
