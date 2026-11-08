"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { Award, Coins, Flame, Star, Target, Trophy, TrendingUp } from "lucide-react";
import { tr, type Locale } from "@/i18n/config";
import { rankFor, type DistrictId } from "@/tech";
import { allMissionIds, zoneMissionIds } from "@/tech/engine/progress";
import { currentStreak } from "@/tech/engine/progress";
import { getMission } from "@/tech";
import { getLabMission } from "@/tech/missions";
import { getQuestLevel } from "@/tech/quest/levels";
import { dayKey, useTechProgress, type TechProgress } from "@/tech/store";
import { zones } from "@/tech/zones";
import { AgentAvatar } from "./Agent";
import ZoneIcon from "./ZoneIcon";

const T = {
  en: {
    title: "Agent profile", back: "← Tech City map", rankPos: (n: number, of: number) => `#${n} of ${of} this week`, noRank: "Sign in and finish a mission to get a rank", rankLoading: "Checking rank…",
    xp: "XP", coins: "Coins", cleared: "Missions cleared", stars: "Total stars", accuracy: "Accuracy", attempts: "Avg. attempts per clear", streak: "Day streak", best: "best",
    skills: "Skill by district", chart: "XP in the last 14 days", badges: "Badges", recent: "Recent activity", noActivity: "No activity yet — play a mission!", won: "cleared", tried: "attempt",
    improving: "Improving in", practice: "Needs practice", needData: "Play a few missions to unlock insights.",
    board: "Leaderboard", overall: "Overall", week: "This week", all: "All time", you: "you", empty: "No signed-in players on this board yet.", signIn: "Sign in to join the leaderboard — guest progress stays on this device.", missions: "missions", offline: "Leaderboard is offline right now.",
    badgeNames: { first: "First mission", five: "5 missions", twenty: "20 missions", perfect: "10 perfect runs", streak3: "3-day streak", streak7: "7-day streak", allZones: "Visited all 5 districts", rich: "500 coins" },
  },
  ms: {
    title: "Profil ejen", back: "← Peta Bandar Teknologi", rankPos: (n: number, of: number) => `#${n} daripada ${of} minggu ini`, noRank: "Log masuk dan selesaikan misi untuk dapat kedudukan", rankLoading: "Menyemak kedudukan…",
    xp: "XP", coins: "Syiling", cleared: "Misi selesai", stars: "Jumlah bintang", accuracy: "Ketepatan", attempts: "Purata cubaan setiap kejayaan", streak: "Hari berturut", best: "terbaik",
    skills: "Kemahiran mengikut daerah", chart: "XP dalam 14 hari lepas", badges: "Lencana", recent: "Aktiviti terkini", noActivity: "Belum ada aktiviti — main satu misi!", won: "selesai", tried: "cubaan",
    improving: "Semakin baik dalam", practice: "Perlu latihan", needData: "Main beberapa misi untuk membuka cerapan.",
    board: "Papan pendahulu", overall: "Keseluruhan", week: "Minggu ini", all: "Sepanjang masa", you: "anda", empty: "Belum ada pemain log masuk di papan ini.", signIn: "Log masuk untuk menyertai papan pendahulu — kemajuan tetamu kekal di peranti ini.", missions: "misi", offline: "Papan pendahulu tidak dapat dicapai sekarang.",
    badgeNames: { first: "Misi pertama", five: "5 misi", twenty: "20 misi", perfect: "10 larian sempurna", streak3: "3 hari berturut", streak7: "7 hari berturut", allZones: "Lawat kelima-lima daerah", rich: "500 syiling" },
  },
  zh: {
    title: "特工档案", back: "← 科技城地图", rankPos: (n: number, of: number) => `本周 ${of} 人中排第 ${n}`, noRank: "登录并完成任务即可获得排名", rankLoading: "正在查询排名…",
    xp: "XP", coins: "金币", cleared: "已完成任务", stars: "星星总数", accuracy: "成功率", attempts: "每次通关平均尝试", streak: "连续天数", best: "最佳",
    skills: "各城区技能", chart: "最近 14 天的 XP", badges: "徽章", recent: "最近活动", noActivity: "还没有活动——去玩一个任务吧！", won: "通关", tried: "尝试",
    improving: "进步领域", practice: "需要练习", needData: "多玩几个任务即可解锁分析。",
    board: "排行榜", overall: "总榜", week: "本周", all: "总计", you: "你", empty: "这个榜单还没有已登录的玩家。", signIn: "登录即可加入排行榜——访客进度只保存在本设备。", missions: "个任务", offline: "排行榜暂时无法连接。",
    badgeNames: { first: "第一个任务", five: "5 个任务", twenty: "20 个任务", perfect: "10 次完美通关", streak3: "连续 3 天", streak7: "连续 7 天", allZones: "走遍 5 个城区", rich: "500 金币" },
  },
};

