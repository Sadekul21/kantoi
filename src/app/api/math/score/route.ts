import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { getCollections } from "@/lib/collections";
import { getTopic, isCorrect, makeMasterQuestions, makeQuestions, masterKey, MASTER_PASS, MASTER_POINTS, MASTER_SIZE, mathLevelKey, MATH_POINTS, PASS_MARK, TEST_SIZE, type Level } from "@/math";

// POST /api/math/score — the browser sends the test seed and the answers.
// We rebuild the exact same questions from the seed and mark them ourselves,
// so a score can't be faked by editing the page.

const bodySchema = z.object({
  mode: z.enum(["test", "master"]).default("test"),
  topicId: z.string().max(40),
  level: z.number().int().min(0).max(4),
  seed: z.number().int().nonnegative(),
  answers: z.array(z.string().max(60)).max(TEST_SIZE),
});

export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  const { topicId, seed, answers } = parsed.data;
  const level = parsed.data.level as Level;
  const topic = getTopic(topicId);
  if (!topic) return NextResponse.json({ error: "Unknown topic" }, { status: 400 });

  const master = parsed.data.mode === "master";
  const size = master ? MASTER_SIZE : TEST_SIZE;
  if (answers.length !== size) return NextResponse.json({ error: "Wrong number of answers" }, { status: 400 });

  const questions = master ? makeMasterQuestions(topic, level, seed) : makeQuestions(topic, level, seed, size);
  const score = questions.filter((q, i) => isCorrect(q, answers[i] ?? "")).length;
  const passed = score >= (master ? MASTER_PASS : PASS_MARK);
  const points = master ? MASTER_POINTS : MATH_POINTS;

  const user = await getCurrentUser();
  if (!user || !passed) return NextResponse.json({ score, passed, signedIn: Boolean(user), saved: false, already: false });

  try {
    const { players, scores } = await getCollections();
    const player = await players.findOne({ _id: user.id });
    await scores.insertOne({
      userId: user.id,
      levelKey: master ? masterKey(topicId) : mathLevelKey(topicId, level),
      points,
      campus: player?.campus ?? null,
      createdAt: new Date(),
    });
    await players.updateOne(
      { _id: user.id },
      { $inc: { points }, $setOnInsert: { name: user.name, campus: null } },
      { upsert: true },
    );
    return NextResponse.json({ score, passed, signedIn: true, saved: true, already: false });
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === 11000) {
      return NextResponse.json({ score, passed, signedIn: true, saved: false, already: true });
    }
    console.error("Saving math score failed:", error);
    return NextResponse.json({ score, passed, signedIn: true, saved: false, already: false });
  }
}
