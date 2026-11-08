"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { readLabGrid, type LabFrame } from "@/tech/engine/logicLab";
import type { GridGame } from "@/tech/missions";
import { checkLogicRoom, type RoomVerdict } from "@/tech/missions/validate";
import { getZoneUI } from "@/tech/zoneUi";

const chips = ["moveUp()", "moveDown()", "moveLeft()", "moveRight()", "pickKey()", "openDoor()", "if (hasKey == true) {", "} else {", "repeat(3) {", "let steps = 3", "}"];

// BYTE, the lab robot (our own drawing).
function Byte({ bump }: { bump: boolean }) {
  return (
    <g>
      <line x1="26" y1="6" x2="26" y2="14" stroke="#FFD23F" strokeWidth="3" strokeLinecap="round" />
      <circle cx="26" cy="5" r="4" fill="#FF6B2C" />
      <rect x="9" y="13" width="34" height="26" rx="9" fill={bump ? "#F87171" : "#5EEAD4"} stroke="#0B1F24" strokeWidth="2.5" />
      <rect x="14" y="19" width="24" height="12" rx="6" fill="#0B1F24" />
      <circle cx="21" cy="25" r="2.8" fill="#5EEAD4" />
      <circle cx="31" cy="25" r="2.8" fill="#5EEAD4" />
      <rect x="15" y="39" width="7" height="7" rx="2" fill="#0B1F24" />
      <rect x="30" y="39" width="7" height="7" rx="2" fill="#0B1F24" />
    </g>
  );
}

export function LabGrid({ grid, frame }: { grid: string[]; frame: LabFrame }) {
  const cell = 52;
  const { key, width, height } = readLabGrid(grid);
  return (
    <svg viewBox={`0 0 ${width * cell} ${height * cell}`} className="w-full max-w-[440px]" role="img" aria-label="Logic Lab grid">
      {grid.map((row, y) =>
        [...row].map((ch, x) => {
          const open = frame.opened.includes(`${x},${y}`);
          return (
            <g key={`${x}-${y}`} transform={`translate(${x * cell} ${y * cell})`}>
              {ch === "#" ? (
                <>
                  <rect width={cell} height={cell} fill="#2A1550" />
                  <rect x="3" y="3" width={cell - 6} height={cell - 9} rx="6" fill="#4C1D95" />
                  <path d={`M10 14 h12 v8 h10`} stroke="#A78BFA" strokeOpacity="0.5" strokeWidth="2" fill="none" />
                </>
              ) : (
                <>
                  <rect width={cell} height={cell} fill={(x + y) % 2 ? "#1B1238" : "#160E2E"} />
                  <circle cx={cell / 2} cy={cell / 2} r="1.8" fill="#A78BFA" opacity="0.35" />
                </>
              )}
              {ch === "E" && (
                <g>
                  <rect x="6" y="5" width={cell - 12} height={cell - 10} rx="7" fill="#15803D" stroke="#86EFAC" strokeWidth="2.5" />
                  <text x={cell / 2} y={cell / 2 + 6} textAnchor="middle" fontSize="18" fontWeight="bold" fill="#fff">
                    EXIT
                  </text>
                </g>
              )}
              {ch === "D" && (
                <g opacity={open ? 0.35 : 1}>
                  <rect x="8" y="3" width={cell - 16} height={cell - 6} rx="5" fill="#92400E" stroke="#FCD34D" strokeWidth="2.5" />
                  {!open && <circle cx={cell - 16} cy={cell / 2} r="3" fill="#FCD34D" />}
                  {!open && <text x={cell / 2 - 4} y={cell / 2 + 5} textAnchor="middle" fontSize="15">🔒</text>}
                </g>
              )}
              {ch === "K" && key && !frame.keyTaken && (
                <text x={cell / 2} y={cell / 2 + 9} textAnchor="middle" fontSize="26">
                  🔑
                </text>
              )}
            </g>
          );
        }),
      )}
      <g style={{ transform: `translate(${frame.x * cell}px, ${frame.y * cell}px)`, transition: "transform 0.26s ease" }}>
        <Byte bump={frame.event === "bump"} />
        {frame.hasKey && (
          <text x="40" y="16" fontSize="14">
            🔑
          </text>
        )}
      </g>
    </svg>
  );
}

