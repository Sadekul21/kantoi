import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { getCollections, startOfWeek } from "@/lib/collections";
import { cleanCampus } from "@/data/campuses";
import { isRateLimited } from "@/lib/rateLimit";

export const dynamic = "force-dynamic";

// GET /api/league — this week's top campuses and players, plus "me" if signed in.
export async function GET() {
  try {
    const { players, scores } = await getCollections();
    const since = startOfWeek();

    const campusRows = await scores
      .aggregate<{ _id: string; points: number }>([
        { $match: { createdAt: { $gte: since }, campus: { $ne: null } } },
        { $group: { _id: "$campus", points: { $sum: "$points" } } },
        { $sort: { points: -1 } },
        { $limit: 20 },
      ])
      .toArray();

    const playerRows = await scores
      .aggregate<{ _id: string; points: number }>([
        { $match: { createdAt: { $gte: since } } },
        { $group: { _id: "$userId", points: { $sum: "$points" } } },
        { $sort: { points: -1 } },
        { $limit: 20 },
      ])
      .toArray();

    // Look up player names and campuses for the top players.
    const playerDocs = await players.find({ _id: { $in: playerRows.map((row) => row._id) } }).toArray();
    const topPlayers = playerRows.map((row) => {
      const doc = playerDocs.find((item) => item._id === row._id);
      return {
        name: (doc?.name ?? "Player").split(" ")[0],
        campus: doc?.campus ?? null,
        points: row.points,
      };
    });

    const user = await getCurrentUser();
    let me = null;
    if (user) {
      const doc = await players.findOne({ _id: user.id });
      const myWeek = playerRows.find((row) => row._id === user.id)?.points ?? 0;
      const campusRank = doc?.campus ? campusRows.findIndex((row) => row._id === doc.campus) + 1 : 0;
      me = { name: user.name, campus: doc?.campus ?? null, weekPoints: myWeek, campusRank };
    }

    return NextResponse.json({
      campuses: campusRows.map((row) => ({ campus: row._id, points: row.points })),
      players: topPlayers,
      me,
    });
  } catch (error) {
        console.error("League failed:", error instanceof Error ? error.message : error);
    return NextResponse.json({ campuses: [], players: [], me: null, offline: true });
  }
}

const campusSchema = z.object({ campus: z.string().max(120) });

// POST /api/league — a signed-in player chooses (or types) their school, college or university.
export async function POST(request: Request) {
  if (isRateLimited(request, 10)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in" }, { status: 401 });

  const parsed = campusSchema.safeParse(await request.json().catch(() => null));
  const campus = parsed.success ? cleanCampus(parsed.data.campus) : null;
  if (!campus) return NextResponse.json({ error: "Please enter a valid school name" }, { status: 400 });

  try {
    const { players } = await getCollections();
    await players.updateOne(
      { _id: user.id },
      { $set: { campus, name: user.name }, $setOnInsert: { points: 0 } },
      { upsert: true },
    );
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Saving campus failed:", error);
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
}
