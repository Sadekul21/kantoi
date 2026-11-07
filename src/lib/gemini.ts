import { GoogleGenAI, ThinkingLevel, type ContentListUnion } from "@google/genai";

// Google Gemini is used for Semak Dulu and the AI scammer.
// The key stays on the server (it is read here, never sent to the browser).

export const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-flash-latest";

// If the main model is busy, we try this one instead.
export const GEMINI_FALLBACK_MODEL = process.env.GEMINI_FALLBACK_MODEL || "gemini-2.5-flash";

let client: GoogleGenAI | null = null;

export function getGemini() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  // v1beta has the newest models and JSON-schema answers we rely on.
  if (!client) client = new GoogleGenAI({ apiKey, apiVersion: "v1beta" });
  return client;
}

export const languageNames = {
  en: "English",
  ms: "Bahasa Melayu (Malaysian Malay)",
  zh: "Simplified Chinese",
} as const;

// Gemini 3 models "think" before answering, which can be slow. Ask for little thinking.
function thinkingFor(model: string) {
  if (model.includes("gemini-3")) return { thinkingLevel: ThinkingLevel.LOW };
  if (model.includes("2.5")) return { thinkingBudget: 0 };
  return undefined;
}

type AskOptions = {
  contents: ContentListUnion;
  systemInstruction: string;
  jsonSchema: object;
  temperature: number;
};

// If the main model hasn't answered after this long, we also ask the backup model
// and use whichever answers first. This keeps answers coming in a few seconds even
// when Google's servers are busy.
const BACKUP_AFTER_MS = 5000;

// Ask Gemini for a JSON answer, racing the main model against the backup model.
export async function askGemini(ai: GoogleGenAI, options: AskOptions) {
  function ask(model: string) {
    return ai.models.generateContent({
      model,
      contents: options.contents,
      config: {
        systemInstruction: options.systemInstruction,
        responseMimeType: "application/json",
        responseJsonSchema: options.jsonSchema,
        temperature: options.temperature,
        thinkingConfig: thinkingFor(model),
        abortSignal: AbortSignal.timeout(25_000),
      },
    });
  }

  // Only one model configured? Just ask it.
  if (GEMINI_FALLBACK_MODEL === GEMINI_MODEL) return ask(GEMINI_MODEL);

  // The backup starts after 5 seconds, or straight away if the main model fails.
  let startBackup = () => {};
  const backupGate = new Promise<void>((resolve) => (startBackup = resolve));
  const timer = setTimeout(() => startBackup(), BACKUP_AFTER_MS);

  const main = ask(GEMINI_MODEL).catch((error) => {
    console.warn(`Gemini model "${GEMINI_MODEL}" failed, using backup…`);
    startBackup();
    throw error;
  });
  const backup = backupGate.then(() => ask(GEMINI_FALLBACK_MODEL));

  try {
    return await Promise.any([main, backup]);
  } catch (error) {
    // Both failed: pass on the first real error so the logs show why.
    throw error instanceof AggregateError ? error.errors[0] : error;
  } finally {
    clearTimeout(timer);
  }
}
