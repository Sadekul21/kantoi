import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { getCollections } from "@/lib/collections";
import { isRateLimited } from "@/lib/rateLimit";
import { checkBoss, getMission, passMark, tierPoints } from "@/tech";
import { getLabMission, quizScore } from "@/tech/missions";

// POST /api/techcity/score — re-checks a mission's boss answers on the server
// and gives League points to signed-in players (once per mission).

const bodySchema = z.object({
  missionId: z.string().max(40),
  answers: z.array(z.string().max(60)).max(10),
});

export async function POST(request: Request) {
  if (isRateLimited(request, 30)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  // Game missions (code labs) are checked by their quiz; classic missions by their boss round.
  const lab = getLabMission(parsed.data.missionId);
  const mission = getMission(parsed.data.missionId);
  const expected = lab ? lab.quiz.length : mission?.boss.length;
  if (!expected || parsed.data.answers.length !== expected) return NextResponse.json({ error: "Unknown mission" }, { status: 400 });

  const score = lab ? quizScore(lab, parsed.data.answers.map(Number)) : mission!.boss.filter((task, i) => checkBoss(task, parsed.data.answers[i])).length;
  const passed = score >= passMark(expected);
  const user = await getCurrentUser();
  if (!user || !passed) return NextResponse.json({ score, passed, saved: false });

  const id = lab ? lab.id : mission!.id;
  const points = lab ? lab.points : tierPoints[mission!.tier];
  try {
    const { players, scores } = await getCollections();
    const player = await players.findOne({ _id: user.id });
    await scores.insertOne({ userId: user.id, levelKey: `tech:${id}`, points, campus: player?.campus ?? null, createdAt: new Date() });
    await players.updateOne({ _id: user.id }, { $inc: { points }, $setOnInsert: { name: user.name, campus: null } }, { upsert: true });
    return NextResponse.json({ score, passed, saved: true });
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === 11000) return NextResponse.json({ score, passed, saved: false, already: true });
    console.error("Saving tech score failed:", error instanceof Error ? error.message : error);
    return NextResponse.json({ score, passed, saved: false });
  }
}
