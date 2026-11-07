"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Circle, Lightbulb, Lock, RotateCcw, Undo2 } from "lucide-react";
import { tr, type Locale } from "@/i18n/config";
import type { BitsTask, CipherTask, Gate, GatesTask, QueryTask, RobotTask, SearchTask, SwapTask } from "@/tech";
import { caesar, countLines, evalGate, inversions, parseProgram, querySql, readGrid, runProgram, runQuery, sameResult, type RunResult, type SyntaxProblem } from "@/tech/engines";
import { getLabsUI } from "@/tech/labsUi";
import { getTechUI } from "@/tech/ui";
import { useTechProgress } from "@/tech/store";
import { AgentAvatar } from "./Agent";
import { CheckButton, ContinueButton, Feedback } from "./Puzzles";

type Props<T> = { locale: Locale; task: T; onSolved: (mistakes: number) => void };

// ─────────────────────────── ROBOT: code your agent-bot ───────────────────────────
const blockText: Record<string, string[]> = {
  move: ["move()"],
  turnLeft: ["turnLeft()"],
  turnRight: ["turnRight()"],
  collect: ["collect()"],
  repeat: ["repeat(2) {", "repeat(3) {", "repeat(4) {"],
  while: ["while (!atGoal()) {", "while (pathAhead()) {"],
  if: ["if (chipHere()) {", "if (wallAhead()) {", "} else {"],
};

function indentLines(lines: string[]) {
  let depth = 0;
  return lines.map((line) => {
    const t = line.trim();
    if (t.startsWith("}")) depth = Math.max(0, depth - 1);
    const out = "  ".repeat(depth) + t;
    if (t.endsWith("{")) depth++;
    return out;
  });
}

type Outcome = { kind: "run"; result: RunResult } | { kind: "syntax"; problem: SyntaxProblem } | { kind: "tooLong" };

