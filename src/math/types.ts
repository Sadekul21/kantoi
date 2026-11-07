import type { Text } from "@/i18n/config";
import type { Level, Question, Rng } from "./core";

export type CategoryId =
  | "number"
  | "arithmetic"
  | "fractions"
  | "percentage"
  | "ratio"
  | "factors"
  | "algebra"
  | "powers"
  | "geometry"
  | "mensuration"
  | "coordinate"
  | "trigonometry"
  | "statistics"
  | "probability"
  | "discrete"
  | "university";

// One topic = one lesson (Learn) + a question generator (Practice / Test).
export type Topic = {
  id: string;
  category: CategoryId;
  title: Text;
  levels: Level[]; // which difficulty levels this topic has
  explain: Text; // short, simple explanation
  formulas: string[]; // key formulas (same in every language)
  examples: { q: string; steps: string[] }[]; // worked examples
  generate: (level: Level, r: Rng) => Question;
};
