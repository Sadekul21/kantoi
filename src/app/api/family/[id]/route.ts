import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getCollections } from "@/lib/collections";
import { quickQuestions } from "@/data/quick";

export const dynamic = "force-dynamic";

// GET /api/family/abc123 — anyone with the link can load the challenge (no answers included).
export async function GET(_request: NextRequest, context: RouteContext<"/api/family/[id]">) {
  const { id } = await context.params;
  try {
    const { families } = await getCollections();
    const challenge = await families.findOne({ _id: id });
    if (!challenge) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ ownerName: challenge.ownerName, questionIds: challenge.questionIds });
  } catch (error) {
    console.error("Family load failed:", error);
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
}

const resultSchema = z.object({
  name: z.string().trim().min(1).max(30),
  answers: z.array(z.enum(["scam", "safe"])).length(5),
});

// POST /api/family/abc123 — a family member sends their answers. We mark them on the server.
export async function POST(request: NextRequest, context: RouteContext<"/api/family/[id]">) {
  const { id } = await context.params;
  const parsed = resultSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid answers" }, { status: 400 });

  try {
    const { families } = await getCollections();
    const challenge = await families.findOne({ _id: id });
    if (!challenge) return NextResponse.json({ error: "Not found" }, { status: 404 });

    const score = challenge.questionIds.reduce((total, questionId, index) => {
      const question = quickQuestions.find((q) => q.id === questionId);
      const said = parsed.data.answers[index];
      return question && (said === "scam") === question.isScam ? total + 1 : total;
    }, 0);

    // Keep the newest 30 results so one link can't grow forever.
    await families.updateOne(
      { _id: id },
      {
        $push: {
          results: {
            $each: [{ name: parsed.data.name, score, total: 5, at: new Date() }],
            $slice: -30,
          },
        },
      },
    );

    return NextResponse.json({ score, total: 5 });
  } catch (error) {
    console.error("Family result failed:", error);
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
}
