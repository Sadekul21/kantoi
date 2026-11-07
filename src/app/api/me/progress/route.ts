import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { getCollections } from "@/lib/collections";
import { isRateLimited } from "@/lib/rateLimit";
import { emptyMath, MAX_ACTIVITY, mergeMath, normalizeMath } from "@/math/merge";

// GET  /api/me/progress — the signed-in player's saved progress.
// POST /api/me/progress — send this browser's progress; the server merges it
// with the account copy and returns the result (guest progress is kept on first login).

const count = z.number().int().min(0).max(100000);
const record = z.object({ best: z.number().int().min(0).max(10), passed: z.boolean(), attempts: count });
const levelKey = z.string().regex(/^[a-z0-9-]{1,40}:[0-4]$/);
const topicKey = z.string().regex(/^[a-z0-9-]{1,40}$/);

const bodySchema = z.object({
  math: z.object({
    tests: z.record(levelKey, record),
    practice: z.record(levelKey, z.object({ right: count, wrong: count, streak: count })),
    master: z.record(topicKey, record),
    activity: z
      .array(
        z.object({
          t: z.number().int().positive(),
          kind: z.enum(["practice", "test", "master"]),
          topicId: topicKey,
          level: z.number().int().min(0).max(4),
          score: count.optional(),
          total: count.optional(),
          ok: z.boolean().optional(),
        }),
      )
      .max(MAX_ACTIVITY * 2),
  }),
  completed: z.array(z.string().regex(/^[a-z]+:[a-z0-9-]{1,40}$/)).max(200),
});

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  try {
    const { progress } = await getCollections();
    const doc = await progress.findOne({ _id: user.id });
    return NextResponse.json({ math: normalizeMath(doc?.math), completed: doc?.completed ?? [] });
  } catch (error) {
    console.error("Loading progress failed:", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
}

export async function POST(request: Request) {
  if (isRateLimited(request, 20)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid progress data" }, { status: 400 });
  if (Object.keys(parsed.data.math.tests).length + Object.keys(parsed.data.math.practice).length > 1000) {
    return NextResponse.json({ error: "Too much data" }, { status: 413 });
  }

  try {
    const { progress } = await getCollections();
    const doc = await progress.findOne({ _id: user.id });
    const math = mergeMath(normalizeMath(doc?.math ?? emptyMath), parsed.data.math);
    const completed = Array.from(new Set([...(doc?.completed ?? []), ...parsed.data.completed]));
    await progress.updateOne({ _id: user.id }, { $set: { math, completed, updatedAt: new Date() } }, { upsert: true });
    return NextResponse.json({ math, completed });
  } catch (error) {
    console.error("Saving progress failed:", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
}
