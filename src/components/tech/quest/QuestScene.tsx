"use client";

import type { Agent } from "@/tech/store";
import type { Frame } from "@/tech/quest/engine";
import type { QuestLevel } from "@/tech/quest/types";
import { AgentAvatar } from "../Agent";

const C = 56; // tile size

function Ground({ x, y, ch }: { x: number; y: number; ch: string }) {
  const shade = (x * 7 + y * 3) % 3;
  const grass = ["#7BC26A", "#74BB63", "#82C971"][shade];
  return (
    <g transform={`translate(${x * C} ${y * C})`}>
      {ch === "~" ? (
        <>
          <rect width={C} height={C} fill="#3E8ED0" />
          <path className="quest-wave" d={`M-8 ${C * 0.35} q7 -5 14 0 t14 0 t14 0 t14 0 t14 0`} stroke="#A5D8FF" strokeWidth="2.5" fill="none" opacity="0.8" />
          <path className="quest-wave quest-wave-2" d={`M-8 ${C * 0.7} q7 -5 14 0 t14 0 t14 0 t14 0 t14 0`} stroke="#A5D8FF" strokeWidth="2" fill="none" opacity="0.6" />
        </>
      ) : ch === "G" ? (
        <>
          <rect width={C} height={C} fill="#9CA3AF" />
          <rect x="3" y="3" width={C - 6} height={C - 6} rx="4" fill="#D1D5DB" />
          <path d={`M${C / 2} 10 l14 6 v12 q0 12 -14 18 q-14 -6 -14 -18 v-12 Z`} fill="#0E7490" opacity="0.85" />
        </>
      ) : ch === "#" ? (
        <>
          <rect width={C} height={C} fill="#A8A29E" />
          <rect x="2" y="2" width={C / 2 - 3} height={C / 2 - 3} rx="4" fill="#D6D3D1" />
          <rect x={C / 2 + 1} y="2" width={C / 2 - 3} height={C / 2 - 3} rx="4" fill="#C4C0BC" />
          <rect x="2" y={C / 2 + 1} width={C - 4} height={C / 2 - 3} rx="4" fill="#CFCBC6" />
        </>
      ) : (
        <>
          <rect width={C} height={C} fill={grass} />
          <path d={`M${10 + shade * 6} ${C - 14} l2 -6 l2 6 M${C - 16} ${18 + shade * 5} l2 -6 l2 6`} stroke="#4E9A43" strokeWidth="1.6" fill="none" />
        </>
      )}
      {ch === "T" && (
        <g>
          <ellipse cx={C / 2} cy={C - 8} rx="16" ry="5" fill="#000" opacity="0.15" />
          <rect x={C / 2 - 4} y={C / 2 + 4} width="8" height="16" rx="2" fill="#7C4A21" />
          <circle cx={C / 2} cy={C / 2 - 2} r="19" fill="#2F855A" />
          <circle cx={C / 2 - 8} cy={C / 2 - 8} r="10" fill="#38A169" />
          <circle cx={C / 2 + 7} cy={C / 2 - 10} r="8" fill="#48BB78" />
        </g>
      )}
      {ch === "E" && (
        <g>
          <ellipse cx={C / 2} cy={C - 8} rx="14" ry="4" fill="#000" opacity="0.15" />
          <rect x={C / 2 - 2} y="8" width="4" height={C - 16} fill="#57534E" />
          <path className="quest-flag" d={`M${C / 2 + 2} 9 h20 l-6 8 l6 8 h-20 Z`} fill="#FF6B2C" />
          <circle cx={C / 2} cy="8" r="3" fill="#FFD23F" />
        </g>
      )}
    </g>
  );
}

function Glitch({ hp, max, name, state }: { hp: number; max: number; name: string; state: string }) {
  const gone = state === "defeated";
  return (
    <g className={gone ? "quest-poof" : "quest-bob"}>
      <ellipse cx={C / 2} cy={C - 8} rx="16" ry="4" fill="#000" opacity="0.2" />
      <path d={`M10 ${C - 12} Q8 18 ${C / 2} 14 Q${C - 8} 18 ${C - 10} ${C - 12} l-6 -4 l-6 4 l-6 -4 l-6 4 l-6 -4 Z`} fill="#8B5CF6" stroke="#4C1D95" strokeWidth="2.5" />
      <path d={`M18 22 l4 -10 M${C - 18} 22 l-4 -10`} stroke="#4C1D95" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx={C / 2 - 7} cy="30" r="5" fill="#fff" />
      <circle cx={C / 2 + 7} cy="30" r="5" fill="#fff" />
      <circle cx={C / 2 - 6} cy="31" r="2.4" fill="#111" />
      <circle cx={C / 2 + 8} cy="31" r="2.4" fill="#111" />
      <path d={`M${C / 2 - 6} 40 l3 -2 l3 2 l3 -2 l3 2`} stroke="#111" strokeWidth="1.8" fill="none" />
      {!gone && (
        <>
          <rect x="8" y="2" width={C - 16} height="5" rx="2.5" fill="#1F2937" />
          <rect x="8" y="2" width={((C - 16) * Math.max(0, hp)) / max} height="5" rx="2.5" fill="#F43F5E" />
        </>
      )}
      <text x={C / 2} y={C + 12} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff" stroke="#1F2937" strokeWidth="3" paintOrder="stroke">
        {name}
      </text>
    </g>
  );
}

