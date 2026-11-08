"use client";

import { useRef, useState } from "react";
import { CheckCircle2, Circle, XCircle } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { canConnect, linked, ping, type Cable, type Device, type NetState, type PingResult } from "@/tech/engine/network";
import { getGamesUI, type NetCtx } from "@/tech/gamesUi";
import type { NetworkGame as NetworkConfig } from "@/tech/missions";
import FeedbackPanel from "./FeedbackPanel";

const icon: Record<Device["kind"], string> = { pc: "🖥️", switch: "🔀", router: "📡", server: "🗄️" };

// "192.168.1.1" + "255.255.255.0" → "192.168.1.0/24", for explaining the router's view of the LAN.
function lanLabel(ip?: string, mask?: string) {
  if (!ip || !mask) return "";
  const a = ip.split(".").map(Number), m = mask.split(".").map(Number);
  const bits = m.reduce((n, x) => n + x.toString(2).replace(/0/g, "").length, 0);
  return `${a.map((x, i) => x & m[i]).join(".")}/${bits}`;
}

// Cable up the LAN, fix IP settings, and ping the server until every PC gets a reply.
export default function NetworkGame({ locale, game, cleared, onCleared }: { locale: Locale; game: NetworkConfig; cleared: boolean; onCleared: (mistakes: number) => void }) {
  const ui = getGamesUI(locale);
  const [net, setNet] = useState<NetState>(game.state);
  const [selected, setSelected] = useState<string | null>(null);
  const [connecting, setConnecting] = useState<string | null>(null);
  const [drag, setDrag] = useState<{ from: string; x: number; y: number } | null>(null);
  const [note, setNote] = useState<{ tone: "good" | "bad"; title: string } | null>(null);
  const [results, setResults] = useState<Record<string, PingResult>>({});
  const [log, setLog] = useState<{ from: string; r: PingResult }[]>([]);
  const [source, setSource] = useState("pc1");
  const [fails, setFails] = useState(0);
  const svgRef = useRef<SVGSVGElement>(null);
  const pcs = net.devices.filter((d) => d.kind === "pc");
  const dev = (id: string) => net.devices.find((d) => d.id === id)!;
  const sel = selected ? dev(selected) : null;
  const last = log[0];
  const lastHops = last?.r.hops ?? [];

  // Any change to cables or settings means old ping results no longer count.
  function change(next: NetState) {
    if (cleared) return;
    setNet(next);
    setResults({});
  }

  function addCable(a: string, b: string) {
    if (linked(net, a, b)) return;
    if (!canConnect(net, a, b)) {
      setNote({ tone: "bad", title: ui.badConnect });
      return;
    }
    change({ ...net, cables: [...net.cables, [a, b] as Cable] });
    setNote({ tone: "good", title: ui.cableAdded });
  }

  function removeCable(i: number) {
    change({ ...net, cables: net.cables.filter((_, k) => k !== i) });
    setNote({ tone: "good", title: ui.cableRemoved });
  }

  function setField(field: "ip" | "mask" | "gateway" | "dns", value: string) {
    if (!sel) return;
    change({ ...net, devices: net.devices.map((d) => (d.id === sel.id ? { ...d, [field]: value } : d)) });
  }

  function runPing() {
    const r = ping(net, source, game.target, game.hostName);
    const next = { ...results, [source]: r };
    setResults(next);
    setLog([{ from: source, r }, ...log].slice(0, 5));
    setNote(null);
    if (!r.ok) setFails(fails + 1);
    if (!cleared && pcs.every((p) => next[p.id]?.ok)) onCleared(fails);
  }

  const router = net.devices.find((d) => d.kind === "router");
  const server = net.devices.find((d) => d.kind === "server");
  const ctx: NetCtx = { host: game.hostName ?? "", dns: server?.ip ?? "", lan: lanLabel(router?.lanIp, router?.lanMask) };

  const toSvg = (e: React.PointerEvent) => {
    const svg = svgRef.current!;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM()!.inverse());
    return { x: p.x, y: p.y };
  };
  const hit = (x: number, y: number) => net.devices.find((d) => Math.abs(d.x - x) < 42 && Math.abs(d.y - y) < 36);

  const reason = (r: PingResult, from: string) => {
    if (r.ok) return ui.reply(game.hostName ? `${game.hostName} [${game.target}]` : game.target);
    const fn = ui.reasons[r.reason] as (d: string, c: NetCtx) => string;
    return fn(r.reason === "noCable" ? dev(from).label : (r.detail ?? ""), ctx);
  };
  const onPath = (a: string, b: string) => {
    for (let i = 0; i < lastHops.length - 1; i++) if ((lastHops[i] === a && lastHops[i + 1] === b) || (lastHops[i] === b && lastHops[i + 1] === a)) return true;
    return false;
  };

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm font-semibold text-body">{ui.cableHelp}</p>
      <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
        <div className="rounded-[22px] border-4 border-[#7C2D12] bg-[#1C1917] p-2">
          <svg
            ref={svgRef}
            viewBox="0 0 600 360"
            className="w-full touch-none select-none"
            role="img"
            aria-label="Network map"
            onPointerMove={(e) => drag && setDrag({ ...drag, ...toSvg(e) })}
            onPointerUp={(e) => {
              if (!drag) return;
              const p = toSvg(e);
              const target = hit(p.x, p.y);
              if (target && target.id !== drag.from) addCable(drag.from, target.id);
              else if (target?.id === drag.from) {
                if (connecting && connecting !== target.id) {
                  addCable(connecting, target.id);
                  setConnecting(null);
                } else setSelected(target.id);
              }
              setDrag(null);
            }}
            onPointerLeave={() => setDrag(null)}
          >
            {net.cables.map(([a, b], i) => {
              const da = dev(a), db = dev(b);
              const path = onPath(a, b);
              return (
                <g key={`${a}-${b}`}>
                  <line x1={da.x} y1={da.y} x2={db.x} y2={db.y} stroke={path ? (last?.r.ok ? "#4ADE80" : "#FB923C") : "#A8A29E"} strokeWidth={path ? 5 : 3} />
                  <line
                    x1={da.x}
                    y1={da.y}
                    x2={db.x}
                    y2={db.y}
                    stroke="transparent"
                    strokeWidth="18"
                    className={cleared ? "" : "cursor-pointer"}
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => removeCable(i)}
                  >
                    <title>unplug</title>
                  </line>
                </g>
              );
            })}
            {drag && <line x1={dev(drag.from).x} y1={dev(drag.from).y} x2={drag.x} y2={drag.y} stroke="#FDBA74" strokeWidth="3" strokeDasharray="6 6" pointerEvents="none" />}
            {net.devices.map((d) => {
              const failHere = last && !last.r.ok && lastHops[lastHops.length - 1] === d.id;
              return (
                <g
                  key={d.id}
                  transform={`translate(${d.x} ${d.y})`}
                  className="cursor-pointer"
                  onPointerDown={(e) => {
                    if (cleared) return setSelected(d.id);
                    (e.target as Element).releasePointerCapture?.(e.pointerId);
                    setDrag({ from: d.id, ...toSvg(e) });
                  }}
                >
                  <rect x="-40" y="-30" width="80" height="60" rx="12" fill={selected === d.id ? "#FFEDD5" : connecting === d.id ? "#FED7AA" : "#FAFAF9"} stroke={failHere ? "#EF4444" : selected === d.id ? "#EA580C" : "#57534E"} strokeWidth={failHere || selected === d.id ? 4 : 2} />
                  <text y="-4" textAnchor="middle" fontSize="22">
                    {icon[d.kind]}
                  </text>
                  <text y="18" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1C1917">
                    {d.label}
                  </text>
                  <text y="44" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#FDBA74">
                    {d.ip ?? d.lanIp ?? ""}
                  </text>
                  {d.kind === "pc" && results[d.id] && (
                    <text x="34" y="-20" textAnchor="middle" fontSize="16">
                      {results[d.id].ok ? "✅" : "❌"}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <aside className="flex flex-col gap-3 rounded-[22px] border border-line bg-white p-4">
          <p className="text-xs font-extrabold uppercase tracking-wide text-muted">{ui.settings}</p>
          {!sel ? (
            <p className="text-sm text-body">{ui.selectDevice}</p>
          ) : (
            <>
              <p className="font-display text-lg font-extrabold">
                {icon[sel.kind]} {sel.label}
              </p>
              {sel.kind === "pc" ? (
                (["ip", "mask", "gateway", "dns"] as const).map((field) => (
                  <label key={field} className="flex flex-col gap-1 text-xs font-bold">
                    {field === "ip" ? ui.ipAddr : field === "mask" ? ui.maskLbl : field === "gateway" ? ui.gatewayLbl : ui.dnsLbl}
                    <input value={sel[field] ?? ""} onChange={(e) => setField(field, e.target.value)} disabled={cleared} spellCheck={false} inputMode="decimal" className="rounded-lg border-2 border-line px-2 py-1.5 font-mono text-sm outline-none focus:border-orange" />
                  </label>
                ))
              ) : (
                <div className="font-mono text-xs leading-relaxed text-body">
                  {sel.lanIp && <p>LAN: {sel.lanIp} / {sel.lanMask}</p>}
                  {sel.wanIp && <p>Server side: {sel.wanIp} / {sel.wanMask}</p>}
                  {sel.ip && (
                    <p>
                      IP: {sel.ip} / {sel.mask}
                      <br />
                      GW: {sel.gateway}
                    </p>
                  )}
                  {sel.kind === "switch" && <p>Layer 2 · no IP needed</p>}
                  <p className="mt-1 font-sans font-semibold text-muted">{ui.readonlyIsp}</p>
                </div>
              )}
              {!cleared &&
                (connecting === sel.id ? (
                  <button type="button" onClick={() => setConnecting(null)} className="rounded-lg border-2 border-line px-3 py-1.5 text-sm font-bold">
                    {ui.cancel} — {ui.pickTarget}
                  </button>
                ) : (
                  <button type="button" onClick={() => setConnecting(sel.id)} className="rounded-lg border-2 border-orange px-3 py-1.5 text-sm font-bold text-orange-dark">
                    {ui.connect}
                  </button>
                ))}
            </>
          )}
        </aside>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-[22px] border border-line bg-white p-4">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-wide text-muted">{ui.pingTool}</p>
          <div className="flex flex-wrap items-end gap-2">
            <label className="flex flex-col gap-1 text-xs font-bold">
              {ui.pingFrom}
              <select value={source} onChange={(e) => setSource(e.target.value)} className="rounded-lg border-2 border-line px-2 py-1.5 font-semibold">
                {pcs.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>
            <button type="button" onClick={runPing} className="flex-1 rounded-xl bg-[#C2410C] px-4 py-2.5 font-mono font-extrabold text-white shadow-[0_4px_0_#7C2D12]">
              {ui.pingBtn(game.hostName ?? game.target)}
            </button>
          </div>
          <div className="mt-3 flex min-h-[90px] flex-col gap-2 rounded-xl bg-[#1C1917] p-3 font-mono text-[12.5px] leading-relaxed text-[#E7E5E4]" aria-live="polite">
            {log.length === 0 && <span className="text-white/50">C:\&gt; ping {game.hostName ?? game.target}</span>}
            {log.map((entry, i) => (
              <div key={i} className={i === 0 ? "" : "opacity-50"}>
                <span className="text-[#FDBA74]">
                  {dev(entry.from).label}&gt; ping {game.hostName ?? game.target}
                </span>
                <br />
                <span className={entry.r.ok ? "text-[#4ADE80]" : "text-[#FCA5A5]"}>
                  {entry.r.ok ? reason(entry.r, entry.from) : `${ui.timedOut} ${reason(entry.r, entry.from)}`}
                </span>
                <br />
                <span className="text-white/50">{entry.r.hops.map((h) => dev(h).label).join(" → ")}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-[22px] border border-line bg-white p-4">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-wide text-muted">{ui.netStatus}</p>
          <ul className="flex flex-col gap-2 text-sm">
            {pcs.map((p) => {
              const r = results[p.id];
              return (
                <li key={p.id} className="flex items-center gap-2">
                  {r?.ok ? <CheckCircle2 size={18} className="text-leaf" /> : r ? <XCircle size={18} className="text-danger" /> : <Circle size={18} className="text-muted" />}
                  <b>{p.label}</b> <span className="text-body">{r?.ok ? ui.reaches : r ? ui.failed : ui.untested}</span>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {note && <FeedbackPanel tone={note.tone} title={note.title} />}
      {last && !last.r.ok && <FeedbackPanel tone="bad" title={`${dev(last.from).label}: ${ui.timedOut}`}>{reason(last.r, last.from)}</FeedbackPanel>}
      {(cleared || pcs.every((p) => results[p.id]?.ok)) && <FeedbackPanel tone="good" title={ui.netDone} />}
    </div>
  );
}
