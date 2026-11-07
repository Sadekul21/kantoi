import type { Locale, Text } from "@/i18n/config";

// KANTOI Tech City — data shapes for districts, missions and puzzles.
// All puzzles are data: a mission is just a list of tasks the engine knows how to play.

export type Tier = 0 | 1 | 2; // 0 Explorer (school) · 1 Builder (college) · 2 Pro (university & work)
export type DistrictId = "cyber" | "data";
export type Words = string | Text; // plain text (code, URLs, passwords) or translated text

export const words = (value: Words, locale: Locale) => (typeof value === "string" ? value : value[locale]);

// Click every suspicious part. `flag` marks a target and explains why.
export type Segment = { text: string; flag?: Text };
export type SpotTask = {
  kind: "spot";
  prompt: Text;
  view: "email" | "sms" | "url" | "log" | "code" | "table" | "page";
  header?: string; // e.g. the email subject or the file name
  lines: Segment[][];
};

// Put each card in the right bucket.
export type SortTask = {
  kind: "sort";
  prompt: Text;
  buckets: { id: string; label: Text }[];
  items: { text: Words; bucket: string; why?: Text }[];
};

// Tap the steps in the right order.
export type OrderTask = { kind: "order"; prompt: Text; steps: Text[]; why?: Text };

// Complete the code / query / rule by choosing each blank.
export type Blank = { options: string[]; answer: string };
export type FillTask = { kind: "fill"; prompt: Text; lines: (string | Blank)[][]; why?: Text };

// One decision with an explanation.
export type ChoiceTask = { kind: "choice"; prompt: Text; code?: string; options: Words[]; answer: number; why: Text };

// Type a number or short answer.
export type InputTask = { kind: "input"; prompt: Text; code?: string; answer: string; tolerance?: number; unit?: string; why: Text };

export type Task = SpotTask | SortTask | OrderTask | FillTask | ChoiceTask | InputTask;
export type BossTask = ChoiceTask | InputTask;

export type Mission = {
  id: string;
  district: DistrictId;
  tier: Tier;
  emoji: string;
  ticket: string; // e.g. "CF-101" — makes it feel like a real work ticket
  title: Text;
  brief: Text; // the "real job" situation
  learn: { points: Text[]; example?: { label: Text; body: string } };
  tasks: Task[];
  boss: BossTask[];
};
