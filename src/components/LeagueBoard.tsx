"use client";

import { useEffect, useState } from "react";
import { Trophy } from "lucide-react";
import { toast } from "sonner";
import SignInPrompt from "@/components/SignInPrompt";
import Link from "next/link";
import CampusPicker from "@/components/CampusPicker";
import { POINTS } from "@/lib/scoring";
import { MASTER_POINTS, MATH_POINTS } from "@/math";
import type { Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { authClient } from "@/lib/auth-client";

type LeagueData = {
  campuses: { campus: string; points: number }[];
  players: { name: string; campus: string | null; points: number }[];
  me: { name: string; campus: string | null; weekPoints: number; campusRank: number } | null;
};

export default function LeagueBoard({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const { data: session, isPending } = authClient.useSession();
  const [data, setData] = useState<LeagueData | null>(null);
  const [tab, setTab] = useState<"campuses" | "players">("campuses");
  const [campus, setCampus] = useState("");
  const [saving, setSaving] = useState(false);

  const [reloadKey, setReloadKey] = useState(0);

  // Load the league once we know whether the player is signed in (and after saving a campus).
  useEffect(() => {
    if (isPending) return;
    let cancelled = false;
    fetch("/api/league", { cache: "no-store" })
      .then((response) => response.json())
      .then((json: LeagueData) => {
        if (cancelled) return;
        setData(json);
        if (json.me?.campus) setCampus(json.me.campus);
      })
      .catch(() => {
        if (!cancelled) setData({ campuses: [], players: [], me: null });
      });
    return () => {
      cancelled = true;
    };
  }, [isPending, session?.user.id, reloadKey]);

  async function handleSaveCampus(event: React.FormEvent) {
    event.preventDefault();
    if (!campus) return;
    setSaving(true);
    const response = await fetch("/api/league", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ campus }),
    });
    setSaving(false);
    if (response.ok) {
      toast.success(ui.common.savedToCampus);
      setReloadKey(reloadKey + 1);
    } else {
      toast.error(ui.common.error);
    }
  }

  const rows = tab === "campuses" ? data?.campuses ?? [] : data?.players ?? [];
  const base = `/${locale}`;
  const ways = [
    { emoji: "🧮", label: ui.league.mathTest, points: MATH_POINTS, unit: ui.league.perTest, href: `${base}/math` },
    { emoji: "🏆", label: ui.league.mathMaster, points: MASTER_POINTS, unit: ui.league.perMaster, href: `${base}/math` },
    { emoji: "🛡️", label: ui.league.techMission, points: "15–25", unit: ui.league.perMission, href: `${base}/tech` },
    { emoji: "🤖", label: ui.home.aiTitle, points: POINTS.ai, unit: ui.league.perLevel, href: `${base}/play/ai-bohong` },
    { emoji: "📱", label: ui.home.scamTitle, points: POINTS.scam, unit: ui.league.perLevel, href: `${base}/play/scam-hunter` },
    { emoji: "📰", label: ui.home.faktaTitle, points: POINTS.fakta, unit: ui.league.perLevel, href: `${base}/play/fakta-auta` },
    { emoji: "📅", label: ui.home.dailyTitle, points: POINTS.daily, unit: ui.league.perDay, href: `${base}/daily` },
    { emoji: "😈", label: ui.chat.title, points: POINTS.boss, unit: ui.league.perWin, href: `${base}/boss` },
  ];

  return (
    <div className="flex flex-col gap-5">
      {!isPending && !session && <SignInPrompt message={ui.league.signInPrompt} buttonLabel={ui.nav.signIn} />}

      {session && (
        <div className="bg-grid flex flex-col gap-4 rounded-3xl bg-teal p-5 text-white sm:p-6">
          <div>
            <p className="text-sm font-semibold text-[#C8E6EA]">{ui.league.yourCampus}</p>
            <p className="font-display text-2xl font-extrabold">
              {data?.me?.campus ?? "—"}
              {data?.me?.campusRank ? ` · ${ui.league.rank} ${data.me.campusRank}` : ""}
            </p>
            <p className="text-sm text-[#C8E6EA]">
              +{data?.me?.weekPoints ?? 0} {ui.league.pts}
            </p>
          </div>
          <form onSubmit={handleSaveCampus} className="flex flex-col gap-2 sm:flex-row">
            <CampusPicker locale={locale} value={campus} onChange={setCampus} />
            <button disabled={saving || !campus} className="rounded-xl bg-sun px-6 py-3 font-extrabold text-ink disabled:opacity-60">
              {ui.league.save}
            </button>
          </form>
        </div>
      )}

      <section className="rounded-3xl border border-line bg-white p-5">
        <h2 className="font-display text-lg font-extrabold">{ui.league.earnTitle}</h2>
        <p className="mb-3 text-sm text-body">{ui.league.earnText}</p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {ways.map((way) => (
            <li key={way.label}>
              <Link href={way.href} className="flex items-center gap-3 rounded-2xl bg-page px-3 py-2.5 transition hover:bg-cyan-soft">
                <span className="text-2xl" aria-hidden="true">
                  {way.emoji}
                </span>
                <span className="min-w-0 flex-1 text-sm font-bold">{way.label}</span>
                <span className="shrink-0 text-right text-sm">
                  <b className="font-display text-base text-orange-dark">+{way.points}</b> <span className="text-xs text-muted">{way.unit}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div role="tablist" aria-label={ui.league.title} className="flex rounded-xl bg-white p-1">
        {(["campuses", "players"] as const).map((item) => (
          <button
            key={item}
            role="tab"
            aria-selected={tab === item}
            onClick={() => setTab(item)}
            className={`flex-1 rounded-lg py-2.5 font-bold transition ${tab === item ? "bg-cyan text-white" : "text-body"}`}
          >
            {item === "campuses" ? ui.league.campuses : ui.league.players}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-3xl border border-line bg-white">
        {data === null ? (
          <div className="flex flex-col gap-2 p-4">
            {[0, 1, 2, 3].map((item) => (
              <div key={item} className="h-12 animate-pulse rounded-xl bg-page" />
            ))}
          </div>
        ) : rows.length === 0 ? (
          <p className="p-6 text-center font-semibold text-body">{ui.league.empty}</p>
        ) : (
          <ol>
            {rows.map((row, index) => {
              const name = "campus" in row && tab === "campuses" ? row.campus : (row as LeagueData["players"][number]).name;
              const sub = tab === "players" ? (row as LeagueData["players"][number]).campus : null;
              return (
                <li key={`${name}-${index}`} className="flex items-center gap-3 border-b border-page px-4 py-3.5 last:border-0">
                  <span className={`w-7 text-center font-extrabold ${index === 0 ? "text-orange-dark" : "text-muted"}`}>
                    {index === 0 ? <Trophy size={18} className="mx-auto" /> : index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{name}</span>
                    {sub && <span className="block truncate text-xs text-muted">{sub}</span>}
                  </span>
                  <span className="font-bold tabular-nums">
                    {row.points} {ui.league.pts}
                  </span>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </div>
  );
}
