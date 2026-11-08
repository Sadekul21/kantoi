import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getCollections, startOfWeek } from "@/lib/collections";
import { curriculum } from "@/tech/curriculum";
import type { DistrictId } from "@/tech";

export const dynamic = "force-dynamic";

const ZONES = ["code", "cyber", "data", "ai", "harbor"] as const;

// GET /api/techcity/leaderboard?zone=all|code|…&period=week|all
// Real Tech City points from signed-in players (each mission counts once per player).
export async function GET(request: Request) {
  const url = new URL(request.url);
  const zoneParam = url.searchParams.get("zone") ?? "all";
  const zone = (ZONES as readonly string[]).includes(zoneParam) ? (zoneParam as DistrictId) : null;
  const period = url.searchParams.get("period") === "all" ? "all" : "week";
  try {
    const { players, scores } = await getCollections();
    const ids = (zone ? [zone] : ZONES).flatMap((z) => curriculum[z].flatMap((s) => s.levels.flatMap((l) => l.missionIds)));
    const match: Record<string, unknown> = { levelKey: { $in: ids.map((id) => `tech:${id}`) } };
    if (period === "week") match.createdAt = { $gte: startOfWeek() };

    const grouped = await scores
      .aggregate<{ _id: string; points: number; missions: number }>([{ $match: match }, { $group: { _id: "$userId", points: { $sum: "$points" }, missions: { $sum: 1 } } }, { $sort: { points: -1, _id: 1 } }])
      .toArray();
    const top = grouped.slice(0, 20);
    const docs = await players.find({ _id: { $in: top.map((r) => r._id) } }).toArray();
    const user = await getCurrentUser();
    const rows = top.map((r, i) => {
      const doc = docs.find((d) => d._id === r._id);
      return { rank: i + 1, name: (doc?.name ?? "Player").split(" ")[0], campus: doc?.campus ?? null, points: r.points, missions: r.missions, me: user?.id === r._id };
    });
    let me = null;
    if (user) {
      const idx = grouped.findIndex((r) => r._id === user.id);
      me = idx >= 0 ? { rank: idx + 1, points: grouped[idx].points, missions: grouped[idx].missions, of: grouped.length } : { rank: 0, points: 0, missions: 0, of: grouped.length };
    }
    return NextResponse.json({ zone: zone ?? "all", period, rows, me, signedIn: Boolean(user) });
  } catch (error) {
    console.error("Tech leaderboard failed:", error instanceof Error ? error.message : error);
    return NextResponse.json({ zone: zone ?? "all", period, rows: [], me: null, signedIn: false, offline: true });
  }
}
