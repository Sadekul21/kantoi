import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getCollections } from "@/lib/collections";
import { quickQuestions } from "@/data/quick";

export const dynamic = "force-dynamic";

// A short, easy-to-share code like "k7m2p9qa".
function makeCode() {
  const letters = "abcdefghjkmnpqrstuvwxyz23456789";
  let code = "";
  for (let i = 0; i < 8; i++) code += letters[Math.floor(Math.random() * letters.length)];
  return code;
}

// Pick 5 questions: at least 1 safe message and at least 3 scams, in random order.
function pickQuestions() {
  const shuffled = [...quickQuestions].sort(() => Math.random() - 0.5);
  const scams = shuffled.filter((q) => q.isScam).slice(0, 3);
  const safe = shuffled.filter((q) => !q.isScam).slice(0, 1);
  const rest = shuffled.filter((q) => !scams.includes(q) && !safe.includes(q)).slice(0, 1);
  return [...scams, ...safe, ...rest].sort(() => Math.random() - 0.5).map((q) => q.id);
}

// GET /api/family — the signed-in player's latest challenges with results.
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in" }, { status: 401 });

  try {
    const { families } = await getCollections();
    const list = await families.find({ ownerId: user.id }).sort({ createdAt: -1 }).limit(5).toArray();
    return NextResponse.json({
      challenges: list.map((item) => ({ id: item._id, createdAt: item.createdAt, results: item.results })),
    });
  } catch (error) {
    console.error("Family list failed:", error);
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
}

// POST /api/family — create a new 5-question challenge.
export async function POST() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in" }, { status: 401 });

  try {
    const { families } = await getCollections();
    const id = makeCode();
    await families.insertOne({
      _id: id,
      ownerId: user.id,
      ownerName: (user.name ?? "A friend").split(" ")[0],
      questionIds: pickQuestions(),
      results: [],
      createdAt: new Date(),
    });
    return NextResponse.json({ id });
  } catch (error) {
    console.error("Family create failed:", error);
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
}
