"use client";

import type { Locale } from "@/i18n/config";
import { getMathUI } from "@/math/ui";
import { topicStatus, useMathProgress, type TopicStatus } from "@/math/store";

export const statusStyle: Record<TopicStatus, string> = {
  mastered: "bg-sun text-ink",
  proficient: "bg-leaf text-white",
  familiar: "bg-cyan text-white",
  attempted: "bg-orange-soft text-[#9A3412]",
  none: "bg-page text-muted",
};

export const statusIcon: Record<TopicStatus, string> = { mastered: "🏆", proficient: "✅", familiar: "📘", attempted: "✏️", none: "○" };

type Props = { locale: Locale; topicId?: string; status?: TopicStatus; hideNone?: boolean; size?: "sm" | "md" };

// Small coloured label: Mastered / Proficient / Familiar / Attempted / Not started.
export default function StatusBadge({ locale, topicId, status, hideNone = false, size = "sm" }: Props) {
  const ui = getMathUI(locale);
  const progress = useMathProgress();
  const value = status ?? (topicId ? topicStatus(progress, topicId) : "none");
  if (hideNone && value === "none") return null;

  return (
    <span
      title={ui.statusHelp[value]}
      className={`inline-flex shrink-0 items-center gap-1 rounded-full font-bold ${statusStyle[value]} ${size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-3 py-1 text-sm"}`}
    >
      <span aria-hidden="true">{statusIcon[value]}</span>
      {ui.statusLabels[value]}
    </span>
  );
}
