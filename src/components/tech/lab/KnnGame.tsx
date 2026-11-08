"use client";

import { useMemo, useState } from "react";
import { tr, type Locale, type Text } from "@/i18n/config";
import { evaluate, type Item, type Label } from "@/tech/engine/knn";
import { getGamesUI } from "@/tech/gamesUi";
import type { KnnGame as KnnConfig } from "@/tech/missions";
import FeedbackPanel from "./FeedbackPanel";

// Draw an item from its numbers: colour from yellowness, shape from length and roundness.
function colour(y: number) {
  const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const red = [220, 38, 38], green = [101, 163, 13], yellow = [250, 204, 21];
  const c = y <= 5 ? mix(red, green, y / 5) : mix(green, yellow, (y - 5) / 5);
  return `rgb(${c.join(",")})`;
}
function Fruit({ f, size = 56 }: { f: Item["f"]; size?: number }) {
  const rx = 9 + f[1] * 1.9;
  const ry = Math.max(6, rx * (0.32 + f[2] * 0.068));
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" aria-hidden="true">
      <g transform={`rotate(${f[2] < 6 ? -25 : 0} 30 32)`}>
        <ellipse cx="30" cy="32" rx={rx} ry={ry} fill={colour(f[0])} stroke="#0B1F24" strokeWidth="2" />
        <ellipse cx={30 - rx / 3} cy={32 - ry / 3} rx={rx / 5} ry={ry / 5} fill="#fff" opacity="0.45" />
      </g>
      <path d="M30 14 q2 -6 6 -7" stroke="#3B2314" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Bars({ f, labels }: { f: Item["f"]; labels: string[] }) {
  return (
    <div className="flex w-full flex-col gap-0.5">
      {f.map((v, i) => (
        <div key={i} className="flex items-center gap-1 text-[10px] font-bold text-muted">
          <span className="w-14 truncate">{labels[i]}</span>
          <span className="h-1.5 flex-1 rounded-full bg-line">
            <span className="block h-1.5 rounded-full bg-cyan" style={{ width: `${v * 10}%` }} />
          </span>
        </div>
      ))}
    </div>
  );
}

// Themed missions show the item itself (e.g. a message preview) instead of a drawn fruit.
function Thing({ f, text, icon, locale, size = 56 }: { f: Item["f"]; text?: Text; icon?: string; locale: Locale; size?: number }) {
  if (!icon) return <Fruit f={f} size={size} />;
  if (!text) return <span className="text-3xl" aria-hidden="true">{icon}</span>;
  return <p className="min-h-[52px] w-full rounded-lg bg-page px-2 py-1.5 text-left text-[11.5px] leading-snug text-ink">{tr(text, locale)}</p>;
}

// Label → train a real k-NN → test on unseen items, with an overfitting toggle.
export default function KnnGame({ locale, game, cleared, onCleared }: { locale: Locale; game: KnnConfig; cleared: boolean; onCleared: (mistakes: number) => void }) {
  const ui = getGamesUI(locale);
  const th = game.theme;
  const feats = th ? th.feats.map((f) => tr(f, locale)) : [ui.featYellow, ui.featLength, ui.featRound];
  const ic = { A: th?.a.icon ?? "🍎", B: th?.b.icon ?? "🍌" };
  const mapTitle = th ? `${feats[0]} → · ${feats[2]} ↑` : ui.mapTitle;
  const [labels, setLabels] = useState<Record<string, Label>>(cleared ? Object.fromEntries(game.train.map((t) => [t.id, t.truth])) : {});
  const [k, setK] = useState<1 | 5>(5);
  const [result, setResult] = useState<ReturnType<typeof evaluate> | null>(null);
  const [runs, setRuns] = useState(0);
  const [showExp, setShowExp] = useState(false);
  const all = Object.keys(labels).length === game.train.length;

  const experiment = useMemo(() => {
    const truth = Object.fromEntries(game.train.map((t) => [t.id, t.truth])) as Record<string, Label>;
    const noisy = { ...truth, ...Object.fromEntries(game.noisy.map((id) => [id, truth[id] === "A" ? "B" : "A"])) } as Record<string, Label>;
    return ([1, 5] as const).map((kk) => ({ k: kk, clean: evaluate(game.train, truth, game.test, kk), noisy: evaluate(game.train, noisy, game.test, kk) }));
  }, [game]);

  function label(id: string, l: Label) {
    if (cleared) return;
    setLabels({ ...labels, [id]: l });
    setResult(null);
  }

  function train() {
    const r = evaluate(game.train, labels, game.test, k);
    setResult(r);
    setRuns(runs + 1);
    if (r.test.pct >= game.pass && !cleared) onCleared(runs);
  }

  // feature map: x = yellowness, y = roundness
  const px = (v: number) => 20 + v * 26;
  const py = (v: number) => 280 - v * 26;

  return (
    <div className="flex flex-col gap-4">
      <section className="rounded-[22px] border border-line bg-white p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-extrabold">{ui.knnLabelTitle}</h3>
          <span className="rounded-full bg-[#FCE7F3] px-3 py-1 text-sm font-bold text-[#9D174D]">{ui.labeled(Object.keys(labels).length, game.train.length)}</span>
        </div>
        <p className="mb-3 text-sm text-body">{th ? tr(th.help, locale) : ui.knnLabelHelp}</p>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {game.train.map((item, i) => (
            <li key={item.id} className={`flex flex-col items-center gap-1.5 rounded-2xl border-2 p-2 ${labels[item.id] ? "border-[#F9A8D4] bg-[#FDF2F8]" : "border-line"}`}>
              <span className="self-start text-[10px] font-bold text-muted">#{i + 1}</span>
              <Thing f={item.f} text={item.text} icon={th ? ic.A : undefined} locale={locale} />
              <Bars f={item.f} labels={feats} />
              <div className="grid w-full grid-cols-2 gap-1">
                {(["A", "B"] as const).map((l) => (
                  <button key={l} type="button" disabled={cleared} aria-pressed={labels[item.id] === l} aria-label={`#${i + 1} ${l}`} onClick={() => label(item.id, l)} className={`rounded-lg border-2 py-1 text-sm font-extrabold ${labels[item.id] === l ? (l === "A" ? "border-danger bg-danger text-white" : "border-sun bg-sun text-ink") : "border-line hover:bg-page"}`}>
                    {l} {ic[l]}
                  </button>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-[22px] border border-line bg-white p-4">
        <h3 className="mb-3 font-display text-lg font-extrabold">{ui.knnTrainTitle}</h3>
        <div className="flex flex-wrap items-center gap-2">
          {([1, 5] as const).map((kk) => (
            <button key={kk} type="button" aria-pressed={k === kk} onClick={() => (setK(kk), setResult(null))} className={`rounded-xl border-2 px-3 py-2 text-sm font-bold ${k === kk ? "border-[#9D174D] bg-[#FCE7F3] text-[#9D174D]" : "border-line"}`}>
              {kk === 1 ? ui.k1 : ui.k5}
            </button>
          ))}
          <button type="button" disabled={!all} onClick={train} className="ml-auto rounded-xl bg-[#BE185D] px-5 py-2.5 font-extrabold text-white shadow-[0_4px_0_#831843] disabled:opacity-50">
            {all ? ui.trainBtn : ui.needLabels}
          </button>
        </div>

        {result && (
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div className="flex flex-col gap-3">
              {[
                { label: ui.trainAcc, v: result.train },
                { label: ui.testAcc, v: result.test },
              ].map((row) => (
                <div key={row.label}>
                  <p className="flex justify-between text-sm font-bold">
                    <span>{row.label}</span>
                    <span>
                      {row.v.right}/{row.v.total} · {row.v.pct}%
                    </span>
                  </p>
                  <div className="mt-1 h-3 rounded-full bg-line">
                    <div className={`h-3 rounded-full ${row.v.pct >= game.pass ? "bg-leaf" : "bg-orange"}`} style={{ width: `${row.v.pct}%` }} />
                  </div>
                </div>
              ))}
              <p className="text-xs font-extrabold uppercase tracking-wide text-muted">{ui.predictions}</p>
              <ul className="grid grid-cols-3 gap-2">
                {result.predictions.map((p) => {
                  const item = game.test.find((t) => t.id === p.id)!;
                  const ok = p.predicted === p.actual;
                  return (
                    <li key={p.id} className={`flex flex-col items-center rounded-xl border-2 p-1.5 text-xs font-bold ${ok ? "border-leaf bg-leaf-soft" : "border-danger bg-danger/10"}`}>
                      {th ? <span className="line-clamp-3 min-h-[42px] text-left text-[10.5px] font-semibold leading-snug text-ink">{item.text ? tr(item.text, locale) : "•"}</span> : <Fruit f={item.f} size={44} />}
                      <span>
                        {ui.robotSays}: {ic[p.predicted]}
                      </span>
                      <span className="text-muted">
                        {ui.really}: {ic[p.actual]} {ok ? "✓" : "✗"}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <figure>
              <figcaption className="mb-1 text-xs font-bold text-muted">{mapTitle}</figcaption>
              <svg viewBox="0 0 300 300" className="w-full max-w-[300px] rounded-xl bg-page" role="img" aria-label={mapTitle}>
                <line x1="20" y1="280" x2="290" y2="280" stroke="#94A3B8" />
                <line x1="20" y1="280" x2="20" y2="10" stroke="#94A3B8" />
                {game.train.map((t) => (
                  <circle key={t.id} cx={px(t.f[0])} cy={py(t.f[2])} r="7" fill={labels[t.id] === "A" ? "#DC2626" : "#FACC15"} stroke="#0B1F24" strokeWidth="1.5" />
                ))}
                {result.predictions.map((p) => {
                  const t = game.test.find((x) => x.id === p.id)!;
                  return <rect key={p.id} x={px(t.f[0]) - 6} y={py(t.f[2]) - 6} width="12" height="12" fill="#fff" stroke={p.predicted === "A" ? "#DC2626" : "#CA8A04"} strokeWidth="3" />;
                })}
              </svg>
              <p className="mt-1 text-[11px] text-muted">● {ui.legendTrain} · ▢ {ui.legendTest}</p>
            </figure>
          </div>
        )}
        {result && <div className="mt-4">{result.test.pct >= game.pass ? <FeedbackPanel tone="good" title={ui.knnPass} /> : <FeedbackPanel tone="bad" title={ui.knnFail} />}</div>}
        {result && k === 1 && result.train.pct === 100 && <p className="mt-3 rounded-xl bg-[#FDF2F8] p-3 text-sm">💡 {ui.overfitNote}</p>}
      </section>

      <section className="rounded-[22px] border border-line bg-white p-4">
        <button type="button" onClick={() => setShowExp(!showExp)} aria-expanded={showExp} className="w-full text-left font-extrabold">
          {ui.experiment}
        </button>
        {showExp && (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[320px] text-left text-sm">
              <thead>
                <tr className="bg-page">
                  <th className="px-3 py-2" />
                  <th className="px-3 py-2">
                    {ui.expCorrect} · {ui.trainAcc}
                  </th>
                  <th className="px-3 py-2">{ui.testAcc}</th>
                  <th className="px-3 py-2">
                    {ui.expNoisy} · {ui.trainAcc}
                  </th>
                  <th className="px-3 py-2">{ui.testAcc}</th>
                </tr>
              </thead>
              <tbody>
                {experiment.map((row) => (
                  <tr key={row.k} className="border-t border-line">
                    <td className="px-3 py-2 font-bold">k = {row.k}</td>
                    <td className="px-3 py-2">{row.clean.train.pct}%</td>
                    <td className="px-3 py-2">{row.clean.test.pct}%</td>
                    <td className="px-3 py-2">{row.noisy.train.pct}%</td>
                    <td className={`px-3 py-2 font-extrabold ${row.noisy.test.pct < game.pass ? "text-danger" : "text-leaf"}`}>{row.noisy.test.pct}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-xs text-body">{ui.overfitNote}</p>
          </div>
        )}
      </section>
    </div>
  );
}
