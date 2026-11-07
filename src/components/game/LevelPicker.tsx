"use client";

import Link from "next/link";
import { BookOpen, Check, ChevronLeft, Play } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getScamUI } from "@/data/scamLibraryUi";
import { getUI } from "@/i18n/ui";

type Item = { id: string; label: string; note?: string; done: boolean; libraryId?: string };

type LevelPickerProps = {
  locale: Locale;
  title: string;
  backHref: string;
  items: Item[];
  onPick: (index: number) => void;
  bossHref?: string;
};

// The level map shown before a case starts: how many levels, what each one is about,
// which ones you already solved. Tap any level to start from there.
export default function LevelPicker({ locale, title, backHref, items, onPick, bossHref }: LevelPickerProps) {
  const ui = getScamUI(locale);
  const doneCount = items.filter((item) => item.done).length;
  const firstOpen = Math.max(0, items.findIndex((item) => !item.done));

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-16 pt-6 sm:pt-10">
      <div className="mb-5 flex items-center gap-3">
        <Link href={backHref} aria-label={getUI(locale).common.back} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-white hover:border-cyan">
          <ChevronLeft size={20} />
        </Link>
        <div className="min-w-0 flex-1">
          <h1 className="truncate font-display text-2xl font-extrabold">{title}</h1>
          <p className="text-sm font-semibold text-muted">
            {ui.levelsTitle}: {items.length} {ui.levelsCount} · {doneCount} {ui.done.toLowerCase()}
          </p>
        </div>
      </div>

      <ol className="flex flex-col gap-3">
        {items.map((item, index) => (
          <li key={item.id} className="flex items-stretch gap-2">
            <button
              type="button"
              onClick={() => onPick(index)}
              className={`flex min-w-0 flex-1 items-center gap-4 rounded-2xl border-2 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:shadow-lg ${
                index === firstOpen ? "border-orange" : item.done ? "border-leaf" : "border-line"
              }`}
            >
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-lg font-extrabold text-white ${item.done ? "bg-leaf" : index === firstOpen ? "bg-orange" : "bg-teal"}`}>
                {item.done ? <Check size={22} strokeWidth={3} /> : index + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-extrabold uppercase tracking-wide text-muted">
                  {ui.topicLabel} {index + 1}
                  {index === firstOpen && !item.done && <span className="ml-2 rounded bg-orange px-1.5 py-0.5 text-white">{ui.playFrom}</span>}
                </span>
                <span className="block font-bold leading-snug">{item.label}</span>
                {item.note && <span className="block truncate text-sm text-body">{item.note}</span>}
              </span>
              <Play size={20} className="shrink-0 text-cyan" aria-hidden="true" />
            </button>
            {item.libraryId && (
              <Link
                href={`/${locale}/scams#${item.libraryId}`}
                aria-label={ui.libraryLink}
                title={ui.libraryLink}
                className="flex w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-line bg-white text-cyan hover:border-cyan"
              >
                <BookOpen size={20} />
              </Link>
            )}
          </li>
        ))}
      </ol>

      <button
        type="button"
        onClick={() => onPick(firstOpen)}
        className="mt-5 w-full rounded-2xl bg-orange px-6 py-4 text-lg font-extrabold text-white shadow-[0_4px_0_#C2410C] hover:brightness-105"
      >
        {doneCount > 0 && doneCount < items.length ? ui.playFrom : ui.playAll} →
      </button>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Link href={`/${locale}/scams`} className="flex items-center gap-3 rounded-2xl bg-cyan-soft p-4 font-bold text-[#0B3B45] hover:shadow-md">
          <BookOpen size={22} className="shrink-0" /> {ui.libraryLink}
        </Link>
        {bossHref && (
          <Link href={bossHref} className="flex items-center gap-3 rounded-2xl bg-orange-soft p-4 font-bold text-[#9A3412] hover:shadow-md">
            <span className="text-xl" aria-hidden="true">
              🤖
            </span>
            {ui.struggle}
          </Link>
        )}
      </div>
    </div>
  );
}
