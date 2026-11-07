"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { tr, type Locale } from "@/i18n/config";
import { levels, pathForLevel } from "@/math";
import { getMathUI } from "@/math/ui";
import { recordKey, useMathProgress } from "@/math/store";
import { levelStyle } from "./styles";

// "Choose your class" cards on the Math Lab home, with how many levels you passed.
export default function LevelCards({ locale, university = false }: { locale: Locale; university?: boolean }) {
  const ui = getMathUI(locale);
  const progress = useMathProgress();
  const shown = levels.filter((l) => (university ? l.id === 4 : l.id !== 4));

  return (
    <div className={`grid gap-4 ${university ? "" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
      {shown.map((level) => {
        const path = pathForLevel(level.id);
        const passed = progress ? path.filter((t) => progress.tests[recordKey(t.id, level.id)]?.passed).length : 0;
        const percent = Math.round((passed / path.length) * 100);
        const style = levelStyle[level.id];

        return (
          <Link
            key={level.id}
            href={`/${locale}/math/path/${level.slug}`}
            className={`group flex flex-col gap-4 rounded-[24px] border border-line bg-white p-5 transition hover:-translate-y-1 hover:shadow-xl ${university ? "sm:flex-row sm:items-center" : ""}`}
          >
            <div className="flex items-center gap-3">
              <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl ${style.soft}`} aria-hidden="true">
                {level.emoji}
              </span>
              <div>
                <h3 className="font-display text-xl font-extrabold">{tr(level.name, locale)}</h3>
                <p className={`text-sm font-bold ${style.text}`}>{tr(level.years, locale)}</p>
              </div>
            </div>
            <div className={`flex flex-1 flex-col gap-2 ${university ? "sm:px-4" : ""}`}>
              <div className="flex justify-between text-sm font-semibold text-body">
                <span>
                  {path.length} {ui.topicsCount}
                </span>
                <span>
                  {passed} {ui.passedCount}
                </span>
              </div>
              <div className="h-2 rounded-full bg-line">
                <div className={`h-2 rounded-full ${style.solid} transition-all`} style={{ width: `${percent}%` }} />
              </div>
            </div>
            <span className={`flex items-center justify-center gap-1 rounded-xl px-4 py-2.5 font-extrabold text-white ${style.solid} ${style.shadow}`}>
              {passed > 0 ? ui.continue : ui.start} <ChevronRight size={18} className="transition group-hover:translate-x-0.5" />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
