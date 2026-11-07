"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";
import { getLabsUI } from "@/tech/labsUi";
import { saveAgent, type Agent } from "@/tech/store";

export const suits = ["#FF6B2C", "#0E7490", "#7C3AED", "#15803D", "#DB2777", "#0B1F24"];
export const defaultAgent: Agent = { name: "", suit: 0, gear: 0 };

// Our own little Tech Agent character, drawn in SVG (no outside art).
export function AgentAvatar({ agent = defaultAgent, size = 64, walking = false, className = "" }: { agent?: Agent; size?: number; walking?: boolean; className?: string }) {
  const suit = suits[agent.suit] ?? suits[0];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={`${walking ? "agent-walk" : ""} ${className}`} aria-hidden="true">
      <ellipse cx="50" cy="94" rx="24" ry="4" fill="#000" opacity="0.18" />
      {/* legs */}
      <rect x="38" y="74" width="9" height="18" rx="4" fill="#1E293B" className="agent-leg-l" />
      <rect x="53" y="74" width="9" height="18" rx="4" fill="#1E293B" className="agent-leg-r" />
      {/* body */}
      <path d="M28 80 Q28 56 50 56 Q72 56 72 80 Z" fill={suit} />
      <rect x="46" y="58" width="8" height="20" rx="2" fill="#fff" opacity="0.9" />
      <circle cx="50" cy="70" r="3" fill="#FFD23F" />
      {/* head */}
      {agent.gear === 3 && <circle cx="50" cy="14" r="9" fill="#3B2314" />}
      <circle cx="50" cy="36" r="21" fill="#F2C49B" />
      <path d="M29 34 Q31 14 50 14 Q69 14 71 34 Q62 24 50 26 Q38 24 29 34 Z" fill="#3B2314" />
      <circle cx="42" cy="38" r="3" fill="#0B1F24" />
      <circle cx="58" cy="38" r="3" fill="#0B1F24" />
      <circle cx="43" cy="37" r="1" fill="#fff" />
      <circle cx="59" cy="37" r="1" fill="#fff" />
      <path d="M44 47 Q50 51 56 47" stroke="#0B1F24" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <circle cx="36" cy="45" r="3" fill="#FB7185" opacity="0.45" />
      <circle cx="64" cy="45" r="3" fill="#FB7185" opacity="0.45" />
      {/* gear */}
      {agent.gear === 0 && (
        <g>
          <path d="M27 36 Q27 12 50 12 Q73 12 73 36" stroke="#0B1F24" strokeWidth="4" fill="none" />
          <rect x="22" y="32" width="8" height="12" rx="3" fill={suit} />
          <path d="M26 44 Q28 52 38 52" stroke="#0B1F24" strokeWidth="2" fill="none" />
          <circle cx="39" cy="52" r="2" fill="#0B1F24" />
        </g>
      )}
      {agent.gear === 1 && <path d="M28 28 Q30 10 50 10 Q70 10 72 28 L84 30 Q80 34 72 32 Q60 26 50 26 Q38 26 28 30 Z" fill={suit} />}
      {agent.gear === 2 && <rect x="31" y="31" width="38" height="11" rx="5.5" fill="#5EEAD4" stroke="#0B1F24" strokeWidth="2" opacity="0.9" />}
    </svg>
  );
}

// Name + suit + gear picker. Saved in the browser with the rest of Tech City progress.
export function AgentCreator({ locale, initial, onDone }: { locale: Locale; initial?: Agent; onDone?: () => void }) {
  const ui = getLabsUI(locale);
  const [agent, setAgent] = useState<Agent>(initial ?? defaultAgent);
  return (
    <form
      className="flex flex-col gap-5 rounded-[24px] border border-line bg-white p-5 sm:flex-row sm:items-center"
      onSubmit={(e) => {
        e.preventDefault();
        saveAgent({ ...agent, name: agent.name.trim().slice(0, 16) || "Kancil" });
        onDone?.();
      }}
    >
      <div className="flex justify-center rounded-2xl bg-gradient-to-b from-cyan-soft to-white p-4">
        <AgentAvatar agent={agent} size={130} walking />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div>
          <h2 className="font-display text-2xl font-extrabold">{ui.createTitle}</h2>
          <p className="text-sm text-body">{ui.createText}</p>
        </div>
        <label className="flex flex-col gap-1 text-sm font-bold">
          {ui.agentName}
          <input value={agent.name} maxLength={16} onChange={(e) => setAgent({ ...agent, name: e.target.value })} placeholder="Agent Aina" className="rounded-xl border-2 border-line px-3 py-2 text-base font-semibold outline-none focus:border-cyan" />
        </label>
        <div>
          <p className="mb-1 text-sm font-bold">{ui.suit}</p>
          <div className="flex flex-wrap gap-2">
            {suits.map((color, i) => (
              <button key={color} type="button" aria-label={`${ui.suit} ${i + 1}`} aria-pressed={agent.suit === i} onClick={() => setAgent({ ...agent, suit: i })} className={`h-9 w-9 rounded-full border-4 ${agent.suit === i ? "border-ink" : "border-white shadow"}`} style={{ background: color }} />
            ))}
          </div>
        </div>
        <div>
          <p className="mb-1 text-sm font-bold">{ui.gear}</p>
          <div className="flex flex-wrap gap-2">
            {ui.gears.map((name, i) => (
              <button key={name} type="button" aria-pressed={agent.gear === i} onClick={() => setAgent({ ...agent, gear: i })} className={`rounded-xl border-2 px-3 py-1.5 text-sm font-bold ${agent.gear === i ? "border-ink bg-ink text-white" : "border-line bg-white"}`}>
                {name}
              </button>
            ))}
          </div>
        </div>
        <button type="submit" className="self-start rounded-2xl bg-orange px-6 py-3 font-extrabold text-white shadow-[0_4px_0_#C2410C] hover:brightness-105">
          {ui.save}
        </button>
      </div>
    </form>
  );
}
