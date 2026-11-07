"use client";

import Link from "next/link";
import { Check, Lock, Play } from "lucide-react";
import { tr, type Locale } from "@/i18n/config";
import { categories, pathForLevel, type Level } from "@/math";
import { getMathUI } from "@/math/ui";
import { recordKey, useMathProgress } from "@/math/store";
import { levelStyle } from "./styles";
import StatusBadge from "./StatusBadge";

// The level path for one class: a zig-zag trail of topics.
// Topic 1 is open; every next topic opens after you pass the test before it.
export default function LevelMap({ locale, level }: { locale: Locale; level: Level }) {
  const ui = getMathUI(locale);
  const progress = useMathProgress();
  const path = pathForLevel(level);
  const style = levelStyle[level];

  const passedAt = (index: number) => Boolean(progress?.tests[recordKey(path[index].id, level)]?.passed);
  // Open if it is the first level, the one before is passed, or it was already passed (e.g. from "All topics").
  const openAt = (index: number) => index === 0 || passedAt(index - 1) || passedAt(index);
  const passedCount = path.filter((_, i) => passedAt(i)).length;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white px-5 py-4">
        <p className="font-bold">
          {ui.levelMap}: <span className={style.text}>{path.length}</span> {ui.levelsInPath}
        </p>
        <p className="font-bold text-body">
          {passedCount}/{path.length} {ui.passedCount}
        </p>
      </div>

      {passedCount === path.length && (
        <p className="mb-6 rounded-2xl bg-leaf-soft px-5 py-4 font-bold text-[#166534]">🏆 {ui.pathDone}</p>
      )}

      <ol className="relative mx-auto flex max-w-xl flex-col gap-4">
        {path.map((topic, index) => {
          const passed = passedAt(index);
          const open = openAt(index);
          const test = progress?.tests[recordKey(topic.id, level)];
          const category = categories.find((c) => c.id === topic.category)!;
          // zig-zag: shift cards left/right on wider screens
          const shift = ["sm:ml-0", "sm:ml-16", "sm:ml-28", "sm:ml-16"][index % 4];

          const body = (
            <div
              className={`flex items-center gap-4 rounded-[20px] border-2 bg-white p-4 transition ${
                open ? `${passed ? "border-leaf" : style.ring} hover:-translate-y-0.5 hover:shadow-lg` : "border-line opacity-60"
              }`}
            >
              <span
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-display text-xl font-extrabold text-white ${
                  passed ? "bg-leaf" : open ? style.solid : "bg-muted"
                }`}
              >
                {passed ? <Check size={26} strokeWidth={3} /> : open ? index + 1 : <Lock size={20} />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-extrabold uppercase tracking-wide text-muted">
                  {ui.levelOf} {index + 1} · {category.emoji} {tr(category.name, locale)}
                </p>
                <p className="flex flex-wrap items-center gap-2 font-display text-lg font-extrabold leading-tight">
                  {tr(topic.title, locale)} <StatusBadge locale={locale} topicId={topic.id} hideNone />
                </p>
                <p className="text-sm font-semibold text-body">
                  {passed ? `${ui.passed} · ${ui.best} ${test?.best}/10` : open ? (test ? `${ui.best} ${test.best}/10` : ui.ready) : ui.lockedHint}
                </p>
              </div>
              {open && !passed && <Play size={22} className={`shrink-0 ${style.text}`} aria-hidden="true" />}
            </div>
          );

          return (
            <li key={topic.id} className={shift}>
              {open ? (
                <Link href={`/${locale}/math/topic/${topic.id}?level=${level}&path=1`} aria-label={`${ui.levelOf} ${index + 1}: ${tr(topic.title, locale)}`}>
                  {body}
                </Link>
              ) : (
                <div aria-disabled="true" title={ui.lockedHint}>
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
