import type { Text } from "@/i18n/config";

// "The Phishing Attack": a simulated inbox with fictional brands, graded deterministically.

export type Sign = "lookalike" | "urgency" | "mismatch" | "attachment" | "credentials";
export const SIGNS: Sign[] = ["lookalike", "urgency", "mismatch", "attachment", "credentials"];

export type EmailLink = { text: string; href: string }; // text = what you see, href = where it really goes
export type Email = {
  id: string;
  fromName: string;
  fromAddress: string;
  subject: string;
  time: string;
  body: Text[]; // paragraphs
  links: EmailLink[];
  attachment?: string;
  phishing: boolean;
  signs: Sign[]; // the real warning signs (empty for safe emails)
  explain: Text; // why it is safe or phishing
};

export type EmailAnswer = { verdict: "safe" | "phishing" | null; reasons: Sign[] };
export type EmailResult = { id: string; correct: boolean; missed: Sign[]; wrongReasons: Sign[] };

// Safe email: correct when marked safe. Phishing email: marked phishing with at least one real sign.
export function gradeEmail(email: Email, answer: EmailAnswer): EmailResult {
  const right = answer.reasons.filter((r) => email.signs.includes(r));
  const correct = email.phishing ? answer.verdict === "phishing" && right.length > 0 : answer.verdict === "safe";
  return {
    id: email.id,
    correct,
    missed: email.signs.filter((s) => !answer.reasons.includes(s)),
    wrongReasons: answer.reasons.filter((r) => !email.signs.includes(r)),
  };
}

export const gradeInbox = (emails: Email[], answers: Record<string, EmailAnswer>) => emails.map((e) => gradeEmail(e, answers[e.id] ?? { verdict: null, reasons: [] }));

// ───────── password strength (runs only in the browser; nothing is sent anywhere) ─────────
const COMMON = ["password", "passw0rd", "qwerty", "123456", "12345678", "111111", "abc123", "admin", "welcome", "letmein", "iloveyou", "sayang", "malaysia", "monkey", "dragon", "football", "kantoi", "student", "login"];

export type PasswordReport = {
  length: number;
  lower: boolean;
  upper: boolean;
  digit: boolean;
  symbol: boolean;
  common: string | null; // the common word found inside, if any
  pool: number;
  entropy: number; // bits ≈ length × log2(pool), reduced when a common word is inside
  level: 0 | 1 | 2 | 3; // weak · fair · strong · very strong
};

export function analysePassword(pw: string): PasswordReport {
  const lower = /[a-z]/.test(pw);
  const upper = /[A-Z]/.test(pw);
  const digit = /\d/.test(pw);
  const symbol = /[^A-Za-z0-9]/.test(pw);
  const pool = (lower ? 26 : 0) + (upper ? 26 : 0) + (digit ? 10 : 0) + (symbol ? 33 : 0);
  const low = pw.toLowerCase().replace(/[@4]/g, "a").replace(/0/g, "o").replace(/[1!]/g, "i").replace(/3/g, "e").replace(/\$/g, "s");
  const common = COMMON.find((w) => low.includes(w.replace(/0/g, "o"))) ?? null;
  // A known word counts like a single symbol from a small dictionary, not like random letters.
  // Repeated characters ("aaaaaaaa") add almost nothing, so cap length by variety.
  const unique = new Set(pw).size;
  const effectiveLength = Math.min(common ? pw.length - common.length + 1 : pw.length, unique * 2);
  const entropy = pool ? Math.round(effectiveLength * Math.log2(pool)) : 0;
  const level = entropy >= 80 ? 3 : entropy >= 60 ? 2 : entropy >= 40 ? 1 : 0;
  return { length: pw.length, lower, upper, digit, symbol, common, pool, entropy, level };
}

export const passwordPasses = (r: PasswordReport, minEntropy: number) => r.length >= 12 && !r.common && r.entropy >= minEntropy;
