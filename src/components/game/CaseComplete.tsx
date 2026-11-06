"use client";

import Link from "next/link";
import { useEffect } from "react";
import { toast } from "sonner";
import Mascot from "@/components/brand/Mascot";
import { celebrate } from "@/lib/celebrate";
import type { UI } from "@/i18n/ui";

type CaseCompleteProps = {
  ui: UI;
  homeHref: string;
  score: number;
  total: number;
  onRestart: () => void;
  extra?: React.ReactNode;
};

// The screen shown after the last level of a case.
export default function CaseComplete({ ui, homeHref, score, total, onRestart, extra }: CaseCompleteProps) {
  const goodScore = score >= Math.ceil(total / 2);

  useEffect(() => {
    if (goodScore) celebrate();
  }, [goodScore]);

  async function handleShare() {
    const text = `KANTOI! ${ui.common.yourScore}: ${score}/${total} 🕵️ ${window.location.href}`;
    try {
      if (navigator.share) {
        await navigator.share({ text });
      } else {
        await navigator.clipboard.writeText(text);
        toast.success(ui.common.copied);
      }
    } catch {
      // The user closed the share sheet. Nothing to do.
    }
  }

  return (
    <div className="flex flex-col items-center gap-5 rounded-[28px] border border-line bg-white p-8 text-center">
      <Mascot size={180} mood={goodScore ? "wow" : "oops"} className="h-auto w-[160px]" />
      <h2 className="font-display text-3xl font-extrabold">{ui.common.done}</h2>
      <p className="text-body">{ui.common.doneText}</p>
      <p className="rounded-2xl bg-page px-6 py-3 text-lg">
        {ui.common.yourScore}: <b className="font-display text-3xl text-cyan">{score}</b> / {total}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button onClick={onRestart} className="rounded-xl border-2 border-line px-5 py-3 font-bold hover:border-cyan">
          {ui.common.playAgain}
        </button>
        <button onClick={handleShare} className="rounded-xl bg-cyan px-5 py-3.5 font-bold text-white">
          {ui.common.share}
        </button>
        <Link href={homeHref} className="rounded-xl bg-teal px-5 py-3.5 font-bold text-white">
          {ui.common.backHome}
        </Link>
      </div>
      {extra}
    </div>
  );
}