export function RobotPuzzle({ locale, task, onSolved }: Props<RobotTask>) {
  const ui = getLabsUI(locale);
  const agent = useTechProgress()?.agent;
  const [code, setCode] = useState(task.starter ?? "");
  const [run, setRun] = useState<RunResult | null>(null);
  const [frame, setFrame] = useState(0);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [fails, setFails] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const { start, chips, width, height } = useMemo(() => readGrid(task.grid), [task.grid]);
  const running = run !== null && outcome === null;
  const solved = outcome?.kind === "run" && outcome.result.end === "success";
  const lines = code.split("\n");
  const used = countLines(code);
  const current = run ? run.frames[frame] : { x: start.x, y: start.y, dir: 0, chips, line: 0, action: "start" as const };
  const errorLine = outcome?.kind === "syntax" ? outcome.problem.line : outcome?.kind === "run" && outcome.result.end !== "success" ? outcome.result.line : undefined;

  // Play the frames one by one so you can watch your program run.
  useEffect(() => {
    if (!run || outcome) return;
    const timer = window.setTimeout(() => {
      if (frame < run.frames.length - 1) setFrame(frame + 1);
      else {
        setOutcome({ kind: "run", result: run });
        if (run.end !== "success") setFails((f) => f + 1);
      }
    }, frame === 0 ? 250 : 300);
    return () => window.clearTimeout(timer);
  }, [run, frame, outcome]);

  function start_() {
    if (running) return;
    setRun(null);
    setFrame(0);
    if (task.maxLines && used > task.maxLines) {
      setOutcome({ kind: "tooLong" });
      setFails(fails + 1);
      return;
    }
    const parsed = parseProgram(code);
    if ("error" in parsed) {
      setOutcome({ kind: "syntax", problem: parsed.error });
      setFails(fails + 1);
      return;
    }
    setOutcome(null);
    setRun(runProgram(task.grid, parsed.program));
  }

  function resetBot() {
    setRun(null);
    setFrame(0);
    setOutcome(null);
  }

  function edit(next: string) {
    if (running || solved) return;
    resetBot();
    setCode(next);
  }

  const addBlock = (text: string) => {
    const list = code ? code.split("\n") : [];
    edit(indentLines([...list, text]).join("\n"));
  };

  const cell = 44;
  const collectedAll = current.chips.length === 0;
  const message =
    outcome?.kind === "syntax"
      ? `${ui.syntax[outcome.problem.code]} (${ui.onLine} ${outcome.problem.line})`
      : outcome?.kind === "tooLong"
        ? ui.ends.tooLong
        : outcome?.kind === "run"
          ? `${ui.ends[outcome.result.end]}${outcome.result.line && outcome.result.end !== "success" ? ` (${ui.onLine} ${outcome.result.line})` : ""}`
          : "";

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
        {/* Game scene */}
        <div className="flex flex-col overflow-hidden rounded-[22px] border-4 border-[#1E3A40] bg-[#0B1F24]">
          <div className="border-b border-white/10 px-4 py-3 text-white">
            <p className="mb-1.5 text-xs font-extrabold uppercase tracking-wider text-mint">{ui.goals}</p>
            <ul className="flex flex-col gap-1 text-sm">
              <Goal ok={solved} label={ui.goalReach} />
              {chips.length > 0 && <Goal ok={collectedAll && run !== null} label={`${ui.goalChips} (${chips.length - current.chips.length}/${chips.length})`} />}
              {task.maxLines && <Goal ok={used > 0 && used <= task.maxLines} label={`${ui.goalLines(task.maxLines)} · ${used}`} />}
            </ul>
          </div>
          <div className="flex flex-1 items-center justify-center overflow-x-auto p-3">
            <svg viewBox={`0 0 ${width * cell} ${height * cell}`} className="w-full max-w-[460px]" role="img" aria-label="Robot grid">
              {task.grid.map((row, y) =>
                [...row].map((ch, x) => (
                  <g key={`${x}-${y}`} transform={`translate(${x * cell} ${y * cell})`}>
                    {ch === "#" ? (
                      <>
                        <rect width={cell} height={cell} fill="#16323A" />
                        <rect x="3" y="3" width={cell - 6} height={cell - 10} rx="5" fill="#24505A" />
                        <rect x="8" y="9" width="8" height="3" rx="1.5" fill="#5EEAD4" opacity="0.5" />
                      </>
                    ) : (
                      <>
                        <rect width={cell} height={cell} fill={(x + y) % 2 ? "#123038" : "#0F2A31"} />
                        <circle cx={cell / 2} cy={cell / 2} r="1.6" fill="#5EEAD4" opacity="0.35" />
                      </>
                    )}
                    {ch === "G" && (
                      <g>
                        <rect x="6" y="4" width={cell - 12} height={cell - 8} rx="6" fill="#15803D" stroke="#86EFAC" strokeWidth="2" />
                        <text x={cell / 2} y={cell / 2 + 6} textAnchor="middle" fontSize="16">🚪</text>
                      </g>
                    )}
                    {current.chips.includes(`${x},${y}`) && (
                      <g>
                        <rect x="13" y="13" width="18" height="18" rx="3" fill="#FFD23F" stroke="#B45309" strokeWidth="2" />
                        <rect x="18" y="18" width="8" height="8" rx="1" fill="#B45309" />
                      </g>
                    )}
                  </g>
                )),
              )}
              <g style={{ transform: `translate(${current.x * cell}px, ${current.y * cell}px)`, transition: "transform 0.28s ease" }}>
                {current.action === "crash" && <circle cx={cell / 2} cy={cell / 2} r={cell / 2} fill="#EF4444" opacity="0.45" />}
                <g transform={`rotate(${current.dir * 90} ${cell / 2} ${cell / 2})`}>
                  <path d={`M${cell - 4} ${cell / 2} L${cell - 12} ${cell / 2 - 6} L${cell - 12} ${cell / 2 + 6} Z`} fill="#FF6B2C" />
                </g>
                <svg x="2" y="0" width={cell - 4} height={cell - 4} viewBox="0 0 100 100">
                  <AgentAvatar agent={agent} size={100} walking={running} />
                </svg>
              </g>
            </svg>
          </div>
        </div>

        {/* Code editor */}
        <div className="flex flex-col overflow-hidden rounded-[22px] border border-line bg-white">
          <div className="flex items-center justify-between border-b border-line bg-page px-4 py-2">
            <span className="font-mono text-xs font-bold text-muted">agent.code</span>
            <span className="text-xs font-bold text-muted">
              {used} {ui.lines}
            </span>
          </div>
          {task.mode === "blocks" ? (
            <ol className="min-h-[180px] flex-1 overflow-x-auto p-3 font-mono text-[14px]">
              {lines.filter((l, i) => l || i < lines.length - 1).length === 0 && <li className="p-2 text-sm text-muted">{ui.blocksHint}</li>}
              {code &&
                lines.map((line, i) => (
                  <li key={i} className={`flex gap-3 whitespace-pre rounded px-1 ${current.line === i + 1 && running ? "bg-sun/40" : errorLine === i + 1 ? "bg-danger/15" : ""}`}>
                    <span className="w-5 shrink-0 select-none text-right text-muted">{i + 1}</span>
                    <span className="text-ink">{line}</span>
                  </li>
                ))}
            </ol>
          ) : (
            <div className="flex min-h-[200px] flex-1 font-mono text-[14px] leading-6">
              <div className="select-none bg-page px-2 py-3 text-right text-muted" aria-hidden="true">
                {Array.from({ length: Math.max(lines.length, 8) }, (_, i) => (
                  <div key={i} className={current.line === i + 1 && running ? "rounded bg-sun/60 text-ink" : errorLine === i + 1 ? "rounded bg-danger/20 text-danger" : ""}>
                    {i + 1}
                  </div>
                ))}
              </div>
              <textarea
                value={code}
                onChange={(e) => edit(e.target.value)}
                readOnly={running || solved}
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
                aria-label="Code editor"
                rows={Math.max(lines.length, 8)}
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
          )}
          <div className="border-t border-line p-3">
            <p className="mb-2 text-xs font-bold text-muted">{task.mode === "blocks" ? ui.blocksHint : ui.textHint}</p>
            <div className="flex flex-wrap gap-1.5">
              {task.commands.flatMap((c) => blockText[c]).map((text) => (
                <button key={text} type="button" disabled={running || solved} onClick={() => addBlock(text)} className="rounded-lg border border-[#99F6E4] bg-[#F0FDFA] px-2.5 py-1.5 font-mono text-[13px] font-bold text-[#0F766E] hover:bg-[#CCFBF1] disabled:opacity-50">
                  {text}
                </button>
              ))}
              <button type="button" disabled={running || solved} onClick={() => addBlock("}")} className="rounded-lg border border-line bg-page px-2.5 py-1.5 font-mono text-[13px] font-bold disabled:opacity-50" hidden={!task.commands.some((c) => ["repeat", "while", "if"].includes(c))}>
                {"}"}
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={start_} disabled={running || solved || !code.trim()} className="flex-1 rounded-xl bg-mint px-5 py-3 font-display text-lg font-extrabold tracking-wide text-ink shadow-[0_4px_0_#0D9488] hover:brightness-105 disabled:opacity-50">
                {running ? ui.running : ui.run}
              </button>
              {task.mode === "blocks" && (
                <button type="button" aria-label={ui.undo} onClick={() => edit(lines.slice(0, -1).join("\n"))} disabled={running || solved || !code} className="rounded-xl border border-line px-3 disabled:opacity-40">
                  <Undo2 size={18} />
                </button>
              )}
              <button type="button" aria-label={ui.reset} onClick={() => edit(task.starter ?? "")} disabled={running || solved} className="rounded-xl border border-line px-3 disabled:opacity-40">
                <RotateCcw size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {outcome && <Feedback key={`${fails}-${solved}`} locale={locale} ok={solved}>{message}</Feedback>}
      {!solved && fails > 0 &&
        (showHint ? (
          <p className="flex gap-2 rounded-2xl border-2 border-sun bg-[#FFFBEB] p-4 text-[15px]">
            <Lightbulb size={18} className="mt-0.5 shrink-0 text-orange-dark" /> {tr(task.hint, locale)}
          </p>
        ) : (
          <button type="button" onClick={() => setShowHint(true)} className="flex items-center justify-center gap-2 rounded-2xl border-2 border-sun bg-[#FFFBEB] px-4 py-2.5 font-bold">
            <Lightbulb size={18} /> {ui.hintBtn}
          </button>
        ))}
      {solved && <ContinueButton locale={locale} onClick={() => onSolved(fails)} />}
    </div>
  );
}

