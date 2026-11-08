import type { Text } from "@/i18n/config";
import type { DistrictId, Tier } from "../types";

// Code Quest — data shapes for levels and the simulated world.
// Map tiles: . grass · # rock wall · T tree · ~ water · E exit flag · D locked door · C terminal · G firewall gate · S hero start

export type EnemyDef = { name: string; x: number; y: number; hp: number; kind?: "glitch" | "bot"; type?: "phish" | "friend" };
export type ItemDef = { x: number; y: number; kind: "gem" | "key" | "crystal"; value?: number };

export type Goal =
  | { type: "exit" }
  | { type: "gems" }
  | { type: "defeat" }
  | { type: "bots" }
  | { type: "say"; value: string }
  | { type: "lines"; max: number }
  | { type: "use"; construct: "loop" | "if" | "function" | "variable" };

export type QuestLevel = {
  id: string;
  order: number; // position in the story map
  zone: DistrictId;
  stage: Tier;
  emoji: string;
  title: Text;
  concept: Text; // what this level teaches
  dialog: Text[]; // the guide's lines before you start
  example: { code: string; note: Text }; // a worked example shown before the player codes
  map: string[];
  enemies: EnemyDef[];
  items: ItemDef[];
  heroHp: number;
  goals: Goal[];
  methods: string[]; // hero methods shown in the palette
  starter: string;
  solution: string; // reference solution (used by tests, never shown)
  hints: Text[];
  xp: number;
  points: number;
};