// Grid + code editor + Run. Reports each finished run to the parent.
export default function LogicLabGame({ locale, step, onVerdict, locked }: { locale: Locale; step: GridGame; onVerdict: (v: RoomVerdict, source: string) => void; locked: boolean }) {
  const ui = getZoneUI(locale);
  const [code, setCode] = useState(step.starter);
  const [verdict, setVerdict] = useState<RoomVerdict | null>(null);
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const textRef = useRef<HTMLTextAreaElement>(null);
  const { start } = useMemo(() => readLabGrid(step.grid), [step.grid]);
  const frames = verdict && "run" in verdict && verdict.run ? verdict.run.frames : null;
  const idle: LabFrame = { x: start.x, y: start.y, hasKey: false, keyTaken: false, opened: [], line: 0, event: "start" };
  const current = frames ? frames[Math.min(frame, frames.length - 1)] : idle;
  const lines = code.split("\n");
  const errorLine = !playing && verdict?.kind === "error" ? verdict.error.line : 0;

  useEffect(() => {
    if (!playing || !frames || !verdict) return;
    const timer = window.setTimeout(() => {
      if (frame < frames.length - 1) setFrame(frame + 1);
      else {
        setPlaying(false);
        onVerdict(verdict, code);
      }
    }, frame === 0 ? 200 : 280);
    return () => window.clearTimeout(timer);
  }, [playing, frame, frames, verdict, onVerdict, code]);

  function run() {
    const v = checkLogicRoom(step, code);
    setVerdict(v);
    setFrame(0);
    if ("run" in v && v.run) setPlaying(true);
    else onVerdict(v, code);
  }

  function edit(next: string) {
    if (playing || locked) return;
    setVerdict(null);
    setFrame(0);
    setCode(next);
  }

  function insert(text: string) {
    const el = textRef.current;
    const at = el ? el.selectionStart : code.length;
    const before = code.slice(0, at);
    const pad = before && !before.endsWith("\n") ? "\n" : "";
    const next = `${before}${pad}${text}\n${code.slice(at)}`;
    edit(next);
    requestAnimationFrame(() => {
      if (!el) return;
      const pos = (before + pad + text + "\n").length;
      el.focus();
      el.setSelectionRange(pos, pos);
    });
  }

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <div className="flex items-center justify-center rounded-[22px] border-4 border-[#2E1065] bg-[#120A26] p-3">
        <LabGrid grid={step.grid} frame={current} />
      </div>
      <div className="flex flex-col overflow-hidden rounded-[22px] border border-line bg-white">
        <div className="flex items-center justify-between border-b border-line bg-page px-4 py-2">
          <span className="font-mono text-xs font-bold text-muted">byte.code</span>
          <span className="text-xs font-bold text-muted">
            {lines.filter((l) => l.trim() && !/^[{}]+;?$/.test(l.trim()) && !/^(\/\/|#)/.test(l.trim())).length} {ui.lines}
          </span>
        </div>
        <div className="flex min-h-[220px] flex-1 font-mono text-[14px] leading-6">
          <div className="select-none bg-page px-2 py-3 text-right text-muted" aria-hidden="true">
            {Array.from({ length: Math.max(lines.length, 9) }, (_, i) => (
              <div key={i} className={playing && current.line === i + 1 ? "rounded bg-sun/70 px-1 text-ink" : errorLine === i + 1 ? "rounded bg-danger/20 px-1 font-bold text-danger" : "px-1"}>
                {i + 1}
              </div>
            ))}
          </div>
          <textarea
            ref={textRef}
            value={code}
            onChange={(e) => edit(e.target.value)}
            readOnly={playing || locked}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            aria-label="Code editor"
            rows={Math.max(lines.length, 9)}
            className="min-w-0 flex-1 resize-none whitespace-pre bg-white px-3 py-3 text-ink outline-none"
            onKeyDown={(e) => {
              if (e.key === "Tab") {
                e.preventDefault();
                const el = e.currentTarget;
                const s = el.selectionStart;
                edit(code.slice(0, s) + "  " + code.slice(el.selectionEnd));
                requestAnimationFrame(() => el.setSelectionRange(s + 2, s + 2));
              }
            }}
          />
        </div>
        <div className="border-t border-line p-3">
          <p className="mb-2 text-xs font-bold text-muted">{ui.commands}</p>
          <div className="flex flex-wrap gap-1.5">
            {chips.map((text) => (
              <button key={text} type="button" disabled={playing || locked} onClick={() => insert(text)} className="rounded-lg border border-[#DDD6FE] bg-[#F5F3FF] px-2 py-1 font-mono text-[12.5px] font-bold text-[#5B21B6] hover:bg-[#EDE9FE] disabled:opacity-50">
                {text}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted">
            {ui.sensors}: <code className="font-mono">hasKey · onKey · atExit · robotX · robotY</code>
          </p>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={run} disabled={playing || locked || !code.trim()} className="flex-1 rounded-xl bg-[#7C3AED] px-5 py-3 font-display text-lg font-extrabold text-white shadow-[0_4px_0_#4C1D95] hover:brightness-110 disabled:opacity-50">
              {playing ? ui.running : ui.run}
            </button>
            <button type="button" aria-label={ui.reset} title={ui.reset} onClick={() => edit(step.starter)} disabled={playing || locked} className="rounded-xl border border-line px-3 disabled:opacity-40">
              <RotateCcw size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
