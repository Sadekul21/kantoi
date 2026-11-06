import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { getCollections } from "@/lib/collections";
import { checkAnswer } from "@/lib/scoring";

const bodySchema = z.object({
  levelKey: z.string().max(60),
  answer: z.string().max(20),
});

// POST /api/progress — the browser sends which level and what answer was chosen.
// We check the answer ourselves and, for signed-in players, save the points.
export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { levelKey, answer } = parsed.data;
  const result = checkAnswer(levelKey, answer);
  if (!result) {
    return NextResponse.json({ error: "Unknown level" }, { status: 400 });
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ signedIn: false, saved: false, already: false, correct: result.correct });
  }
  if (!result.correct) {
    return NextResponse.json({ signedIn: true, saved: false, already: false, correct: false });
  }

  try {
    const { players, scores } = await getCollections();
    const player = await players.findOne({ _id: user.id });

    await scores.insertOne({
      userId: user.id,
      levelKey,
      points: result.points,
      campus: player?.campus ?? null,
      createdAt: new Date(),
    });

    await players.updateOne(
      { _id: user.id },
      { $inc: { points: result.points }, $setOnInsert: { name: user.name, campus: null } },
      { upsert: true },
    );

    return NextResponse.json({ signedIn: true, saved: true, already: false, correct: true });
  } catch (error) {
    // Code 11000 = this player already got points for this level.
    if (error && typeof error === "object" && "code" in error && error.code === 11000) {
      return NextResponse.json({ signedIn: true, saved: false, already: true, correct: true });
    }
    console.error("Saving progress failed:", error);
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
}