function Bot({ name, state }: { name: string; state: string }) {
  const cls = state === "blocked" ? "quest-poof" : state === "allowed" ? "quest-leave" : "quest-bob";
  const body = state === "blocked" ? "#F87171" : state === "allowed" ? "#4ADE80" : "#CBD5E1";
  return (
    <g className={cls}>
      <ellipse cx={C / 2} cy={C - 8} rx="14" ry="4" fill="#000" opacity="0.2" />
      <rect x="12" y="16" width={C - 24} height="28" rx="8" fill={body} stroke="#334155" strokeWidth="2.5" />
      <rect x="18" y="22" width={C - 36} height="12" rx="4" fill="#0F172A" />
      <circle cx={C / 2 - 5} cy="28" r="2.5" fill="#5EEAD4" />
      <circle cx={C / 2 + 5} cy="28" r="2.5" fill="#5EEAD4" />
      <text x={C / 2} y="14" textAnchor="middle" fontSize="13">
        {state === "active" ? "📧❓" : state === "blocked" ? "⛔" : "✅"}
      </text>
      <text x={C / 2} y={C + 12} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff" stroke="#1F2937" strokeWidth="3" paintOrder="stroke">
        {name}
      </text>
    </g>
  );
}

// Draws one frame of the world: ground, items, enemies, hero, speech and effects.
export default function QuestScene({ level, frame, agent }: { level: QuestLevel; frame: Frame; agent?: Agent }) {
  const w = level.map[0].length;
  const h = level.map.length;
  return (
    <svg viewBox={`0 0 ${w * C} ${h * C + 14}`} className="h-auto w-full" role="img" aria-label={`Level map ${w}×${h}`}>
      {level.map.map((row, y) => [...row].map((ch, x) => <Ground key={`${x}-${y}`} x={x} y={y} ch={ch} />))}

      {level.items.map((it, i) =>
        frame.items[i] ? (
          <g key={i} transform={`translate(${it.x * C} ${it.y * C})`} className="quest-sparkle">
            {it.kind === "gem" ? (
              <>
                <ellipse cx={C / 2} cy={C - 12} rx="10" ry="3" fill="#000" opacity="0.18" />
                <path d={`M${C / 2} 14 l12 12 l-12 18 l-12 -18 Z`} fill="#22D3EE" stroke="#0E7490" strokeWidth="2" />
                <path d={`M${C / 2} 14 l-5 12 h10 Z`} fill="#A5F3FC" />
              </>
            ) : it.kind === "crystal" ? (
              <>
                <path d={`M${C / 2} 10 l13 8 v16 l-13 8 l-13 -8 v-16 Z`} fill="#C084FC" stroke="#6B21A8" strokeWidth="2" />
                <text x={C / 2} y="31" textAnchor="middle" fontSize="13" fontWeight="900" fill="#fff">
                  ?
                </text>
              </>
            ) : (
              <text x={C / 2} y={C / 2 + 8} textAnchor="middle" fontSize="24">
                🔑
              </text>
            )}
          </g>
        ) : null,
      )}

      {level.enemies.map((e, i) => {
        const st = frame.enemies[i];
        return (
          <g key={e.name} transform={`translate(${e.x * C} ${e.y * C})`}>
            {(e.kind ?? "glitch") === "bot" ? <Bot name={e.name} state={st.state} /> : <Glitch hp={st.hp} max={e.hp} name={e.name} state={st.state} />}
          </g>
        );
      })}

      {/* hero */}
      <g style={{ transform: `translate(${frame.hero.x * C}px, ${frame.hero.y * C}px)`, transition: "transform 0.22s linear" }}>
        <g transform={frame.hero.facing === -1 ? `translate(${C} 0) scale(-1 1)` : undefined}>
          <svg x="2" y="-6" width={C - 4} height={C - 4} viewBox="0 0 100 100">
            <AgentAvatar agent={agent} size={100} />
          </svg>
        </g>
        <rect x="8" y="-10" width={C - 16} height="5" rx="2.5" fill="#1F2937" />
        <rect x="8" y="-10" width={((C - 16) * Math.max(0, frame.hero.hp)) / level.heroHp} height="5" rx="2.5" fill="#22C55E" />
        {frame.bubble && (
          <g className="quest-pop">
            <rect x={C / 2 - 40} y="-46" width="80" height="28" rx="10" fill="#fff" stroke="#1F2937" strokeWidth="2" />
            <path d={`M${C / 2 - 6} -19 l6 8 l6 -8`} fill="#fff" stroke="#1F2937" strokeWidth="2" />
            <text x={C / 2} y="-27" textAnchor="middle" fontSize="13" fontWeight="800" fill="#111">
              {frame.bubble.length > 10 ? frame.bubble.slice(0, 10) + "…" : frame.bubble}
            </text>
          </g>
        )}
      </g>

      {/* effects */}
      {frame.fx && (
        <g key={`${frame.fx.kind}-${frame.fx.x}-${frame.fx.y}-${frame.line}-${frame.hero.hp}-${frame.items.filter(Boolean).length}`} transform={`translate(${frame.fx.x * C} ${frame.fx.y * C})`}>
          {(frame.fx.kind === "slash" || frame.fx.kind === "defeat") && <path className="quest-slash" d={`M10 ${C - 10} Q${C / 2} 4 ${C - 8} 12`} stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" />}
          {frame.fx.kind === "bump" && <text x={C / 2} y={C / 2} textAnchor="middle" fontSize="22" className="quest-pop">💢</text>}
          {frame.fx.text && (
            <text x={C / 2} y="16" textAnchor="middle" fontSize="16" fontWeight="900" fill={frame.fx.kind === "hit" ? "#EF4444" : frame.fx.kind === "pick" ? "#FACC15" : "#fff"} stroke="#111" strokeWidth="3" paintOrder="stroke" className="quest-float">
              {frame.fx.text}
            </text>
          )}
        </g>
      )}
    </svg>
  );
}
