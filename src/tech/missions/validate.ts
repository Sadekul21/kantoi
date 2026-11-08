import { countLabLines, LabError, parseLab, runLab, uses, type LabRun } from "../engine/logicLab";
import type { GridGame } from "./types";

// Validators: run the player's code for one room and decide the verdict.
export type RoomVerdict =
  | { kind: "error"; error: LabError; run?: LabRun }
  | { kind: "stopped"; run: LabRun }
  | { kind: "tooLong"; run: LabRun; lines: number; max: number }
  | { kind: "mustUse"; run: LabRun; missing: string }
  | { kind: "success"; run: LabRun; lines: number };

export function checkLogicRoom(step: GridGame, source: string): RoomVerdict {
  let program;
  try {
    program = parseLab(source);
  } catch (e) {
    if (e instanceof LabError) return { kind: "error", error: e };
    throw e;
  }
  const run = runLab(step.grid, program);
  if (run.result === "error") return { kind: "error", error: run.error!, run };
  if (run.result === "stopped") return { kind: "stopped", run };
  const lines = countLabLines(source);
  if (step.maxLines && lines > step.maxLines) return { kind: "tooLong", run, lines, max: step.maxLines };
  const missing = step.mustUse?.find((k) => !uses(program, k));
  if (missing) return { kind: "mustUse", run, missing };
  return { kind: "success", run, lines };
}

export { gradeInbox, analysePassword, passwordPasses } from "../engine/phishing";
export { findIssue, cleanedTable, runSql, evidenceFor } from "../engine/dataClean";
export { evaluate as evaluateKnn } from "../engine/knn";
export { ping, canConnect } from "../engine/network";
