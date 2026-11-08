"use client";

import { useEffect, useRef, useState } from "react";
import { Gauge, Play, RotateCcw, Square, Volume2, VolumeX } from "lucide-react";
import { tr, type Locale } from "@/i18n/config";
import { countShieldLines, parseShield, runShield, ShieldError, type PacketResult, type ShieldRun } from "@/tech/engine/shield";
import type { ShieldGame as ShieldConfig } from "@/tech/missions";
import { play, reducedMotion, setSound, useSound } from "@/tech/sfx";
import CodeEditor from "../quest/CodeEditor";

const T = {
  en: {
    console: "Defence console", toolbox: "Toolbox", run: "RUN DEFENCE", stop: "Stop", reset: "Reset code", speed: "Speed", feed: "Alert feed", idle: "Shield idle. Write your script and press RUN.",
    servers: "Server health", stopped: "Blocked", served: "Customers served", wrong: "Customers blocked", newTool: "NEW!", lines: (n: number, par: number) => `${n} lines · par ${par}`,
    evStopped: (ip: string, l: string) => `BLOCKED ${ip} · ${l}`, evBreach: (ip: string, l: string) => `BREACH! ${ip} · ${l}`, evServed: (ip: string) => `served ${ip}`, evWrong: (ip: string) => `customer ${ip} blocked`,
    win: "Wave stopped! Every attack bounced off the shield and real customers got through.",
    breach: (ip: string, label: string, port: number, line: number) => `An attack got through: ${ip} on port ${port} (${label}). Your script let it pass — line ${line} decided "allow". Add a rule for it.`,
    wrongBlock: (ip: string, label: string, line: number) => `You blocked a real customer: ${ip} (${label}). Line ${line} blocked it. Make that rule more specific.`,
    errors: {
      noLoop: "The script needs the loop line: for packet in incoming:",
      indent: "Indentation problem here. Code inside the loop or an if needs 4 more spaces.",
      syntax: (d: string) => `I can't read this line (near "${d}"). Check quotes, brackets and ==.`,
      unknownName: (d: string) => `"${d}" doesn't exist yet. Create it first (e.g. ${d} = [...]) or check the spelling.`,
      unknownAttr: (d: string) => `A packet has no "${d}". Use packet.ip, packet.port, packet.rate or packet.payload.`,
      badAction: (d: string) => `firewall.${d}() isn't a command. Use firewall.block(packet) or firewall.allow(packet).`,
      colon: "if / elif / else lines must end with a colon :",
      emptyBlock: "This line opens a block but nothing is inside it. Indent the next line.",
      typeMix: (d: string) => `"${d}" can't compare these values. Numbers need numbers; "in" needs a list or text.`,
    },
  },
  ms: {
    console: "Konsol pertahanan", toolbox: "Kotak alat", run: "JALANKAN", stop: "Henti", reset: "Set semula kod", speed: "Laju", feed: "Suapan amaran", idle: "Perisai sedia. Tulis skrip dan tekan JALANKAN.",
    servers: "Kesihatan pelayan", stopped: "Disekat", served: "Pelanggan dilayan", wrong: "Pelanggan disekat", newTool: "BARU!", lines: (n: number, par: number) => `${n} baris · sasaran ${par}`,
    evStopped: (ip: string, l: string) => `DISEKAT ${ip} · ${l}`, evBreach: (ip: string, l: string) => `PENCEROBOHAN! ${ip} · ${l}`, evServed: (ip: string) => `dilayan ${ip}`, evWrong: (ip: string) => `pelanggan ${ip} disekat`,
    win: "Gelombang dihentikan! Setiap serangan terpantul dan pelanggan sebenar dapat masuk.",
    breach: (ip: string, label: string, port: number, line: number) => `Satu serangan lepas: ${ip} di port ${port} (${label}). Skrip anda membenarkannya — baris ${line} memilih "allow". Tambah peraturan untuknya.`,
    wrongBlock: (ip: string, label: string, line: number) => `Anda menyekat pelanggan sebenar: ${ip} (${label}). Baris ${line} menyekatnya. Jadikan peraturan itu lebih khusus.`,
    errors: {
      noLoop: "Skrip perlukan baris gelung: for packet in incoming:",
      indent: "Masalah inden di sini. Kod dalam gelung atau if perlukan 4 ruang tambahan.",
      syntax: (d: string) => `Baris ini tidak dapat dibaca (dekat "${d}"). Semak petikan, kurungan dan ==.`,
      unknownName: (d: string) => `"${d}" belum wujud. Ciptanya dahulu (cth. ${d} = [...]) atau semak ejaan.`,
      unknownAttr: (d: string) => `Paket tiada "${d}". Guna packet.ip, packet.port, packet.rate atau packet.payload.`,
      badAction: (d: string) => `firewall.${d}() bukan arahan. Guna firewall.block(packet) atau firewall.allow(packet).`,
      colon: "Baris if / elif / else mesti berakhir dengan titik bertindih :",
      emptyBlock: "Baris ini membuka blok tetapi kosong. Indenkan baris seterusnya.",
      typeMix: (d: string) => `"${d}" tidak boleh membanding nilai ini. Nombor dengan nombor; "in" perlukan senarai atau teks.`,
    },
  },
  zh: {
    console: "防御控制台", toolbox: "工具箱", run: "启动防御", stop: "停止", reset: "重置代码", speed: "速度", feed: "警报流", idle: "护盾待命。写好脚本后按启动。",
    servers: "服务器血量", stopped: "已拦截", served: "已服务客户", wrong: "误拦客户", newTool: "新！", lines: (n: number, par: number) => `${n} 行 · 目标 ${par}`,
    evStopped: (ip: string, l: string) => `已拦截 ${ip} · ${l}`, evBreach: (ip: string, l: string) => `被突破！${ip} · ${l}`, evServed: (ip: string) => `已服务 ${ip}`, evWrong: (ip: string) => `误拦客户 ${ip}`,
    win: "这一波被挡住了！所有攻击都被护盾弹开，真实客户顺利通过。",
    breach: (ip: string, label: string, port: number, line: number) => `有攻击溜进来了：${ip}，端口 ${port}（${label}）。你的脚本放行了它——第 ${line} 行选择了“allow”。为它加一条规则。`,
    wrongBlock: (ip: string, label: string, line: number) => `你拦住了真实客户：${ip}（${label}）。是第 ${line} 行拦的。让那条规则更精确。`,
    errors: {
      noLoop: "脚本需要循环行：for packet in incoming:",
      indent: "这里缩进有问题。循环或 if 里的代码要再多 4 个空格。",
      syntax: (d: string) => `这一行读不懂（在“${d}”附近）。检查引号、括号和 ==。`,
      unknownName: (d: string) => `“${d}”还不存在。先创建它（例如 ${d} = [...]）或检查拼写。`,
      unknownAttr: (d: string) => `数据包没有“${d}”。请用 packet.ip、packet.port、packet.rate 或 packet.payload。`,
      badAction: (d: string) => `firewall.${d}() 不是命令。请用 firewall.block(packet) 或 firewall.allow(packet)。`,
      colon: "if / elif / else 行必须以冒号 : 结尾",
      emptyBlock: "这一行开了一个代码块但里面是空的。请缩进下一行。",
      typeMix: (d: string) => `“${d}”不能比较这些值。数字要和数字比；“in”需要列表或文本。`,
    },
  },
};