type Board = { rows: { rank: number; name: string; campus: string | null; points: number; missions: number; me: boolean }[]; me: { rank: number; points: number; of: number } | null; signedIn: boolean; offline?: boolean };

const LOADED_AT = typeof window === "undefined" ? 0 : Date.now();
const clientNow = () => LOADED_AT;
const noop = () => () => {};

const zoneOf = (id: string): DistrictId | null => zones.find((z) => zoneMissionIds(z.id).includes(id))?.id ?? null;
function titleOf(id: string, locale: Locale) {
  const m = getLabMission(id) ?? getMission(id) ?? getQuestLevel(id);
  return m ? tr(m.title, locale) : id;
}

// Everything here is computed from the player's real play history on this device (+ the server leaderboard).
function useStats(p: TechProgress | null, now: number) {
  return useMemo(() => {
    const done = p?.done ?? {};
    const log = p?.log ?? [];
    const tries = p?.tries ?? {};
    const doneIds = Object.keys(done).filter((id) => allMissionIds().includes(id));
    const cleared = doneIds.length;
    const stars = doneIds.reduce((n, id) => n + done[id].stars, 0);
    const attempted = new Set([...Object.keys(tries), ...doneIds]);
    const totalTries = Object.values(tries).reduce((a, b) => a + b, 0);
    const accuracy = attempted.size ? Math.round((cleared / attempted.size) * 100) : 0;
    const avgAttempts = cleared ? Math.max(1, totalTries / cleared) : 0;
    const days = Array.from({ length: 14 }, (_, i) => (now ? dayKey(new Date(now - (13 - i) * 864e5)) : `d${i}`));
    const xpByDay = days.map((d) => log.filter((e) => e.ok && dayKey(new Date(e.at)) === d).reduce((n, e) => n + e.xp, 0));
    const perZone = zones.map((z) => {
      const ids = zoneMissionIds(z.id);
      const c = ids.filter((id) => done[id]).length;
      const t = ids.reduce((n, id) => n + (tries[id] ?? 0), 0);
      const recent = log.filter((e) => e.ok && e.at > now - 7 * 864e5 && ids.includes(e.id)).length;
      return { zone: z, cleared: c, total: ids.length, tries: t, recent };
    });
    const improving = [...perZone].filter((z) => z.recent > 0).sort((a, b) => b.recent - a.recent)[0] ?? null;
    const struggling = [...perZone].filter((z) => z.tries >= 3).map((z) => ({ ...z, ratio: z.tries / Math.max(1, z.cleared) })).sort((a, b) => b.ratio - a.ratio)[0] ?? null;
    return { cleared, stars, accuracy, avgAttempts, days, xpByDay, perZone, improving, struggling, recent: [...log].reverse().slice(0, 8) };
  }, [p, now]);
}

