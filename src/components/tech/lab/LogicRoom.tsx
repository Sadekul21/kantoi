"use client";

import { useCallback, useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { parseLab, uses } from "@/tech/engine/logicLab";
import type { GridGame } from "@/tech/missions";
import type { RoomVerdict } from "@/tech/missions/validate";
import { getZoneUI } from "@/tech/zoneUi";
import FeedbackPanel from "./FeedbackPanel";
import LogicLabGame from "./LogicLabGame";

// One Logic Lab room: live goals, the grid game and Cikgu Kancil's feedback.
export default function LogicRoom({ locale, game, cleared, onCleared }: { locale: Locale; game: GridGame; cleared: boolean; onCleared: (mistakes: number) => void }) {
  const ui = getZoneUI(locale);
  const [verdict, setVerdict] = useState<{ v: RoomVerdict; source: string } | null>(null);
  const [fails, setFails] = useState(0);

  const onVerdict = useCallback(
    (v: RoomVerdict, source: string) => {
      setVerdict({ v, source });
      if (v.kind === "success") onCleared(fails);
      else setFails((f) => f + 1);
    },
    [fails, onCleared],
  );

  let usesNow: Record<string, boolean> = {};
  try {
    const program = verdict ? parseLab(verdict.source) : [];
    usesNow = { if: uses(program, "if"), repeat: uses(program, "repeat"), let: uses(program, "let") };
  } catch {
    usesNow = {};
  }
  const run = verdict && "run" in verdict.v ? verdict.v.run : undefined;
  const goals = [
    ...(game.grid.some((r) => r.includes("K")) ? [{ label: ui.goalKey, ok: cleared || Boolean(run?.frames.some((f) => f.event === "key")) }] : []),
    ...(game.mustUse ?? []).map((k) => ({ label: ui.goalUse(k), ok: cleared || Boolean(usesNow[k]) })),
    ...(game.maxLines ? [{ label: ui.goalLines(game.maxLines), ok: cleared }] : []),
    { label: ui.goalExit, ok: cleared },
  ];

  const feedback = (() => {
    if (!verdict) return <FeedbackPanel tone={cleared ? "good" : "idle"} title={cleared ? ui.roomDone : ui.startHere} />;
    const v = verdict.v;
    if (v.kind === "success") return <FeedbackPanel tone="good" title={ui.roomDone} />;
    if (v.kind === "stopped") return <FeedbackPanel tone="bad" title={ui.stopped} />;
    if (v.kind === "tooLong") return <FeedbackPanel tone="bad" title={ui.tooLong(v.lines, v.max)} />;
    if (v.kind === "mustUse") return <FeedbackPanel tone="bad" title={ui.mustUse(v.missing)} />;
    const { code, line, detail } = v.error;
    const [name, guess] = detail.split("|");
    return (
      <FeedbackPanel tone="bad" title={`${ui.errors[code]} (${ui.onLine(line)})`}>
        {code === "unknownCommand" && (
          <p>
            <code className="rounded bg-white px-1 font-mono">{name}</code>
            {guess && (
              <>
                {" "}
                — {ui.didYouMean} <code className="rounded bg-white px-1 font-mono font-bold">{guess}()</code>?
              </>
            )}
          </p>
        )}
        {["unknownVar", "readonly", "declared"].includes(code) && <code className="rounded bg-white px-1 font-mono">{detail}</code>}
        {code === "syntax" && <code className="font-mono text-sm">{detail}</code>}
      </FeedbackPanel>
    );
  })();

  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-wrap gap-x-4 gap-y-1 rounded-2xl border border-line bg-white px-4 py-2.5 text-sm" aria-label={ui.objectives}>
        {goals.map((g) => (
          <li key={g.label} className="flex items-center gap-1.5">
            {g.ok ? <CheckCircle2 size={16} className="shrink-0 text-leaf" /> : <Circle size={16} className="shrink-0 text-muted" />}
            <span className={g.ok ? "font-semibold text-leaf" : ""}>{g.label}</span>
          </li>
        ))}
      </ul>
      <LogicLabGame locale={locale} step={game} onVerdict={onVerdict} locked={cleared} />
      {feedback}
    </div>
  );
}