const ROUTE_Y = [70, 150, 230];
const SHIELD_X = 390;
const GAP = 650; // ms between packets at 1x
const TRAVEL = 1500; // ms from the left edge to the servers at 1x

type Phase = { kind: "idle" } | { kind: "error"; e: ShieldError } | { kind: "running" | "done"; run: ShieldRun };

// Cyber Fort tower defence: the script runs on every packet, then the wave plays out on the city map.
export default function ShieldGame({ locale, game, cleared, onCleared }: { locale: Locale; game: ShieldConfig; cleared: boolean; onCleared: (mistakes: number) => void }) {
  const ui = T[locale];
  const [code, setCode] = useState(game.starter);
  const [phase, setPhase] = useState<Phase>({ kind: "idle" });
  const [elapsed, setElapsed] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [fails, setFails] = useState(0);
  const sound = useSound();
  const [shake, setShake] = useState(0);
  const editor = useRef<HTMLTextAreaElement>(null);
  const raf = useRef(0);
  const heard = useRef(new Set<string>());

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const run = phase.kind === "running" || phase.kind === "done" ? phase.run : null;
  const total = game.wave.length ? (game.wave.length - 1) * GAP + TRAVEL + 200 : 0;
  const atShield = (i: number) => i * GAP + TRAVEL * (SHIELD_X / 560);
  const arrived = (i: number) => i * GAP + TRAVEL;
  const resolved = run ? run.results.filter((r, i) => elapsed >= (r.decision === "block" ? atShield(i) : arrived(i))) : [];
  const breaches = resolved.filter((r) => r.outcome === "breach").length;
  const hp = Math.max(0, game.serverHp - breaches);
  const current = run?.results.findLast((_, i) => elapsed >= i * GAP && elapsed < arrived(i));

  function finish(r: ShieldRun) {
    setPhase({ kind: "done", run: r });
    const ok = r.breaches === 0 && r.wrongBlocks <= (game.maxWrongBlocks ?? 0);
    if (ok) {
      play("win");
      if (!cleared) onCleared(fails);
    } else setFails((f) => f + 1);
  }

  function start() {
    cancelAnimationFrame(raf.current);
    heard.current = new Set();
    let r: ShieldRun;
    try {
      r = runShield(parseShield(code), game.wave);
    } catch (e) {
      if (!(e instanceof ShieldError)) throw e;
      play("error");
      setPhase({ kind: "error", e });
      setFails((f) => f + 1);
      return;
    }
    setPhase({ kind: "running", run: r });
    if (reducedMotion()) {
      setElapsed(total);
      finish(r);
      return;
    }
    const t0 = performance.now();
    const sp = speed;
    const tick = (now: number) => {
      const el = (now - t0) * sp;
      setElapsed(el);
      r.results.forEach((res, i) => {
        const when = res.decision === "block" ? atShield(i) : arrived(i);
        if (el >= when && !heard.current.has(res.packet.id)) {
          heard.current.add(res.packet.id);
          if (res.outcome === "breach") {
            play("breach");
            setShake((s) => s + 1);
          } else if (res.outcome === "stopped") play("block");
          else if (res.outcome === "served") play("served");
          else play("error");
        }
      });
      if (el >= total) finish(r);
      else raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }

  function stop() {
    cancelAnimationFrame(raf.current);
    setPhase({ kind: "idle" });
    setElapsed(0);
  }

  function insert(snippet: string) {
    const el = editor.current;
    const pos = el?.selectionStart ?? code.length;
    const lineStart = code.lastIndexOf("\n", pos - 1) + 1;
    const indent = (code.slice(lineStart).match(/^\s*/)?.[0] ?? "");
    const add = (pos === lineStart ? "" : "\n" + indent) + snippet;
    const next = code.slice(0, pos) + add + code.slice(pos);
    setCode(next);
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(pos + add.length, pos + add.length);
    });
  }

  const err = phase.kind === "error" ? phase.e : null;
  const errText = err ? (typeof ui.errors[err.code] === "function" ? (ui.errors[err.code] as (d: string) => string)(err.detail) : (ui.errors[err.code] as string)) : "";
  const done = phase.kind === "done" ? phase.run : null;
  const firstBreach = done?.results.find((r) => r.outcome === "breach");
  const firstWrong = done?.results.find((r) => r.outcome === "wrongBlock");
  const won = done && done.breaches === 0 && done.wrongBlocks <= (game.maxWrongBlocks ?? 0);
  const lastLine = (r?: PacketResult) => r?.lines[r.lines.length - 1] ?? 0;
  const feed = [...resolved].reverse().slice(0, 6);

  return (
    <div className="flex flex-col gap-4 rounded-[24px] bg-[#050B1A] p-3 text-[#CFFAFE] shadow-[0_0_40px_rgba(34,211,238,0.15)] sm:p-4">
      {/* Command centre map */}
      <div key={shake} className={`relative overflow-hidden rounded-2xl border border-[#155E75] ${shake && !reducedMotion() ? "animate-[shieldshake_0.35s]" : ""}`}>
        <style>{`@keyframes shieldshake{0%,100%{transform:translate(0)}25%{transform:translate(-6px,3px)}50%{transform:translate(5px,-3px)}75%{transform:translate(-3px,2px)}}@keyframes radar{to{transform:rotate(360deg)}}`}</style>
        <svg viewBox="0 0 600 300" className="block w-full" role="img" aria-label="Cyber Fort shield map">
          <defs>
            <radialGradient id="dome" cx="1" cy="0.5" r="1">
              <stop offset="0.7" stopColor="#22D3EE" stopOpacity="0" />
              <stop offset="0.95" stopColor="#22D3EE" stopOpacity={0.25 + 0.25 * (hp / game.serverHp)} />
              <stop offset="1" stopColor="#67E8F9" stopOpacity="0.8" />
            </radialGradient>
            <pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse">
              <rect width="4" height="1" fill="#0E7490" opacity="0.12" />
            </pattern>
          </defs>
          <rect width="600" height="300" fill="#071226" />
          {/* skyline */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <rect key={i} x={430 + i * 17} y={150 - ((i * 37) % 70)} width="14" height={160} fill="#0B1E3B" />
          ))}
          {/* radar */}
          <g transform="translate(70 260)" opacity="0.5">
            <circle r="34" fill="none" stroke="#0E7490" />
            <circle r="18" fill="none" stroke="#0E7490" />
            <path d="M0 0 L34 0 A34 34 0 0 0 24 -24 Z" fill="#22D3EE" opacity="0.35" style={{ transformOrigin: "0 0", animation: reducedMotion() ? undefined : "radar 3s linear infinite" }} />
          </g>
          {ROUTE_Y.map((y, i) => (
            <path key={i} d={`M0 ${y} C 200 ${y}, 300 150, ${SHIELD_X} ${150 + (y - 150) * 0.6} L 540 ${y}`} fill="none" stroke="#155E75" strokeWidth="2" strokeDasharray="6 6" />
          ))}
          {/* shield dome */}
          <path d={`M${SHIELD_X} 20 A 170 170 0 0 1 ${SHIELD_X} 280`} fill="url(#dome)" stroke="#67E8F9" strokeWidth={2 + 2 * (hp / game.serverHp)} opacity={hp ? 1 : 0.3} />
          {/* servers */}
          {ROUTE_Y.map((y, i) => {
            const hit = resolved.some((r) => r.outcome === "breach" && r.packet.route === i && elapsed - arrived(game.wave.indexOf(r.packet)) < 500);
            return (
              <g key={i} transform={`translate(548 ${y - 20})`}>
                <rect width="40" height="40" rx="6" fill={hit ? "#7F1D1D" : "#0F2A4A"} stroke={hit ? "#F87171" : "#22D3EE"} strokeWidth="2" />
                {[8, 18, 28].map((yy) => (
                  <rect key={yy} x="7" y={yy} width="26" height="4" rx="2" fill={hit ? "#FCA5A5" : "#38BDF8"} opacity="0.8" />
                ))}
              </g>
            );
          })}
          {/* packets */}
          {run?.results.map((r, i) => {
            const t = elapsed - i * GAP;
            if (t < 0) return null;
            const blocked = r.decision === "block";
            const stopAt = blocked ? SHIELD_X - 8 : 548;
            const x = Math.min((t / TRAVEL) * 560, stopAt);
            const y0 = ROUTE_Y[r.packet.route];
            const y = x < SHIELD_X ? y0 + (150 + (y0 - 150) * 0.6 - y0) * Math.min(1, Math.max(0, (x - 120) / (SHIELD_X - 120))) : y0;
            const since = blocked ? t - (stopAt / 560) * TRAVEL : t - TRAVEL;
            if (since > 450) return null;
            const colour = r.packet.bad ? "#F87171" : "#4ADE80";
            return (
              <g key={r.packet.id}>
                {since > 0 && blocked ? (
                  <circle cx={x} cy={y} r={8 + since / 18} fill="none" stroke={r.packet.bad ? "#22D3EE" : "#FBBF24"} strokeWidth="3" opacity={1 - since / 450} />
                ) : (
                  <>
                    <circle cx={x} cy={y} r="7" fill={colour} style={{ filter: `drop-shadow(0 0 6px ${colour})` }} />
                    <text x={x} y={y - 11} textAnchor="middle" fontSize="9" fontFamily="monospace" fill="#E0F2FE">
                      {r.packet.ip}:{r.packet.port}
                    </text>
                  </>
                )}
              </g>
            );
          })}
          <rect width="600" height="300" fill="url(#scan)" pointerEvents="none" />
        </svg>
        {/* HUD */}
        <div className="pointer-events-none absolute left-2 top-2 flex flex-wrap gap-2 font-mono text-[11px] font-bold">
          <span className="rounded bg-black/60 px-2 py-1">
            {ui.servers}: <span className={hp < game.serverHp ? "text-[#F87171]" : "text-[#4ADE80]"}>{"■".repeat(hp)}{"□".repeat(game.serverHp - hp)}</span>
          </span>
          <span className="rounded bg-black/60 px-2 py-1 text-[#67E8F9]">🛡 {ui.stopped}: {resolved.filter((r) => r.outcome === "stopped").length}</span>
          <span className="rounded bg-black/60 px-2 py-1 text-[#4ADE80]">✓ {ui.served}: {resolved.filter((r) => r.outcome === "served").length}</span>
          {resolved.some((r) => r.outcome === "wrongBlock") && <span className="rounded bg-black/60 px-2 py-1 text-[#FBBF24]">⚠ {ui.wrong}: {resolved.filter((r) => r.outcome === "wrongBlock").length}</span>}
        </div>
        {breaches > 0 && phase.kind === "running" && !reducedMotion() && <div className="pointer-events-none absolute inset-0 animate-pulse bg-[#DC2626]/15" />}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
        <section className="overflow-hidden rounded-2xl border border-[#155E75]">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0B1E3B] px-3 py-2">
            <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#67E8F9]">▍{ui.console}</p>
            <span className="font-mono text-[11px] text-[#7DD3FC]">{ui.lines(countShieldLines(code), game.par)}</span>
          </div>
          <CodeEditor ref={editor} value={code} onChange={setCode} label={ui.console} readOnly={phase.kind === "running"} activeLine={phase.kind === "running" ? lastLine(current) : undefined} errorLine={err?.line ?? (done && !won ? lastLine(firstBreach ?? firstWrong) : undefined)} />
          <div className="flex flex-wrap items-center gap-2 bg-[#0B1E3B] p-2">
            {phase.kind === "running" ? (
              <button type="button" onClick={stop} className="flex items-center gap-1.5 rounded-xl bg-[#334155] px-4 py-2.5 font-extrabold text-white">
                <Square size={16} /> {ui.stop}
              </button>
            ) : (
              <button type="button" onClick={start} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#22D3EE] to-[#0891B2] whitespace-nowrap px-5 py-2.5 font-display text-lg font-extrabold tracking-wide text-[#04121F] shadow-[0_4px_0_#155E75,0_0_18px_rgba(34,211,238,0.5)] hover:brightness-110">
                <Play size={18} fill="currentColor" /> {ui.run}
              </button>
            )}
            <span className="flex items-center gap-1 rounded-xl bg-black/30 p-1 font-mono text-xs" role="group" aria-label={ui.speed}>
              <Gauge size={14} className="mx-1 text-[#67E8F9]" />
              {[1, 2, 4].map((s) => (
                <button key={s} type="button" aria-pressed={speed === s} onClick={() => setSpeed(s)} disabled={phase.kind === "running"} className={`rounded-lg px-2 py-1 font-bold ${speed === s ? "bg-[#22D3EE] text-[#04121F]" : "text-[#7DD3FC]"}`}>
                  {s}x
                </button>
              ))}
            </span>
            <button type="button" onClick={() => setCode(game.starter)} disabled={phase.kind === "running"} className="flex items-center gap-1 rounded-xl px-2 py-2 text-xs font-bold text-[#7DD3FC] hover:bg-white/5" title={ui.reset}>
              <RotateCcw size={14} /> {ui.reset}
            </button>
            <button type="button" onClick={() => setSound(!sound)} className="rounded-xl p-2 text-[#7DD3FC] hover:bg-white/5" aria-label={sound ? "Mute" : "Unmute"}>
              {sound ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>
          </div>
        </section>

        <aside className="flex flex-col gap-3">
          <section className="rounded-2xl border border-[#155E75] bg-[#0B1E3B] p-3">
            <p className="mb-2 font-mono text-xs font-extrabold uppercase tracking-widest text-[#67E8F9]">{ui.toolbox}</p>
            <div className="flex flex-col gap-1.5">
              {game.tools.map((tool) => (
                <button key={tool.code} type="button" onClick={() => insert(tool.code)} disabled={phase.kind === "running"} title={tr(tool.tip, locale)} className="group relative rounded-lg border border-[#155E75] bg-[#071226] px-2 py-1.5 text-left font-mono text-[12px] text-[#A5F3FC] hover:border-[#22D3EE]">
                  {tool.isNew && <span className="absolute -right-1 -top-2 rounded bg-[#FBBF24] px-1 text-[9px] font-extrabold text-[#04121F]">{ui.newTool}</span>}
                  {tool.code.split("\n")[0]}
                  <span className="block font-sans text-[10.5px] text-[#7DD3FC]/80">{tr(tool.tip, locale)}</span>
                </button>
              ))}
            </div>
          </section>
          <section className="min-h-[120px] rounded-2xl border border-[#155E75] bg-black/40 p-3 font-mono text-[11.5px]" aria-live="polite">
            <p className="mb-1 font-extrabold uppercase tracking-widest text-[#67E8F9]">{ui.feed}</p>
            {feed.length === 0 && <p className="text-[#7DD3FC]/70">{ui.idle}</p>}
            {feed.map((r) => (
              <p key={r.packet.id} className={r.outcome === "breach" ? "text-[#F87171]" : r.outcome === "stopped" ? "text-[#67E8F9]" : r.outcome === "wrongBlock" ? "text-[#FBBF24]" : "text-[#4ADE80]"}>
                {r.outcome === "breach" ? ui.evBreach(r.packet.ip, r.packet.label) : r.outcome === "stopped" ? ui.evStopped(r.packet.ip, r.packet.label) : r.outcome === "wrongBlock" ? ui.evWrong(r.packet.ip) : ui.evServed(r.packet.ip)}
              </p>
            ))}
          </section>
        </aside>
      </div>

      {err && <p role="alert" className="rounded-xl border border-[#F87171] bg-[#450A0A] p-3 text-sm font-semibold text-[#FECACA]">⚠ Line {err.line}: {errText}</p>}
      {done && won && <p role="status" className="rounded-xl border border-[#4ADE80] bg-[#052E16] p-3 text-sm font-bold text-[#BBF7D0]">🛡 {ui.win}</p>}
      {done && !won && firstBreach && <p role="alert" className="rounded-xl border border-[#F87171] bg-[#450A0A] p-3 text-sm font-semibold text-[#FECACA]">🚨 {ui.breach(firstBreach.packet.ip, firstBreach.packet.label, firstBreach.packet.port, lastLine(firstBreach))}</p>}
      {done && !won && !firstBreach && firstWrong && <p role="alert" className="rounded-xl border border-[#FBBF24] bg-[#422006] p-3 text-sm font-semibold text-[#FDE68A]">⚠ {ui.wrongBlock(firstWrong.packet.ip, firstWrong.packet.label, lastLine(firstWrong))}</p>}
    </div>
  );
}
