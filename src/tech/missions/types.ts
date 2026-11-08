import type { Text } from "@/i18n/config";
import type { DistrictId, Tier } from "../types";
import type { CleanTable } from "../engine/dataClean";
import type { Email } from "../engine/phishing";
import type { Item, Label, Sample } from "../engine/knn";
import type { NetState } from "../engine/network";
import type { Packet as ShieldPacket } from "../engine/shield";
import type { LogLine, Packet } from "../engine/firewall";

// Config for game missions (play → quiz → result). A validator key tells the
// mission page which game engine checks the player's work.

// Each step (room) runs one kind of game.
export type GridGame = { type: "grid"; grid: string[]; maxLines?: number; mustUse?: ("if" | "repeat" | "let")[]; starter: string };
export type InboxGame = { type: "inbox"; emails: Email[]; pass: number };
export type PasswordGame = { type: "password"; minEntropy: number };
export type CleanGame = { type: "clean"; table: CleanTable };
export type SqlGame = { type: "sql"; table: CleanTable; question: Text; groupColumn: string; metric: string; answer: string; starter: string };
// Optional theme so the same k-NN lab can teach with fruit, messages or anything with 3 features (0–10).
export type KnnTheme = { a: { icon: string; name: Text }; b: { icon: string; name: Text }; feats: [Text, Text, Text]; help: Text };
export type KnnGame = { type: "knn"; train: (Item & { truth: Label; text?: Text })[]; test: (Sample & { text?: Text })[]; noisy: string[]; pass: number; theme?: KnnTheme };
export type NetworkGame = { type: "network"; state: NetState; target: string; hostName?: string };
export type ChartGame = { type: "chart"; table: CleanTable; question: Text; best: "bar" | "line" | "pie"; claims: { text: Text; correct: boolean; why: Text }[] };
export type LogsGame = { type: "logs"; logs: LogLine[]; attacker: string; busy: string };
export type FirewallGame = { type: "firewall"; logs: LogLine[]; packets: Packet[]; ports: number[] };
// Cyber Fort tower defence: a defence script runs on every packet of the wave. Toolbox chips insert code.
export type ToolChip = { code: string; tip: Text; isNew?: boolean };
export type ShieldGame = { type: "shield"; wave: ShieldPacket[]; starter: string; tools: ToolChip[]; par: number; maxWrongBlocks?: number; serverHp: number };
export type GameConfig = GridGame | InboxGame | PasswordGame | CleanGame | SqlGame | KnnGame | NetworkGame | LogsGame | FirewallGame | ChartGame | ShieldGame;

export type LabStep = {
  title: Text;
  goal: Text;
  hints: Text[]; // progressive: each one gives away a little more
  bonus?: boolean; // optional step: can be skipped, gives bonusXp when cleared
  game: GameConfig;
};

export type QuizQuestion = { prompt: Text; code?: string; options: Text[]; answer: number; why: Text };

export type LabMission = {
  id: string;
  zone: DistrictId;
  stage: Tier;
  level: number;
  emoji: string;
  title: Text;
  story: Text;
  objectives: Text[];
  learn: { points: Text[]; example: { label: Text; body: string; note: Text } }; // taught before the challenge
  minutes: number; // estimated time
  prerequisites: string[]; // mission ids that should be done first (shown as advice)
  steps: LabStep[];
  difficulty: 1 | 2 | 3;
  xp: number;
  bonusXp?: number; // extra XP for clearing the bonus step
  points: number; // league points on first clear
  quiz: QuizQuestion[];
  validator: "logic-lab" | "phishing" | "data-clean" | "knn" | "network" | "soc" | "shield";
};

export const HINT_COST = 10; // XP lost per hint used
export const QUIZ_COST = 10; // XP lost per wrong quiz answer
