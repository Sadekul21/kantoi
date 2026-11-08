"use client";

import { useMemo, useState } from "react";
import { tr, type Locale } from "@/i18n/config";
import { cleanedTable } from "@/tech/engine/dataClean";
import { runQuery } from "@/tech/engines";
import { getGamesUI } from "@/tech/gamesUi";
import type { ChartGame as ChartConfig } from "@/tech/missions";
import FeedbackPanel from "./FeedbackPanel";

const COLORS = ["#0E7490", "#F59E0B", "#7C3AED", "#16A34A", "#DC2626"];

function Chart({ kind, labels, values }: { kind: "bar" | "line" | "pie"; labels: string[]; values: number[] }) {
  const max = Math.max(...values);
  if (kind === "pie") {
    const total = values.reduce((a, b) => a + b, 0);
    const starts = values.map((_, i) => -Math.PI / 2 + (values.slice(0, i).reduce((a, b) => a + b, 0) / total) * Math.PI * 2);
    return (
      <svg viewBox="0 0 320 220" className="w-full" role="img" aria-label="pie chart">
        {values.map((v, i) => {
          const a = (v / total) * Math.PI * 2;
          const x1 = 110 + 90 * Math.cos(starts[i]), y1 = 110 + 90 * Math.sin(starts[i]);
          const x2 = 110 + 90 * Math.cos(starts[i] + a), y2 = 110 + 90 * Math.sin(starts[i] + a);
          return <path key={i} d={`M110 110 L${x1} ${y1} A90 90 0 ${a > Math.PI ? 1 : 0} 1 ${x2} ${y2} Z`} fill={COLORS[i % 5]} stroke="#fff" strokeWidth="2" />;
        })}
        {labels.map((l, i) => (
          <g key={l} transform={`translate(220 ${40 + i * 26})`}>
            <rect width="12" height="12" fill={COLORS[i % 5]} rx="2" />
            <text x="18" y="11" fontSize="12" fontWeight="700" fill="#0B1F24">{l}</text>
          </g>
        ))}
      </svg>
    );
  }
  const w = 300 / labels.length;
  const y = (v: number) => 190 - (v / max) * 160;
  return (
    <svg viewBox="0 0 320 220" className="w-full" role="img" aria-label={`${kind} chart`}>
      <line x1="10" y1="190" x2="315" y2="190" stroke="#94A3B8" />
      {kind === "bar"
        ? values.map((v, i) => (
            <g key={i}>
              <rect x={14 + i * w + w * 0.15} y={y(v)} width={w * 0.7} height={190 - y(v)} rx="6" fill={COLORS[i % 5]} />
              <text x={14 + i * w + w / 2} y={y(v) - 6} textAnchor="middle" fontSize="12" fontWeight="800" fill="#0B1F24">{v}</text>
            </g>
          ))
        : (
          <>
            <polyline points={values.map((v, i) => `${14 + i * w + w / 2},${y(v)}`).join(" ")} fill="none" stroke="#0E7490" strokeWidth="3" />
            {values.map((v, i) => (
              <g key={i}>
                <circle cx={14 + i * w + w / 2} cy={y(v)} r="5" fill="#0E7490" />
                <text x={14 + i * w + w / 2} y={y(v) - 10} textAnchor="middle" fontSize="12" fontWeight="800" fill="#0B1F24">{v}</text>
              </g>
            ))}
          </>
        )}
      {labels.map((l, i) => (
        <text key={l} x={14 + i * w + w / 2} y="208" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">{l}</text>
      ))}
    </svg>
  );
}

// Choose the chart that fits the question, then the conclusion the data really supports.
export default function ChartGame({ locale, game, cleared, onCleared }: { locale: Locale; game: ChartConfig; cleared: boolean; onCleared: (mistakes: number) => void }) {
  const ui = getGamesUI(locale);
  const data = useMemo(() => {
    const out = runQuery(cleanedTable(game.table), { select: "city, AVG(sales)", where: "", groupBy: "city", orderBy: "AVG(sales) DESC", limit: "" });
    return "error" in out ? { labels: [], values: [] } : { labels: out.rows.map((r) => String(r[0])), values: out.rows.map((r) => Number(r[1])) };
  }, [game.table]);
  const [kind, setKind] = useState<"bar" | "line" | "pie" | null>(cleared ? game.best : null);
  const [claim, setClaim] = useState<number | null>(cleared ? game.claims.findIndex((c) => c.correct) : null);
  const [checked, setChecked] = useState(cleared);
  const [misses, setMisses] = useState(0);
  const good = kind === game.best && claim !== null && game.claims[claim].correct;

  function check() {
    setChecked(true);
    if (good) onCleared(misses);
    else setMisses(misses + 1);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-[18px] border-2 border-[#99F6E4] bg-[#F0FDFA] p-4 font-display text-lg font-extrabold">❓ {tr(game.question, locale)}</div>
      <section className="rounded-[18px] border border-line bg-white p-4">
        <p className="mb-2 text-sm font-extrabold">{ui.chartPick}</p>
        <div className="grid grid-cols-3 gap-2">
          {(["bar", "line", "pie"] as const).map((k) => (
            <button key={k} type="button" disabled={cleared} aria-pressed={kind === k} onClick={() => (setKind(k), setChecked(false))} className={`rounded-xl border-2 px-2 py-2 text-sm font-bold ${kind === k ? "border-teal bg-cyan-soft" : "border-line hover:bg-page"}`}>
              {ui.chartNames[k]}
            </button>
          ))}
        </div>
        {kind && (
          <div className="mt-3 grid items-center gap-3 sm:grid-cols-[1fr_1fr]">
            <Chart kind={kind} labels={data.labels} values={data.values} />
            <p className={`rounded-xl p-3 text-sm ${kind === game.best ? "bg-leaf-soft" : "bg-[#FFF4EC]"}`}>{ui.chartWhy[kind]}</p>
          </div>
        )}
      </section>
      <section className="rounded-[18px] border border-line bg-white p-4">
        <p className="mb-2 text-sm font-extrabold">{ui.claimPick}</p>
        <div className="flex flex-col gap-2">
          {game.claims.map((c, i) => (
            <button key={i} type="button" disabled={cleared} aria-pressed={claim === i} onClick={() => (setClaim(i), setChecked(false))} className={`rounded-xl border-2 px-3 py-2.5 text-left text-sm font-semibold ${claim === i ? "border-teal bg-cyan-soft" : "border-line hover:bg-page"}`}>
              {tr(c.text, locale)}
            </button>
          ))}
        </div>
      </section>
      {checked && claim !== null && kind && (
        <FeedbackPanel tone={good ? "good" : "bad"} title={good ? ui.chartDone : ui.wrongAction}>
          {kind !== game.best && <p>📊 {ui.chartWhy[kind]}</p>}
          <p>💬 {tr(game.claims[claim].why, locale)}</p>
        </FeedbackPanel>
      )}
      {!cleared && (
        <button type="button" disabled={!kind || claim === null} onClick={check} className="rounded-2xl bg-teal px-6 py-3.5 text-lg font-extrabold text-white disabled:opacity-50">
          {kind && claim !== null ? ui.checkChart : ui.needBoth}
        </button>
      )}
    </div>
  );
}
