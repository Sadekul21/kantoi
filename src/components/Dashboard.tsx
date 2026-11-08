"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CheckCircle2, CloudOff, Loader2 } from "lucide-react";
import SignInPrompt from "@/components/SignInPrompt";
import StatusBadge, { statusIcon, statusStyle } from "@/components/math/StatusBadge";
import { authClient } from "@/lib/auth-client";
import { setSignedIn, syncAccount } from "@/lib/accountSync";
import { useProgress } from "@/lib/progress";
import { tr, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { categories, getTopic, levels, topics, topicsInCategory, type Level } from "@/math";
import { getMathUI } from "@/math/ui";
import { statusOrder, statusWeight, topicStatus, useMathProgress, type TopicStatus } from "@/math/store";
import { aiLevels } from "@/data/aiBohong";
import { scamLevels } from "@/data/scamHunter";
import { faktaPosts } from "@/data/faktaAuta";
import { allMissionIds } from "@/tech/engine/progress";

type Sync = "syncing" | "synced" | "failed";

// Personal dashboard for signed-in players: topic status, overall progress, recent activity.
export default function Dashboard({ locale }: { locale: Locale }) {
  const ui = getMathUI(locale);
  const common = getUI(locale);
  const { data: session, isPending } = authClient.useSession();
  const userId = session?.user.id;
  const math = useMathProgress();
  const games = useProgress();
  const [sync, setSync] = useState<{ user: string; state: Sync } | null>(null);
  const [filter, setFilter] = useState<TopicStatus | "all">("all");

  // Merge this browser's (guest) progress with the account copy whenever the dashboard opens.
  useEffect(() => {
    if (!userId) return;
    setSignedIn(true);
    let cancelled = false;
    syncAccount().then((ok) => {
      if (!cancelled) setSync({ user: userId, state: ok ? "synced" : "failed" });
    });
    return () => {
      cancelled = true;
    };
  }, [userId]);

  if (isPending) return <p className="py-16 text-center font-semibold text-muted">{common.common.loading}</p>;
  if (!session) return <SignInPrompt message={ui.dashSignIn} buttonLabel={common.nav.signIn} />;

  const syncState: Sync = sync && sync.user === userId ? sync.state : "syncing";
  const statuses = new Map(topics.map((t) => [t.id, topicStatus(math, t.id)]));
  const counts = statusOrder.map((s) => ({ status: s, count: [...statuses.values()].filter((v) => v === s).length }));
  const overall = Math.round([...statuses.values()].reduce((sum, s) => sum + statusWeight[s], 0) / topics.length);
  const activity = math?.activity.slice(0, 10) ?? [];
  const done = (prefix: string) => games?.completed.filter((key) => key.startsWith(`${prefix}:`)).length ?? 0;
  const gameRows = [
    { label: common.home.aiTitle, href: `/${locale}/play/ai-bohong`, value: done("ai"), total: aiLevels.length },
    { label: common.home.scamTitle, href: `/${locale}/play/scam-hunter`, value: done("scam"), total: scamLevels.length },
    { label: common.home.faktaTitle, href: `/${locale}/play/fakta-auta`, value: done("fakta"), total: faktaPosts.length },
    { label: common.nav.tech, href: `/${locale}/tech`, value: done("tech"), total: allMissionIds().length },
  ];
  const kindLabel = { practice: ui.actPractice, test: ui.actTest, master: ui.actMaster };
  const timeFormat = new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : locale === "ms" ? "ms-MY" : "en-MY", { dateStyle: "medium", timeStyle: "short" });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-semibold text-body">{ui.dashHello},</p>
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{session.user.name}</h1>
        </div>
        <p className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-body ring-1 ring-line" aria-live="polite">
          {syncState === "syncing" && <Loader2 size={15} className="animate-spin" />}
          {syncState === "synced" && <CheckCircle2 size={15} className="text-leaf" />}
          {syncState === "failed" && <CloudOff size={15} className="text-orange-dark" />}
          {syncState === "syncing" ? ui.syncing : syncState === "synced" ? ui.synced : ui.syncFailed}
        </p>
      </div>

      {/* Overall progress */}
      <section className="rounded-[24px] bg-teal p-6 text-white">
        <div className="flex items-end justify-between gap-3">
          <h2 className="font-display text-xl font-extrabold">{ui.overall}</h2>
          <p className="font-display text-4xl font-extrabold text-mint">{overall}%</p>
        </div>
        <div className="mt-3 h-3 rounded-full bg-white/15" role="progressbar" aria-valuenow={overall} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-3 rounded-full bg-mint transition-all" style={{ width: `${overall}%` }} />
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {counts.map(({ status, count }) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(filter === status ? "all" : status)}
              aria-pressed={filter === status}
              title={ui.statusHelp[status]}
              className={`rounded-2xl px-3 py-3 text-left transition ${filter === status ? "bg-white text-ink" : "bg-white/10 hover:bg-white/15"}`}
            >
              <p className="font-display text-2xl font-extrabold">
                {statusIcon[status]} {count}
              </p>
              <p className="text-xs font-bold opacity-80">{ui.statusLabels[status]}</p>
            </button>
          ))}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Every topic with its status */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-extrabold">{ui.allTopicsStatus}</h2>
            {filter !== "all" && (
              <button type="button" onClick={() => setFilter("all")} className="rounded-full bg-white px-3 py-1 text-sm font-bold ring-1 ring-line">
                {ui.filterAll} ✕
              </button>
            )}
          </div>
          {categories.map((category) => {
            const list = topicsInCategory(category.id).filter((t) => filter === "all" || statuses.get(t.id) === filter);
            if (list.length === 0) return null;
            return (
              <div key={category.id} className="rounded-[20px] border border-line bg-white p-4">
                <p className="mb-2 font-display font-extrabold">
                  {category.emoji} {tr(category.name, locale)}
                </p>
                <ul className="flex flex-col gap-1">
                  {list.map((topic) => (
                    <li key={topic.id}>
                      <Link href={`/${locale}/math/topic/${topic.id}?level=${topic.levels[0]}`} className="flex items-center justify-between gap-2 rounded-xl px-2 py-2 hover:bg-page">
                        <span className="min-w-0 text-[15px] font-semibold">{tr(topic.title, locale)}</span>
                        <StatusBadge locale={locale} status={statuses.get(topic.id)} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </section>

        <aside className="flex flex-col gap-6">
          {/* Recent activity */}
          <section className="rounded-[20px] border border-line bg-white p-4">
            <h2 className="mb-3 font-display text-lg font-extrabold">{ui.recent}</h2>
            {activity.length === 0 ? (
              <p className="text-sm text-body">{ui.noActivity}</p>
            ) : (
              <ul className="flex flex-col gap-2.5">
                {activity.map((item) => {
                  const topic = getTopic(item.topicId);
                  if (!topic) return null;
                  return (
                    <li key={`${item.t}-${item.kind}-${item.topicId}`} className="flex gap-3">
                      <span className={`mt-0.5 h-8 w-8 shrink-0 rounded-lg text-center text-base leading-8 ${item.ok ? statusStyle.proficient : statusStyle.attempted}`} aria-hidden="true">
                        {item.kind === "master" ? "🏆" : item.kind === "test" ? "📝" : "💪"}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold">{tr(topic.title, locale)}</p>
                        <p className="text-xs text-body">
                          {kindLabel[item.kind]} · {tr(levels[item.level as Level].short, locale)}
                          {item.total ? ` · ${item.score ?? 0}/${item.total} ${ui.correctOf}` : ""}
                        </p>
                        <p className="text-[11px] text-muted">{timeFormat.format(item.t)}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {/* Games */}
          <section className="rounded-[20px] border border-line bg-white p-4">
            <h2 className="mb-3 font-display text-lg font-extrabold">{ui.gamesTitle}</h2>
            <ul className="flex flex-col gap-3">
              {gameRows.map((row) => (
                <li key={row.href}>
                  <Link href={row.href} className="block rounded-xl p-2 hover:bg-page">
                    <div className="flex justify-between text-sm font-bold">
                      <span>{row.label}</span>
                      <span>
                        {row.value}/{row.total} <span className="font-semibold text-muted">{ui.casesDone}</span>
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 rounded-full bg-line">
                      <div className="h-2 rounded-full bg-orange" style={{ width: `${Math.round((row.value / row.total) * 100)}%` }} />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={`/${locale}/progress`} className="mt-3 block text-sm font-bold text-cyan hover:underline">
              {common.nav.progress} →
            </Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
