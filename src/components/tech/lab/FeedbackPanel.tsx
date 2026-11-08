"use client";

import Mascot from "@/components/brand/Mascot";

// Cikgu Kancil reacts to every run: happy on success, helpful on mistakes.
export default function FeedbackPanel({ tone, title, children }: { tone: "idle" | "good" | "bad"; title: string; children?: React.ReactNode }) {
  const style = tone === "good" ? "border-leaf bg-leaf-soft" : tone === "bad" ? "border-orange bg-[#FFF4EC]" : "border-line bg-white";
  return (
    <div role="status" aria-live="polite" className={`flex items-start gap-3 rounded-2xl border-2 p-4 ${style}`}>
      <Mascot size={52} mood={tone === "good" ? "happy" : tone === "bad" ? "oops" : "happy"} className="h-auto w-12 shrink-0" />
      <div className="min-w-0">
        <p className="font-extrabold">{title}</p>
        {children && <div className="mt-1 text-[15px] leading-relaxed">{children}</div>}
      </div>
    </div>
  );
}
