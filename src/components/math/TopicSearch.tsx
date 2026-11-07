"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { tr, type Locale } from "@/i18n/config";
import { categories, levels, topics } from "@/math";
import { getMathUI } from "@/math/ui";
import StatusBadge from "./StatusBadge";

// "Stuck on something?" — find a topic in any language and jump to it.
export default function TopicSearch({ locale }: { locale: Locale }) {
  const ui = getMathUI(locale);
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return topics
      .filter((t) => {
        const category = categories.find((c) => c.id === t.category)!;
        const text = [t.title.en, t.title.ms, t.title.zh, category.name.en, category.name.ms, category.name.zh, t.id].join(" ").toLowerCase();
        return text.includes(q);
      })
      .slice(0, 8);
  }, [query]);

  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-center gap-3 rounded-2xl border-2 border-line bg-white px-4 py-3 focus-within:border-cyan">
        <Search size={20} className="text-muted" aria-hidden="true" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={ui.searchPlaceholder}
          aria-label={ui.searchPlaceholder}
          className="w-full bg-transparent text-base font-semibold outline-none placeholder:text-muted"
        />
      </label>
      {query.trim().length >= 2 && (
        <ul className="flex flex-col gap-2">
          {results.length === 0 && <li className="px-2 text-sm font-semibold text-muted">{ui.noResults}</li>}
          {results.map((t) => (
            <li key={t.id}>
              <Link
                href={`/${locale}/math/topic/${t.id}?level=${t.levels[0]}`}
                className="flex items-center justify-between gap-3 rounded-xl border border-line bg-white px-4 py-3 font-bold hover:border-cyan"
              >
                <span className="flex flex-wrap items-center gap-2">
                  {tr(t.title, locale)} <StatusBadge locale={locale} topicId={t.id} hideNone />
                </span>
                <span className="shrink-0 text-xs font-semibold text-muted">
                  {t.levels.map((l) => tr(levels[l].short, locale)).join(" · ")}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
