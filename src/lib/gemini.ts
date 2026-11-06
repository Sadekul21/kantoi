import { GoogleGenAI } from "@google/genai";

// Google Gemini is used for Semak Dulu and the AI scammer.
// The key stays on the server (it is read here, never sent to the browser).

export const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-flash-latest";

let client: GoogleGenAI | null = null;

export function getGemini() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  if (!client) client = new GoogleGenAI({ apiKey });
  return client;
}

export const languageNames = {
  en: "English",
  ms: "Bahasa Melayu (Malaysian Malay)",
  zh: "Simplified Chinese",
} as const;
