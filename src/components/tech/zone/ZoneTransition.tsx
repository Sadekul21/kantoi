"use client";

import { useEffect, useState } from "react";
import type { DistrictId } from "@/tech";
import ZoneIcon from "../ZoneIcon";

// A short themed entrance for each district: gate opens / shield powers up / case file opens / lab doors slide / harbour shutters lift.
const CSS = `
@keyframes zt-left{to{transform:translateX(-101%)}}@keyframes zt-right{to{transform:translateX(101%)}}
@keyframes zt-up{to{transform:translateY(-101%)}}@keyframes zt-down{to{transform:translateY(101%)}}
@keyframes zt-dome{0%{transform:scale(.2);opacity:1}70%{opacity:.9}100%{transform:scale(3.2);opacity:0}}
@keyframes zt-fade{0%,60%{opacity:1}100%{opacity:0}}
@keyframes zt-cover{0%,25%{transform:perspective(1200px) rotateY(0)}100%{transform:perspective(1200px) rotateY(-100deg)}}
@keyframes zt-ring{0%{transform:scale(.3);opacity:.9}100%{transform:scale(2.4);opacity:0}}
@media (prefers-reduced-motion: reduce){.zt-root{display:none}}
`;

const LABEL: Record<DistrictId, string> = { code: "GATE OPEN", cyber: "SHIELD ONLINE", data: "CASE FILE OPEN", ai: "LAB ACCESS GRANTED", harbor: "PORT OPEN" };

export default function ZoneTransition({ zone, name, accent }: { zone: DistrictId; name: string; accent: string }) {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const id = window.setTimeout(() => setShow(false), 1500);
    return () => window.clearTimeout(id);
  }, []);
  if (!show) return null;
  const badge = (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white" style={{ animation: "zt-fade 1.1s ease-out forwards" }}>
      <span className="flex h-20 w-20 items-center justify-center rounded-3xl border-2 border-white/70 bg-black/30 backdrop-blur" style={{ boxShadow: `0 0 40px ${accent}` }}>
        <ZoneIcon zone={zone} size={42} />
      </span>
      <p className="font-display text-3xl font-extrabold drop-shadow">{name}</p>
      <p className="font-mono text-xs font-bold tracking-[0.3em]" style={{ color: accent }}>
        {LABEL[zone]}
      </p>
    </div>
  );
  const ease = "1.1s cubic-bezier(.7,0,.3,1) .35s forwards";
  return (
    <div className="zt-root pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden="true">
      <style>{CSS}</style>
      {zone === "code" && (
        <>
          <div className="absolute inset-y-0 left-0 w-1/2 border-r-4 border-[#FBBF24] bg-gradient-to-br from-[#14532D] to-[#064E3B]" style={{ animation: `zt-left ${ease}`, backgroundImage: "repeating-linear-gradient(0deg,transparent 0 46px,rgba(0,0,0,.25) 46px 50px)" }} />
          <div className="absolute inset-y-0 right-0 w-1/2 border-l-4 border-[#FBBF24] bg-gradient-to-bl from-[#14532D] to-[#064E3B]" style={{ animation: `zt-right ${ease}`, backgroundImage: "repeating-linear-gradient(0deg,transparent 0 46px,rgba(0,0,0,.25) 46px 50px)" }} />
          {badge}
        </>
      )}
      {zone === "cyber" && (
        <div className="absolute inset-0 bg-[#050B1A]" style={{ animation: "zt-fade 1.5s ease-out forwards" }}>
          <div className="absolute inset-0" style={{ backgroundImage: "repeating-linear-gradient(0deg,rgba(34,211,238,.08) 0 1px,transparent 1px 4px)" }} />
          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#22D3EE]" style={{ animation: "zt-dome 1.3s ease-out forwards", boxShadow: "0 0 60px #22D3EE, inset 0 0 60px #22D3EE" }} />
          {badge}
        </div>
      )}
      {zone === "data" && (
        <div className="absolute inset-0 bg-[#1C1410]/90" style={{ animation: "zt-fade 1.5s ease-out forwards" }}>
          <div className="absolute inset-[8%] origin-left rounded-r-3xl border-4 border-[#78350F] bg-gradient-to-br from-[#D97706] to-[#92400E]" style={{ animation: "zt-cover 1.2s ease-in forwards" }}>
            <p className="absolute left-8 top-8 rotate-[-4deg] rounded border-4 border-[#7F1D1D] px-3 py-1 font-mono text-2xl font-extrabold text-[#7F1D1D]">CASE #DP-07</p>
          </div>
          {badge}
        </div>
      )}
      {zone === "ai" && (
        <>
          <div className="absolute inset-x-0 top-0 h-1/2 border-b-4 border-[#C084FC] bg-gradient-to-b from-[#2E1065] to-[#6D28D9]" style={{ animation: `zt-up ${ease}` }} />
          <div className="absolute inset-x-0 bottom-0 h-1/2 border-t-4 border-[#C084FC] bg-gradient-to-t from-[#2E1065] to-[#6D28D9]" style={{ animation: `zt-down ${ease}` }} />
          {badge}
        </>
      )}
      {zone === "harbor" && (
        <div className="absolute inset-0">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="absolute inset-x-0 border-b-2 border-[#F97316] bg-gradient-to-b from-[#475569] to-[#334155]" style={{ top: `${i * 20}%`, height: "20.5%", animation: `zt-up 0.9s cubic-bezier(.7,0,.3,1) ${0.25 + (4 - i) * 0.08}s forwards` }} />
          ))}
          {[0, 1, 2].map((i) => (
            <span key={i} className="absolute left-1/2 top-1/2 -ml-24 -mt-24 h-48 w-48 rounded-full border-4 border-[#FDBA74]" style={{ animation: `zt-ring 1.2s ease-out ${i * 0.2}s forwards` }} />
          ))}
          {badge}
        </div>
      )}
    </div>
  );
}
