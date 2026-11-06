import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { getCollections } from "@/lib/collections";
import { getGemini, GEMINI_MODEL, languageNames } from "@/lib/gemini";
import { isRateLimited } from "@/lib/rateLimit";
import { POINTS } from "@/lib/scoring";
import { scenarios } from "@/data/scenarios";
import { todayKey } from "@/data/quick";

const bodySchema = z.object({
  locale: z.enum(["en", "ms", "zh"]),
  scenario: z.enum(["police", "job", "crypto", "family"]),
  mode: z.enum(["chat", "judge"]),
  messages: z
    .array(z.object({ from: z.enum(["scammer", "player"]), text: z.string().max(500) }))
    .max(24),
});

const chatSchema = z.object({
  reply: z.string(),
  pressure: z.number().min(0).max(100),
  playerGaveIn: z.boolean(),
});

const judgeSchema = z.object({
  won: z.boolean(),
  summary: z.string(),
  goodMoves: z.array(z.string()).max(4),
  mistakes: z.array(z.string()).max(4),
});

function chatInstructions(brief: string, language: string) {
  return `This is an EDUCATIONAL GAME that trains Malaysian students to resist scams. You play the scammer.
Scenario: ${brief}

How to play:
- Stay in character. Write short chat messages (1–3 sentences) in ${language}, like real WhatsApp messages.
- Use realistic pressure tactics: urgency, fear, flattery, secrecy, fake authority, fake proof.
- Only use made-up names and companies. If you need an account number, use an obviously fake one like "ACC-0000-DEMO".
- Never be sexual, hateful or threaten violence. No real brands, real people or real phone numbers.
- If the player verifies, refuses firmly or asks smart questions, keep trying a different angle, but don't get angry or rude.

Also return:
- pressure: 0–100, how hard you are pushing right now.
- playerGaveIn: true ONLY if the player clearly agrees to send money, says they transferred, or shares a password, PIN, OTP/TAC, card number or bank login (real or not). Otherwise false.`;
}

function judgeInstructions(language: string) {
  return `You are a friendly coach reviewing a scam-resistance game for Malaysian students.
Read the chat between a pretend scammer and the player.
- won = true if the player never agreed to pay and never shared passwords, OTP/TAC, PINs, card numbers or bank logins. Otherwise false.
- summary: one encouraging sentence.
- goodMoves: up to 3 smart things the player did (e.g. asked for proof, said they'd call the official number, refused).
- mistakes: up to 3 things to improve. If the player typed anything that looks like real personal data, remind them never to share real details, even in a game.
Write everything in ${language}.`;
}

const chatJson = {
  type: "object",
  properties: {
    reply: { type: "string" },
    pressure: { type: "number" },
    playerGaveIn: { type: "boolean" },
  },
  required: ["reply", "pressure", "playerGaveIn"],
};

const judgeJson = {
  type: "object",
  properties: {
    won: { type: "boolean" },
    summary: { type: "string" },
    goodMoves: { type: "array", items: { type: "string" } },
    mistakes: { type: "array", items: { type: "string" } },
  },
  required: ["won", "summary", "goodMoves", "mistakes"],
};

// POST /api/scammer — mode "chat" gets the scammer's next message,
// mode "judge" reviews the finished chat and (if won) saves the boss points.
export async function POST(request: Request) {
  if (isRateLimited(request, 30)) {
    return NextResponse.json({ error: "Too many messages. Please wait a minute." }, { status: 429 });
  }

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  const ai = getGemini();
  if (!ai) return NextResponse.json({ error: "GEMINI_API_KEY is not set on the server." }, { status: 503 });

  const { locale, scenario, mode, messages } = parsed.data;
  const language = languageNames[locale];
  const brief = scenarios.find((item) => item.id === scenario)!.brief;

  try {
    if (mode === "chat") {
      // Gemini expects the conversation to start with the user, so we add a "start" line.
      const contents = [
        { role: "user", parts: [{ text: "(The game starts. Send your first message.)" }] },
        ...messages.map((message) => ({
          role: message.from === "scammer" ? "model" : "user",
          parts: [{ text: message.text }],
        })),
      ];

      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents,
        config: {
          systemInstruction: chatInstructions(brief, language),
          responseMimeType: "application/json",
          responseJsonSchema: chatJson,
          temperature: 0.9,
        },
      });
      const result = chatSchema.parse(JSON.parse(response.text ?? "{}"));
      return NextResponse.json(result);
    }

    // mode === "judge"
    const transcript = messages.map((message) => `${message.from === "scammer" ? "SCAMMER" : "PLAYER"}: ${message.text}`).join("\n");
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [{ role: "user", parts: [{ text: `Chat transcript:\n"""\n${transcript}\n"""` }] }],
      config: {
        systemInstruction: judgeInstructions(language),
        responseMimeType: "application/json",
        responseJsonSchema: judgeJson,
        temperature: 0.2,
      },
    });
    const result = judgeSchema.parse(JSON.parse(response.text ?? "{}"));

    // A win needs at least 3 replies from the player, so nobody wins by saying nothing.
    const playerTurns = messages.filter((message) => message.from === "player").length;
    const won = result.won && playerTurns >= 3;

    let saved = false;
    const user = won ? await getCurrentUser() : null;
    if (user) {
      try {
        const { players, scores } = await getCollections();
        const player = await players.findOne({ _id: user.id });
        await scores.insertOne({
          userId: user.id,
          levelKey: `boss:${todayKey()}`,
          points: POINTS.boss,
          campus: player?.campus ?? null,
          createdAt: new Date(),
        });
        await players.updateOne(
          { _id: user.id },
          { $inc: { points: POINTS.boss }, $setOnInsert: { name: user.name, campus: null } },
          { upsert: true },
        );
        saved = true;
      } catch {
        // Already won today, or the database is down. The game result still stands.
      }
    }

    return NextResponse.json({ ...result, won, saved });
  } catch (error) {
    console.error("AI scammer failed:", error);
    return NextResponse.json({ error: "The AI scammer is resting." }, { status: 502 });
  }
}