function Goal({ ok, label }: { ok: boolean; label: string }) {
  return (
    <li className="flex items-center gap-2">
      {ok ? <CheckCircle2 size={16} className="shrink-0 text-mint" /> : <Circle size={16} className="shrink-0 text-white/40" />}
      <span className={ok ? "text-mint" : ""}>{label}</span>
    </li>
  );
}

// ─────────────────────────── BITS: flip switches ───────────────────────────
export function BitsPuzzle({ locale, task, onSolved }: Props<BitsTask>) {
  const ui = getLabsUI(locale);
  const [round, setRound] = useState(0);
  const [bits, setBits] = useState<number[]>(Array(8).fill(0));
  const value = bits.reduce((sum, b, i) => sum + b * 2 ** (7 - i), 0);
  const finished = round >= task.targets.length;
  const target = task.targets[Math.min(round, task.targets.length - 1)];

  function flip(i: number) {
    if (finished) return;
    const next = bits.map((b, k) => (k === i ? 1 - b : b));
    setBits(next);
    const v = next.reduce((sum, b, k) => sum + b * 2 ** (7 - k), 0);
    if (v === target) {
      window.setTimeout(() => {
        setRound((r) => r + 1);
        setBits(Array(8).fill(0));
      }, 700);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-[22px] bg-[#0B1F24] p-5 text-white">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="font-display text-xl font-extrabold">
            {ui.build}: <span className="text-sun">{finished ? "✓" : target}</span>
          </p>
          <p className="text-sm font-bold text-mint">
            {Math.min(round, task.targets.length)}/{task.targets.length} {ui.done}
          </p>
        </div>
        <div className="grid grid-cols-8 gap-1.5 sm:gap-2">
          {bits.map((b, i) => (
            <button key={i} type="button" onClick={() => flip(i)} aria-pressed={b === 1} aria-label={`bit ${2 ** (7 - i)}`} className="flex flex-col items-center gap-1.5">
              <span className={`flex h-10 w-full items-center justify-center rounded-lg text-lg transition sm:h-12 ${b ? "bg-sun shadow-[0_0_18px_#FFD23F]" : "bg-white/10"}`}>💡</span>
              <span className={`w-full rounded-md py-1 text-center font-mono text-lg font-extrabold ${b ? "bg-mint text-ink" : "bg-white/10"}`}>{b}</span>
              <span className="font-mono text-[11px] text-white/60">{2 ** (7 - i)}</span>
            </button>
          ))}
        </div>
        <p className="mt-4 text-center font-mono text-lg">
          {ui.decimal}: <b className={value === target && !finished ? "text-mint" : "text-white"}>{value}</b>
        </p>
      </div>
      {finished && (
        <>
          <Feedback locale={locale} ok>{tr(task.why, locale)}</Feedback>
          <ContinueButton locale={locale} onClick={() => onSolved(0)} />
        </>
      )}
    </div>
  );
}

// ─────────────────────────── GATES: light the lamp ───────────────────────────
function GateNode({ gate, values, toggle, locked }: { gate: Gate; values: Record<string, number>; toggle: (n: string) => void; locked: boolean }) {
  const out = evalGate(gate, values);
  return (
    <div className="flex items-center">
      <div className="flex flex-col gap-2">
        {gate.in.map((input, i) =>
          typeof input === "string" ? (
            <div key={i} className="flex items-center">
              <button type="button" disabled={locked} onClick={() => toggle(input)} className={`flex h-10 min-w-14 items-center justify-center gap-1 rounded-xl border-2 px-2 font-mono font-extrabold transition ${values[input] ? "border-mint bg-mint text-ink" : "border-white/30 bg-white/5 text-white"}`}>
                {input}={values[input] ?? 0}
              </button>
              <span className={`h-1 w-4 ${values[input] ? "bg-mint" : "bg-white/20"}`} />
            </div>
          ) : (
            <div key={i} className="flex items-center">
              <GateNode gate={input} values={values} toggle={toggle} locked={locked} />
              <span className={`h-1 w-4 ${evalGate(input, values) ? "bg-mint" : "bg-white/20"}`} />
            </div>
          ),
        )}
      </div>
      <div className={`flex h-14 w-16 shrink-0 flex-col items-center justify-center rounded-r-[28px] rounded-l-lg border-2 font-mono text-xs font-extrabold ${out ? "border-mint bg-[#134E4A] text-mint" : "border-white/30 bg-[#16323A] text-white"}`}>
        {gate.op}
        <span className="text-base">{out}</span>
      </div>
    </div>
  );
}

export function GatesPuzzle({ locale, task, onSolved }: Props<GatesTask>) {
  const ui = getLabsUI(locale);
  const [round, setRound] = useState(0);
  const [values, setValues] = useState<Record<string, number>>({});
  const finished = round >= task.rounds.length;
  const current = task.rounds[Math.min(round, task.rounds.length - 1)];
  const out = evalGate(current.out, values);
  const lit = out === current.lamp;

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-[22px] bg-[#0B1F24] p-4 text-white sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="font-display text-lg font-extrabold">
            {ui.round} {Math.min(round + 1, task.rounds.length)}/{task.rounds.length}: <span className="text-sun">{current.lamp ? ui.turnOn : ui.turnOff}</span>
          </p>
        </div>
        <div className="flex items-center overflow-x-auto pb-2">
          <GateNode gate={current.out} values={values} toggle={(n) => setValues({ ...values, [n]: values[n] ? 0 : 1 })} locked={finished || (lit && round < task.rounds.length)} />
          <span className={`h-1 w-6 shrink-0 ${out ? "bg-mint" : "bg-white/20"}`} />
          <div className="flex shrink-0 flex-col items-center">
            <span className={`flex h-14 w-14 items-center justify-center rounded-full text-3xl transition ${out ? "bg-sun shadow-[0_0_30px_#FFD23F]" : "bg-white/10 grayscale"}`}>💡</span>
            <span className="mt-1 text-xs font-bold">{ui.lamp}</span>
          </div>
        </div>
      </div>
      {!finished && lit && (
        <button type="button" autoFocus onClick={() => (setRound(round + 1), setValues({}))} className="rounded-2xl bg-teal px-6 py-3.5 text-lg font-extrabold text-white">
          ✓ {round + 1 < task.rounds.length ? `${ui.round} ${round + 2} →` : ui.done}
        </button>
      )}
      {finished && (
        <>
          <Feedback locale={locale} ok>{tr(task.why, locale)}</Feedback>
          <ContinueButton locale={locale} onClick={() => onSolved(0)} />
        </>
      )}
    </div>
  );
}

// ─────────────────────────── SWAP: bubble sort by hand ───────────────────────────
export function SwapPuzzle({ locale, task, onSolved }: Props<SwapTask>) {
  const ui = getLabsUI(locale);
  const [values, setValues] = useState(task.values);
  const [swaps, setSwaps] = useState(0);
  const [flash, setFlash] = useState<number | null>(null);
  const best = useMemo(() => inversions(task.values), [task.values]);
  const sorted = values.every((v, i) => i === 0 || values[i - 1] <= v);
  const max = Math.max(...task.values);

  function swap(i: number) {
    if (sorted) return;
    const next = [...values];
    [next[i], next[i + 1]] = [next[i + 1], next[i]];
    setValues(next);
    setSwaps(swaps + 1);
    setFlash(i);
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm font-semibold text-body">{ui.swapHint}</p>
      <div className="rounded-[22px] border border-line bg-white p-4">
        <div className="flex items-end justify-center gap-0.5 sm:gap-1">
          {values.map((v, i) => (
            <div key={i} className="flex items-end">
              <div className="flex w-9 flex-col items-center sm:w-12">
                <span className="mb-1 font-mono text-sm font-extrabold">{v}</span>
                <div className={`w-full rounded-t-lg transition-all ${sorted ? "bg-leaf" : flash === i || flash === i - 1 ? "bg-orange" : "bg-cyan"}`} style={{ height: `${30 + (v / max) * 120}px` }} />
              </div>
              {i < values.length - 1 && (
                <button type="button" disabled={sorted} onClick={() => swap(i)} aria-label={`swap ${values[i]} and ${values[i + 1]}`} className="mx-0.5 mb-2 rounded-md bg-page px-1 py-1 text-xs font-extrabold text-cyan hover:bg-cyan-soft disabled:opacity-30 sm:px-1.5">
                  ⇄
                </button>
              )}
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-sm font-bold text-body">
          {ui.swaps}: <span className={swaps > best ? "text-orange-dark" : "text-ink"}>{swaps}</span> · {ui.budget}: {best}
        </p>
        {!sorted && (
          <button type="button" onClick={() => (setValues(task.values), setSwaps(0), setFlash(null))} className="mx-auto mt-2 flex items-center gap-1 text-sm font-bold text-muted">
            <RotateCcw size={14} /> {ui.reset}
          </button>
        )}
      </div>
      {sorted && (
        <>
          <Feedback locale={locale} ok={swaps <= best}>
            <b>{ui.sorted}</b> {tr(task.why, locale)}
          </Feedback>
          <ContinueButton locale={locale} onClick={() => onSolved(Math.max(0, swaps - best) > 0 ? 1 : 0)} />
        </>
      )}
    </div>
  );
}

// ─────────────────────────── SEARCH: binary search lockers ───────────────────────────
export function SearchPuzzle({ locale, task, onSolved }: Props<SearchTask>) {
  const ui = getLabsUI(locale);
  const [peeked, setPeeked] = useState<number[]>([]);
  const [low, setLow] = useState(0);
  const [high, setHigh] = useState(task.values.length - 1);
  const found = peeked.some((i) => task.values[i] === task.target);
  const last = peeked[peeked.length - 1];

  function peek(i: number) {
    if (found || peeked.includes(i)) return;
    setPeeked([...peeked, i]);
    const v = task.values[i];
    if (v < task.target) setLow(Math.max(low, i + 1));
    if (v > task.target) setHigh(Math.min(high, i - 1));
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm font-semibold text-body">{ui.searchHint}</p>
      <div className="rounded-[22px] bg-[#0B1F24] p-4 text-white">
        <div className="mb-3 flex flex-wrap justify-between gap-2 font-bold">
          <span>
            {ui.target}: <span className="text-sun">{task.target}</span>
          </span>
          <span className={peeked.length > task.maxPeeks ? "text-orange" : "text-mint"}>
            {ui.peeks}: {peeked.length} · {ui.maxPeeks} ≤ {task.maxPeeks}
          </span>
        </div>
        <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-16">
          {task.values.map((v, i) => {
            const open = peeked.includes(i);
            const out = i < low || i > high;
            return (
              <button key={i} type="button" onClick={() => peek(i)} disabled={found || open} className={`flex h-14 flex-col items-center justify-center rounded-lg border-2 font-mono text-sm font-extrabold transition ${open ? (v === task.target ? "border-sun bg-sun text-ink" : "border-white/30 bg-white/15") : out ? "border-transparent bg-white/5 text-white/25" : "border-white/20 bg-[#16323A] hover:border-mint"}`}>
                <span className="text-[10px] font-semibold text-white/50">#{i}</span>
                {open ? v : out ? "·" : <Lock size={14} />}
              </button>
            );
          })}
        </div>
        {last !== undefined && !found && <p className="mt-3 text-center font-bold text-sun">{task.values[last] < task.target ? ui.higher : ui.lower}</p>}
      </div>
      {found && (
        <>
          <Feedback locale={locale} ok={peeked.length <= task.maxPeeks}>{tr(task.why, locale)}</Feedback>
          <ContinueButton locale={locale} onClick={() => onSolved(peeked.length > task.maxPeeks ? 1 : 0)} />
        </>
      )}
    </div>
  );
}

// ─────────────────────────── CIPHER: Caesar wheel ───────────────────────────
export function CipherPuzzle({ locale, task, onSolved }: Props<CipherTask>) {
  const ui = getLabsUI(locale);
  const [shift, setShift] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [solved, setSolved] = useState(false);
  const revealed = wrong >= 3;
  const shown = caesar(task.secret, -(revealed && !solved ? task.shift : shift));
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm font-semibold text-body">{ui.cipherHint}</p>
      <div className="rounded-[22px] bg-[#0B1F24] p-5 text-white">
        <p className="break-words font-mono text-lg tracking-wider text-white/60">{task.secret}</p>
        <p className={`mt-2 break-words font-mono text-2xl font-extrabold tracking-wider ${solved ? "text-mint" : "text-sun"}`}>{shown}</p>
        <div className="mt-4 overflow-x-auto">
          <div className="flex font-mono text-xs">
            {[...alphabet].map((ch) => (
              <span key={ch} className="w-5 shrink-0 text-center text-white/60">{ch}</span>
            ))}
          </div>
          <div className="flex font-mono text-xs font-bold">
            {[...alphabet].map((ch, i) => (
              <span key={ch} className="w-5 shrink-0 text-center text-mint">{alphabet[(i + 26 - shift) % 26]}</span>
            ))}
          </div>
        </div>
        <label className="mt-4 flex items-center gap-3 font-bold">
          {ui.shift}
          <input type="range" min={0} max={25} value={shift} disabled={solved} onChange={(e) => setShift(Number(e.target.value))} className="flex-1 accent-[#5EEAD4]" />
          <span className="w-8 text-right font-mono text-xl text-sun">{shift}</span>
        </label>
      </div>
      {solved || revealed ? (
        <>
          <Feedback locale={locale} ok={solved}>
            {!solved && <b>{ui.shift} = {task.shift}. </b>}
            {tr(task.why, locale)}
          </Feedback>
          <ContinueButton locale={locale} onClick={() => onSolved(wrong)} />
        </>
      ) : (
        <>
          {wrong > 0 && <Feedback key={wrong} locale={locale} ok={false} />}
          <CheckButton label={ui.lockShift} onClick={() => (shift === task.shift ? setSolved(true) : setWrong(wrong + 1))} />
        </>
      )}
    </div>
  );
}

// ─────────────────────────── QUERY: live SQL builder ───────────────────────────
function ResultTable({ output, locale }: { output: ReturnType<typeof runQuery>; locale: Locale }) {
  const ui = getLabsUI(locale);
  if ("error" in output) return <p className="p-3 font-mono text-sm text-danger">{output.error}</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="bg-page">
            {output.columns.map((c) => (
              <th key={c} className="whitespace-nowrap px-3 py-2 font-mono text-xs font-extrabold">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {output.rows.length === 0 && (
            <tr>
              <td className="px-3 py-3 text-muted" colSpan={output.columns.length}>{ui.noRows}</td>
            </tr>
          )}
          {output.rows.map((row, i) => (
            <tr key={i} className="border-t border-line">
              {row.map((cell, k) => (
                <td key={k} className="whitespace-nowrap px-3 py-1.5">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function QueryPuzzle({ locale, task, onSolved }: Props<QueryTask>) {
  const ui = getLabsUI(locale);
  const [parts, setParts] = useState({ select: task.select[0], where: task.where[0], groupBy: task.groupBy?.[0] ?? "", orderBy: task.orderBy[0], limit: task.limit[0] });
  const [wrong, setWrong] = useState(0);
  const [solved, setSolved] = useState(false);
  const output = runQuery(task.table, parts);
  const expected = useMemo(() => runQuery(task.table, task.answer), [task]);
  const revealed = wrong >= 3;

  const pick = (key: keyof typeof parts, label: string, options?: string[]) =>
    options && (
      <label className="flex flex-col gap-1">
        <span className="font-mono text-xs font-extrabold text-[#0F766E]">{label}</span>
        <select value={parts[key]} disabled={solved} onChange={(e) => setParts({ ...parts, [key]: e.target.value })} className="rounded-lg border-2 border-line bg-white px-2 py-2 font-mono text-sm font-bold outline-none focus:border-cyan">
          {options.map((o) => (
            <option key={o} value={o}>
              {o || "—"}
            </option>
          ))}
        </select>
      </label>
    );

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm font-semibold text-body">{ui.queryHint}</p>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-3 rounded-[22px] border border-line bg-white p-4">
          <div className="grid grid-cols-2 gap-2">
            {pick("select", "SELECT", task.select)}
            {pick("where", "WHERE", task.where)}
            {pick("groupBy", "GROUP BY", task.groupBy)}
            {pick("orderBy", "ORDER BY", task.orderBy)}
            {pick("limit", "LIMIT", task.limit)}
          </div>
          <pre className="overflow-x-auto rounded-xl bg-[#0B1F24] p-3 font-mono text-[13px] leading-relaxed text-[#A7F3D0]">{querySql(task.table.name, parts)};</pre>
        </div>
        <div className="overflow-hidden rounded-[22px] border border-line bg-white">
          <p className="border-b border-line bg-page px-3 py-2 text-xs font-extrabold uppercase tracking-wide text-muted">
            {ui.live} · {"error" in output ? 0 : output.rows.length} {ui.rows}
          </p>
          <ResultTable output={output} locale={locale} />
        </div>
      </div>
      {solved || revealed ? (
        <>
          <Feedback locale={locale} ok={solved}>
            {!solved && (
              <pre className="mb-2 whitespace-pre-wrap font-mono text-[13px]">
                {ui.answerWas}:{"\n"}
                {querySql(task.table.name, task.answer)};
              </pre>
            )}
            {tr(task.why, locale)}
          </Feedback>
          <ContinueButton locale={locale} onClick={() => onSolved(wrong)} />
        </>
      ) : (
        <>
          {wrong > 0 && <Feedback key={wrong} locale={locale} ok={false}>{ui.wrongRows}</Feedback>}
          <CheckButton label={getTechUI(locale).checkBtn} onClick={() => (sameResult(output, expected) ? setSolved(true) : setWrong(wrong + 1))} />
        </>
      )}
    </div>
  );
}