export default function TechProfile({ locale }: { locale: Locale }) {
  const ui = T[locale];
  const p = useTechProgress();
  // Real time only after hydration (the server may be in another time zone).
  const now = useSyncExternalStore(noop, clientNow, () => 0);
  const s = useStats(p, now);
  const [zone, setZone] = useState<"all" | DistrictId>("all");
  const [period, setPeriod] = useState<"week" | "all">("week");
  const [board, setBoard] = useState<Board | null>(null);
  const [weekRank, setWeekRank] = useState<Board["me"] | undefined>(undefined);

  useEffect(() => {
    let live = true;
    fetch(`/api/techcity/leaderboard?zone=${zone}&period=${period}`)
      .then((r) => r.json())
      .then((b: Board) => {
        if (!live) return;
        setBoard(b);
        if (zone === "all" && period === "week") setWeekRank(b.me);
      })
      .catch(() => live && setBoard({ rows: [], me: null, signedIn: false, offline: true }));
    return () => {
      live = false;
    };
  }, [zone, period]);

  const xp = p?.xp ?? 0;
  const { rank } = rankFor(xp);
  const streak = currentStreak(p);
  const maxDay = Math.max(10, ...s.xpByDay);
  const badges = [
    { id: "first", got: s.cleared >= 1 },
    { id: "five", got: s.cleared >= 5 },
    { id: "twenty", got: s.cleared >= 20 },
    { id: "perfect", got: Object.values(p?.done ?? {}).filter((d) => d.stars === 3).length >= 10 },
    { id: "streak3", got: (p?.best ?? 0) >= 3 },
    { id: "streak7", got: (p?.best ?? 0) >= 7 },
    { id: "allZones", got: s.perZone.every((z) => z.cleared > 0) },
    { id: "rich", got: (p?.coins ?? 0) >= 500 },
  ] as const;

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 pb-16 pt-6">
      <Link href={`/${locale}/tech`} className="text-sm font-bold text-cyan hover:underline">
        {ui.back}
      </Link>
      <section className="flex flex-wrap items-center gap-5 rounded-[26px] bg-gradient-to-r from-[#0B1F24] via-[#123B44] to-[#1D4ED8] p-5 text-white shadow-xl">
        <div className="rounded-2xl bg-white/10 p-1">
          <AgentAvatar agent={p?.agent} size={84} />
        </div>
        <div className="min-w-[220px] flex-1">
          <p className="text-xs font-extrabold uppercase tracking-widest text-white/70">{ui.title}</p>
          <h1 className="font-display text-3xl font-extrabold">
            {p?.agent?.name ?? "Agent"} · <span className="text-[#FFD23F]">{tr(rank.name, locale)}</span>
          </h1>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-white/85">
            <Trophy size={16} className="text-[#FFD23F]" />
            {weekRank === undefined ? ui.rankLoading : weekRank && weekRank.rank > 0 ? ui.rankPos(weekRank.rank, weekRank.of) : ui.noRank}
          </p>
        </div>
        <div className="flex gap-3">
          <span className="rounded-2xl bg-white/10 px-4 py-2 text-center">
            <span className="block font-display text-2xl font-extrabold">{xp}</span>
            <span className="text-xs font-bold text-white/75">{ui.xp}</span>
          </span>
          <span className="rounded-2xl bg-white/10 px-4 py-2 text-center">
            <span className="flex items-center justify-center gap-1 font-display text-2xl font-extrabold text-[#FFD23F]">
              <Coins size={20} /> {p?.coins ?? 0}
            </span>
            <span className="text-xs font-bold text-white/75">{ui.coins}</span>
          </span>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {[
          { icon: <Target size={18} />, label: ui.cleared, value: `${s.cleared}/${allMissionIds().length}` },
          { icon: <Star size={18} />, label: ui.stars, value: String(s.stars) },
          { icon: <TrendingUp size={18} />, label: ui.accuracy, value: `${s.accuracy}%` },
          { icon: <Award size={18} />, label: ui.attempts, value: s.avgAttempts ? s.avgAttempts.toFixed(1) : "—" },
          { icon: <Flame size={18} />, label: ui.streak, value: `${streak} · ${ui.best} ${p?.best ?? 0}` },
        ].map((c) => (
          <div key={c.label} className="rounded-2xl border border-line bg-white p-4">
            <p className="flex items-center gap-1.5 text-xs font-bold text-muted">
              {c.icon} {c.label}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold">{c.value}</p>
          </div>
        ))}
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-[22px] border border-line bg-white p-5">
          <h2 className="mb-3 font-display text-xl font-extrabold">{ui.skills}</h2>
          <ul className="flex flex-col gap-3">
            {s.perZone.map(({ zone: z, cleared, total }) => (
              <li key={z.id} className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white" style={{ background: z.colors.accent }}>
                  <ZoneIcon zone={z.id} size={18} />
                </span>
                <div className="flex-1">
                  <p className="flex justify-between text-sm font-bold">
                    <span>{tr(z.name, locale)}</span>
                    <span className="text-muted">
                      {cleared}/{total}
                    </span>
                  </p>
                  <div className="mt-1 h-2.5 rounded-full bg-line">
                    <div className="h-2.5 rounded-full" style={{ width: `${total ? (cleared / total) * 100 : 0}%`, background: z.colors.accent }} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <p className="rounded-xl bg-leaf-soft p-3 text-sm">
              <b>📈 {ui.improving}:</b> {s.improving ? tr(s.improving.zone.name, locale) : ui.needData}
            </p>
            <p className="rounded-xl bg-[#FEF3C7] p-3 text-sm">
              <b>🎯 {ui.practice}:</b> {s.struggling ? tr(s.struggling.zone.name, locale) : ui.needData}
            </p>
          </div>
        </section>

        <section className="rounded-[22px] border border-line bg-white p-5">
          <h2 className="mb-3 font-display text-xl font-extrabold">{ui.chart}</h2>
          <svg viewBox="0 0 280 120" className="w-full" role="img" aria-label={ui.chart}>
            <line x1="0" y1="100" x2="280" y2="100" stroke="#CBD5E1" />
            {s.xpByDay.map((v, i) => (
              <g key={s.days[i]}>
                <rect x={i * 20 + 3} y={100 - (v / maxDay) * 90} width="14" height={(v / maxDay) * 90} rx="3" fill={i === 13 ? "#F97316" : "#0E7490"} aria-label={`${v} XP`} />
                {i % 2 === 1 && (
                  <text x={i * 20 + 10} y="114" fontSize="7" textAnchor="middle" fill="#64748B">
                    {now ? s.days[i].slice(8) : ""}
                  </text>
                )}
              </g>
            ))}
          </svg>
          <h2 className="mb-2 mt-4 font-display text-xl font-extrabold">{ui.badges}</h2>
          <ul className="grid grid-cols-4 gap-2">
            {badges.map((b) => (
              <li key={b.id} className={`flex flex-col items-center gap-1 rounded-xl p-2 text-center text-[11px] font-bold ${b.got ? "bg-[#FEF3C7] text-ink" : "bg-page text-muted opacity-60"}`} title={ui.badgeNames[b.id]}>
                <Award size={22} className={b.got ? "text-[#D97706]" : ""} />
                {ui.badgeNames[b.id]}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
        <section className="rounded-[22px] border border-line bg-white p-5">
          <h2 className="mb-3 font-display text-xl font-extrabold">{ui.recent}</h2>
          {s.recent.length === 0 ? (
            <p className="text-sm text-muted">{ui.noActivity}</p>
          ) : (
            <ul className="flex flex-col gap-2 text-sm">
              {s.recent.map((e, i) => {
                const z = zoneOf(e.id);
                return (
                  <li key={i} className="flex items-center justify-between gap-2 rounded-xl bg-page px-3 py-2">
                    <span className="flex min-w-0 items-center gap-2">
                      {z && <ZoneIcon zone={z} size={16} className="shrink-0 text-muted" />}
                      <span className="truncate font-semibold">{titleOf(e.id, locale)}</span>
                    </span>
                    <span className={`shrink-0 text-xs font-bold ${e.ok ? "text-leaf" : "text-muted"}`}>
                      {e.ok ? `${"★".repeat(e.stars)} ${ui.won}${e.xp ? ` +${e.xp}` : ""}` : ui.tried}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="rounded-[22px] border border-line bg-white p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-extrabold">🏆 {ui.board}</h2>
            <div className="flex rounded-xl bg-page p-1 text-xs font-bold">
              {(["week", "all"] as const).map((pp) => (
                <button key={pp} type="button" aria-pressed={period === pp} onClick={() => setPeriod(pp)} className={`rounded-lg px-3 py-1.5 ${period === pp ? "bg-ink text-white" : ""}`}>
                  {pp === "week" ? ui.week : ui.all}
                </button>
              ))}
            </div>
          </div>
          <div className="mb-3 flex flex-wrap gap-1.5">
            {(["all", ...zones.map((z) => z.id)] as const).map((zid) => (
              <button key={zid} type="button" aria-pressed={zone === zid} onClick={() => setZone(zid)} className={`flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold ${zone === zid ? "border-ink bg-ink text-white" : "border-line"}`}>
                {zid !== "all" && <ZoneIcon zone={zid} size={13} />}
                {zid === "all" ? ui.overall : tr(zones.find((z) => z.id === zid)!.name, locale)}
              </button>
            ))}
          </div>
          {!board ? (
            <p className="text-sm text-muted">…</p>
          ) : board.offline ? (
            <p className="text-sm text-muted">{ui.offline}</p>
          ) : (
            <>
              {board.rows.length === 0 ? (
                <p className="rounded-xl bg-page p-3 text-sm text-muted">{ui.empty}</p>
              ) : (
                <ol className="flex flex-col gap-1.5">
                  {board.rows.map((r) => (
                    <li key={r.rank} className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm ${r.me ? "bg-[#FFEDD5] ring-2 ring-orange" : "bg-page"}`}>
                      <span className="w-7 font-display font-extrabold">{r.rank <= 3 ? ["🥇", "🥈", "🥉"][r.rank - 1] : `#${r.rank}`}</span>
                      <span className="flex-1 truncate font-bold">
                        {r.name} {r.me && <span className="text-xs text-orange-dark">({ui.you})</span>}
                        {r.campus && <span className="ml-1 text-xs font-semibold text-muted">· {r.campus}</span>}
                      </span>
                      <span className="text-xs text-muted">
                        {r.missions} {ui.missions}
                      </span>
                      <span className="font-extrabold">{r.points}</span>
                    </li>
                  ))}
                </ol>
              )}
              {board.me && board.me.rank > 20 && <p className="mt-2 rounded-xl bg-[#FFEDD5] px-3 py-2 text-sm font-bold">#{board.me.rank} · {board.me.points} ({ui.you})</p>}
              {!board.signedIn && <p className="mt-3 text-xs text-muted">{ui.signIn}</p>}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
