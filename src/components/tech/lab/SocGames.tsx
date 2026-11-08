"use client";

import { useMemo, useState } from "react";
import { ArrowUp, CheckCircle2, Trash2, XCircle } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { sandbox, topTalkers, type LogLine, type Rule, type Verdict } from "@/tech/engine/firewall";
import { getGamesUI } from "@/tech/gamesUi";
import type { FirewallGame, LogsGame } from "@/tech/missions";
import FeedbackPanel from "./FeedbackPanel";

function LogTable({ logs, highlight, title }: { logs: LogLine[]; highlight?: string | null; title: string }) {
  return (
    <div className="overflow-hidden rounded-[18px] border border-[#1F3B4D] bg-[#0B1A26]">
      <p className="border-b border-white/10 px-3 py-2 font-mono text-xs font-bold text-[#7DD3FC]">{title}</p>
      <div className="max-h-64 overflow-auto">
        <table className="w-full min-w-[480px] text-left font-mono text-[12px]">
          <tbody>
            {logs.map((l, i) => {
              const bad = /^(401|403)|fail/i.test(l.status);
              return (
                <tr key={i} className={`border-b border-white/5 ${highlight === l.src ? "bg-[#FFD23F]/15" : ""}`}>
                  <td className="px-3 py-1 text-white/50">{l.time}</td>
                  <td className="px-2 py-1 text-[#A5F3FC]">{l.src}</td>
                  <td className="px-2 py-1 text-white/70">:{l.port}</td>
                  <td className="px-2 py-1 text-white/90">{l.request}</td>
                  <td className={`px-2 py-1 font-bold ${bad ? "text-[#F87171]" : "text-[#4ADE80]"}`}>{l.status}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Step 1: read the log, compare sources, flag the attacker.
export function LogsHunt({ locale, game, cleared, onCleared }: { locale: Locale; game: LogsGame; cleared: boolean; onCleared: (mistakes: number) => void }) {
  const ui = getGamesUI(locale);
  const talkers = useMemo(() => topTalkers(game.logs), [game.logs]);
  const [picked, setPicked] = useState<string | null>(cleared ? game.attacker : null);
  const [note, setNote] = useState<{ tone: "good" | "bad"; text: string } | null>(cleared ? { tone: "good", text: ui.rightIp(game.attacker) } : null);
  const [misses, setMisses] = useState(0);

  function flag() {
    if (!picked || cleared) return;
    if (picked === game.attacker) {
      setNote({ tone: "good", text: ui.rightIp(picked) });
      onCleared(misses);
    } else {
      setMisses(misses + 1);
      setNote({ tone: "bad", text: picked === game.busy ? ui.busyNote(picked) : ui.wrongIp(picked) });
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <LogTable logs={game.logs} highlight={picked} title={ui.logTitle} />
      <div className="rounded-[18px] border border-line bg-white p-4">
        <p className="mb-2 text-xs font-extrabold uppercase tracking-wide text-muted">{ui.talkers}</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {talkers.map((t) => (
            <button key={t.src} type="button" disabled={cleared} onClick={() => (setPicked(t.src), setNote(null))} aria-pressed={picked === t.src} className={`flex items-center justify-between gap-2 rounded-xl border-2 px-3 py-2 text-left text-sm ${picked === t.src ? "border-orange bg-[#FFF4EC]" : "border-line hover:bg-page"}`}>
              <span className="font-mono font-bold">{t.src}</span>
              <span className="text-xs text-body">
                {t.total} {ui.requests} · <b className={t.failed ? "text-danger" : ""}>{t.failed}</b> {ui.failedReq} · {t.ports.size} {ui.ports}
              </span>
            </button>
          ))}
        </div>
        {!cleared && (
          <button type="button" disabled={!picked} onClick={flag} className="mt-3 w-full rounded-xl bg-[#0F3D3E] px-4 py-3 font-extrabold text-white disabled:opacity-50">
            {picked ? `🚩 ${ui.flag}: ${picked}` : ui.pickIp}
          </button>
        )}
      </div>
      {note && <FeedbackPanel tone={note.tone} title={note.text} />}
    </div>
  );
}

// Step 2: write first-match firewall rules and test them against sandbox traffic.
export function FirewallLab({ locale, game, cleared, onCleared }: { locale: Locale; game: FirewallGame; cleared: boolean; onCleared: (mistakes: number) => void }) {
  const ui = getGamesUI(locale);
  const sources = useMemo(() => ["any", ...Array.from(new Set(game.logs.map((l) => l.src)))], [game.logs]);
  const [rules, setRules] = useState<Rule[]>([{ action: "allow", src: "any", port: "any" }]);
  const [fallback, setFallback] = useState<"allow" | "deny">("allow");
  const [results, setResults] = useState<Verdict[] | null>(null);
  const [runs, setRuns] = useState(0);
  const okCount = results?.filter((r) => r.ok).length ?? 0;
  const passed = results !== null && okCount === results.length;

  const update = (i: number, patch: Partial<Rule>) => {
    setRules(rules.map((r, k) => (k === i ? { ...r, ...patch } : r)));
    setResults(null);
  };

  function test() {
    const r = sandbox(rules, fallback, game.packets);
    setResults(r);
    setRuns(runs + 1);
    if (r.every((v) => v.ok) && !cleared) onCleared(runs);
  }

  const problems = results ? Array.from(new Set(results.filter((r) => !r.ok).map((r) => r.packet.who))) : [];

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-[18px] border border-line bg-white p-4">
        <p className="mb-3 text-sm font-extrabold">{ui.rules}</p>
        <div className="flex flex-col gap-2">
          {rules.map((r, i) => (
            <div key={i} className="flex flex-wrap items-center gap-2 rounded-xl bg-page p-2">
              <span className="w-6 text-center font-mono text-xs font-bold text-muted">{i + 1}</span>
              <select aria-label={`${ui.action} ${i + 1}`} value={r.action} disabled={cleared} onChange={(e) => update(i, { action: e.target.value as Rule["action"] })} className={`rounded-lg border-2 px-2 py-1.5 text-sm font-bold ${r.action === "deny" ? "border-danger/50 text-danger" : "border-leaf/50 text-leaf"}`}>
                <option value="allow">{ui.allowWord}</option>
                <option value="deny">{ui.denyWord}</option>
              </select>
              <select aria-label={`${ui.source} ${i + 1}`} value={r.src} disabled={cleared} onChange={(e) => update(i, { src: e.target.value })} className="min-w-0 flex-1 rounded-lg border-2 border-line px-2 py-1.5 font-mono text-sm">
                {sources.map((s) => (
                  <option key={s} value={s}>
                    {s === "any" ? ui.anyWord : s}
                  </option>
                ))}
              </select>
              <select aria-label={`${ui.port} ${i + 1}`} value={String(r.port)} disabled={cleared} onChange={(e) => update(i, { port: e.target.value === "any" ? "any" : Number(e.target.value) })} className="rounded-lg border-2 border-line px-2 py-1.5 font-mono text-sm">
                <option value="any">{ui.anyWord}</option>
                {game.ports.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
              <button type="button" aria-label={`${ui.moveUp} ${i + 1}`} disabled={cleared || i === 0} onClick={() => (setRules(rules.map((x, k) => (k === i - 1 ? rules[i] : k === i ? rules[i - 1] : x))), setResults(null))} className="rounded-lg p-1.5 hover:bg-white disabled:opacity-30">
                <ArrowUp size={16} />
              </button>
              <button type="button" aria-label={`${ui.removeRule} ${i + 1}`} disabled={cleared || rules.length === 1} onClick={() => (setRules(rules.filter((_, k) => k !== i)), setResults(null))} className="rounded-lg p-1.5 text-danger hover:bg-white disabled:opacity-30">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" disabled={cleared || rules.length >= 6} onClick={() => (setRules([...rules, { action: "deny", src: "any", port: "any" }]), setResults(null))} className="rounded-lg border-2 border-dashed border-line px-3 py-1.5 text-sm font-bold disabled:opacity-40">
            {ui.addRule}
          </button>
          <label className="ml-auto flex items-center gap-2 text-sm font-bold">
            {ui.fallback}
            <select value={fallback} disabled={cleared} onChange={(e) => (setFallback(e.target.value as "allow" | "deny"), setResults(null))} className="rounded-lg border-2 border-line px-2 py-1.5">
              <option value="allow">{ui.allowWord}</option>
              <option value="deny">{ui.denyWord}</option>
            </select>
          </label>
        </div>
        {!cleared && (
          <button type="button" onClick={test} className="mt-3 w-full rounded-xl bg-[#0F3D3E] px-4 py-3 font-extrabold text-white">
            {ui.runSandbox}
          </button>
        )}
      </div>

      {results && (
        <div className="overflow-hidden rounded-[18px] border border-line bg-white">
          <p className="border-b border-line bg-page px-3 py-2 text-xs font-extrabold uppercase tracking-wide text-muted">
            {ui.sandboxTitle} · {ui.fwScore(okCount, results.length)}
          </p>
          <ul className="divide-y divide-line">
            {results.map((r, i) => (
              <li key={i} className="flex flex-wrap items-center gap-2 px-3 py-2 text-sm">
                {r.ok ? <CheckCircle2 size={16} className="text-leaf" /> : <XCircle size={16} className="text-danger" />}
                <span className="font-mono">{r.packet.src}</span>
                <span className="font-mono text-muted">→ :{r.packet.port}</span>
                <span className="text-xs text-body">({ui.who[r.packet.who]})</span>
                <span className={`ml-auto rounded-full px-2 py-0.5 text-xs font-bold ${r.action === "allow" ? "bg-leaf-soft text-leaf" : "bg-danger/10 text-danger"}`}>
                  {r.action === "allow" ? ui.allowedTo : ui.blockedTo} · {ui.byRule(r.rule)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {results && !passed && (
        <FeedbackPanel tone="bad" title={ui.fwScore(okCount, results.length)}>
          <ul className="list-disc pl-5">
            {problems.map((w) => (
              <li key={w}>{ui.fwFix[w]}</li>
            ))}
          </ul>
        </FeedbackPanel>
      )}
      {(passed || cleared) && <FeedbackPanel tone="good" title={ui.fwPass} />}
    </div>
  );
}
