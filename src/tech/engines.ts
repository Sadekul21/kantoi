import type { Gate, QueryTable } from "./types";

// Small, safe engines behind the hands-on puzzles. No eval(): every
// program and query is parsed by hand, so nothing a player types can run as real code.

// ───────────────────────── Agent-bot language ─────────────────────────
// move() · move(3) · turnLeft() · turnRight() · collect()
// repeat(4) { … } · while (!atGoal()) { … } · if (chipHere()) { … } else { … }
// Conditions: atGoal() chipHere() pathAhead() wallAhead(), each can start with "!".

type Cond = { name: "atGoal" | "chipHere" | "pathAhead" | "wallAhead"; not: boolean };
type Stmt =
  | { type: "move"; n: number; line: number }
  | { type: "turnLeft" | "turnRight" | "collect"; line: number }
  | { type: "repeat"; n: number; body: Stmt[]; line: number }
  | { type: "while"; cond: Cond; body: Stmt[]; line: number }
  | { type: "if"; cond: Cond; body: Stmt[]; orElse: Stmt[]; line: number };

export type SyntaxProblem = { line: number; code: "unknown" | "brace" | "number" | "cond" | "unclosed" | "extraBrace" | "else" };

const condPattern = /^(!)?\s*(atGoal|chipHere|pathAhead|wallAhead)\(\)$/;

function parseCond(raw: string): Cond | null {
  const m = raw.trim().match(condPattern);
  return m ? { name: m[2] as Cond["name"], not: Boolean(m[1]) } : null;
}

export function cleanLines(source: string) {
  return source.split("\n").map((raw) => raw.replace(/(\/\/|#).*$/, "").trim().replace(/;$/, ""));
}

// Lines that count towards a "max lines" limit: real commands and block openers.
export const countLines = (source: string) => cleanLines(source).filter((l) => l && l !== "}").length;

export function parseProgram(source: string): { program: Stmt[] } | { error: SyntaxProblem } {
  const lines = cleanLines(source);
  const root: Stmt[] = [];
  const stack: { list: Stmt[]; owner: Stmt | null; line: number }[] = [{ list: root, owner: null, line: 0 }];
  for (let i = 0; i < lines.length; i++) {
    const text = lines[i];
    const line = i + 1;
    if (!text) continue;
    const top = stack[stack.length - 1];
    if (text === "}") {
      if (stack.length === 1) return { error: { line, code: "extraBrace" } };
      stack.pop();
      continue;
    }
    if (/^}\s*else\s*{$/.test(text)) {
      const owner = top.owner;
      if (!owner || owner.type !== "if") return { error: { line, code: "else" } };
      stack.pop();
      stack.push({ list: owner.orElse, owner: null, line });
      continue;
    }
    let m: RegExpMatchArray | null;
    if ((m = text.match(/^move\(\s*(\d*)\s*\)$/))) {
      const n = m[1] ? Number(m[1]) : 1;
      if (n < 1 || n > 20) return { error: { line, code: "number" } };
      top.list.push({ type: "move", n, line });
    } else if (/^(turnLeft|turnRight|collect)\(\)$/.test(text)) {
      top.list.push({ type: text.replace("()", "") as "turnLeft" | "turnRight" | "collect", line });
    } else if ((m = text.match(/^repeat\s*\(\s*(\d+)\s*\)\s*{$/))) {
      const n = Number(m[1]);
      if (n < 1 || n > 50) return { error: { line, code: "number" } };
      const stmt: Stmt = { type: "repeat", n, body: [], line };
      top.list.push(stmt);
      stack.push({ list: stmt.body, owner: stmt, line });
    } else if ((m = text.match(/^(while|if)\s*\((.*)\)\s*{$/))) {
      const cond = parseCond(m[2]);
      if (!cond) return { error: { line, code: "cond" } };
      const stmt: Stmt = m[1] === "while" ? { type: "while", cond, body: [], line } : { type: "if", cond, body: [], orElse: [], line };
      top.list.push(stmt);
      stack.push({ list: stmt.body, owner: stmt, line });
    } else if (/^(repeat|while|if)\b/.test(text) && !text.endsWith("{")) {
      return { error: { line, code: "brace" } };
    } else {
      return { error: { line, code: "unknown" } };
    }
  }
  if (stack.length > 1) return { error: { line: stack[stack.length - 1].line, code: "unclosed" } };
  return { program: root };
}

export type BotState = { x: number; y: number; dir: number; chips: string[] }; // dir 0 → right, 1 down, 2 left, 3 up
export type Frame = BotState & { line: number; action: "start" | "move" | "turn" | "collect" | "crash" };
export type RunEnd = "success" | "crash" | "noChip" | "notGoal" | "chipsLeft" | "tooManySteps";
export type RunResult = { frames: Frame[]; end: RunEnd; line?: number };

const DX = [1, 0, -1, 0];
const DY = [0, 1, 0, -1];

export function readGrid(grid: string[]) {
  let start = { x: 0, y: 0 };
  let goal = { x: 0, y: 0 };
  const chips: string[] = [];
  grid.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (ch === "S") start = { x, y };
      if (ch === "G") goal = { x, y };
      if (ch === "*") chips.push(`${x},${y}`);
    }),
  );
  return { start, goal, chips, width: Math.max(...grid.map((r) => r.length)), height: grid.length };
}

export function runProgram(grid: string[], program: Stmt[]): RunResult {
  const { start, goal, chips } = readGrid(grid);
  const state: BotState = { x: start.x, y: start.y, dir: 0, chips: [...chips] };
  const frames: Frame[] = [{ ...state, chips: [...state.chips], line: 0, action: "start" }];
  const MAX = 400;
  let steps = 0;
  const open = (x: number, y: number) => y >= 0 && y < grid.length && x >= 0 && x < (grid[y]?.length ?? 0) && grid[y][x] !== "#";
  const check = (c: Cond) => {
    const ahead = open(state.x + DX[state.dir], state.y + DY[state.dir]);
    const value = c.name === "atGoal" ? state.x === goal.x && state.y === goal.y : c.name === "chipHere" ? state.chips.includes(`${state.x},${state.y}`) : c.name === "pathAhead" ? ahead : !ahead;
    return c.not ? !value : value;
  };
  class Stop {
    constructor(public end: RunEnd, public line?: number) {}
  }
  const push = (line: number, action: Frame["action"]) => {
    frames.push({ ...state, chips: [...state.chips], line, action });
    if (++steps > MAX) throw new Stop("tooManySteps", line);
  };
  const exec = (list: Stmt[]) => {
    for (const s of list) {
      if (s.type === "move") {
        for (let k = 0; k < s.n; k++) {
          const nx = state.x + DX[state.dir];
          const ny = state.y + DY[state.dir];
          if (!open(nx, ny)) {
            push(s.line, "crash");
            throw new Stop("crash", s.line);
          }
          state.x = nx;
          state.y = ny;
          push(s.line, "move");
        }
      } else if (s.type === "turnLeft" || s.type === "turnRight") {
        state.dir = (state.dir + (s.type === "turnLeft" ? 3 : 1)) % 4;
        push(s.line, "turn");
      } else if (s.type === "collect") {
        const key = `${state.x},${state.y}`;
        if (!state.chips.includes(key)) throw new Stop("noChip", s.line);
        state.chips = state.chips.filter((c) => c !== key);
        push(s.line, "collect");
      } else if (s.type === "repeat") {
        for (let k = 0; k < s.n; k++) exec(s.body);
      } else if (s.type === "while") {
        let guard = 0;
        while (check(s.cond)) {
          if (++guard > 200) throw new Stop("tooManySteps", s.line);
          exec(s.body);
        }
      } else if (s.type === "if") {
        if (check(s.cond)) exec(s.body);
        else exec(s.orElse);
      }
    }
  };
  try {
    exec(program);
  } catch (e) {
    if (e instanceof Stop) return { frames, end: e.end, line: e.line };
    throw e;
  }
  if (state.x !== goal.x || state.y !== goal.y) return { frames, end: "notGoal" };
  if (state.chips.length) return { frames, end: "chipsLeft" };
  return { frames, end: "success" };
}

// ───────────────────────── Logic gates ─────────────────────────
export function evalGate(gate: Gate, values: Record<string, number>): number {
  const ins = gate.in.map((x) => (typeof x === "string" ? (values[x] ?? 0) : evalGate(x, values)));
  switch (gate.op) {
    case "AND":
      return ins.every(Boolean) ? 1 : 0;
    case "OR":
      return ins.some(Boolean) ? 1 : 0;
    case "NOT":
      return ins[0] ? 0 : 1;
    case "XOR":
      return ins.filter(Boolean).length % 2;
    case "NAND":
      return ins.every(Boolean) ? 0 : 1;
  }
}

// ───────────────────────── Caesar cipher ─────────────────────────
export function caesar(text: string, shift: number) {
  return text.replace(/[a-z]/gi, (ch) => {
    const base = ch <= "Z" ? 65 : 97;
    return String.fromCharCode(((((ch.charCodeAt(0) - base + shift) % 26) + 26) % 26) + base);
  });
}

// ───────────────────────── Sorting ─────────────────────────
export function inversions(values: number[]) {
  let count = 0;
  for (let i = 0; i < values.length; i++) for (let j = i + 1; j < values.length; j++) if (values[i] > values[j]) count++;
  return count;
}

// ───────────────────────── Mini SQL ─────────────────────────
// Runs one SELECT built from dropdown parts on a small in-memory table.
type Cell = string | number;
export type QueryParts = { select: string; where: string; groupBy?: string; orderBy: string; limit: string };
export type QueryOutput = { columns: string[]; rows: Cell[][] } | { error: string };

const aggPattern = /^(COUNT|SUM|AVG|MIN|MAX)\((\*|\w+)\)$/i;

function condition(where: string, columns: string[]) {
  if (!where) return () => true;
  const parts = where.split(/\s+AND\s+/i).map((part) => {
    const m = part.trim().match(/^(\w+)\s*(>=|<=|!=|=|>|<)\s*('([^']*)'|-?[\d.]+)$/);
    if (!m) throw new Error(`Bad WHERE: ${part}`);
    const index = columns.indexOf(m[1]);
    if (index < 0) throw new Error(`Unknown column ${m[1]}`);
    const value: Cell = m[4] !== undefined ? m[4] : Number(m[3]);
    return (row: Cell[]) => {
      const cell = row[index];
      switch (m[2]) {
        case "=":
          return cell === value;
        case "!=":
          return cell !== value;
        case ">":
          return cell > value;
        case "<":
          return cell < value;
        case ">=":
          return cell >= value;
        default:
          return cell <= value;
      }
    };
  });
  return (row: Cell[]) => parts.every((p) => p(row));
}

export function runQuery(table: QueryTable, q: QueryParts): QueryOutput {
  try {
    const cols = table.columns;
    let rows = table.rows.filter(condition(q.where, cols));
    const items = q.select === "*" ? cols : q.select.split(",").map((s) => s.trim());
    const hasAgg = items.some((i) => aggPattern.test(i));
    let out: Cell[][];
    if (hasAgg || q.groupBy) {
      const key = q.groupBy ? cols.indexOf(q.groupBy) : -1;
      if (q.groupBy && key < 0) throw new Error("Unknown column");
      const groups = new Map<Cell, Cell[][]>();
      rows.forEach((r) => {
        const k = key >= 0 ? r[key] : "all";
        groups.set(k, [...(groups.get(k) ?? []), r]);
      });
      if (!q.groupBy && !groups.size) groups.set("all", []);
      out = [...groups.values()].map((group) =>
        items.map((item) => {
          const m = item.match(aggPattern);
          if (!m) {
            const i = cols.indexOf(item);
            if (i < 0) throw new Error(`Unknown column ${item}`);
            return group[0]?.[i] ?? "";
          }
          const fn = m[1].toUpperCase();
          if (fn === "COUNT") return group.length;
          const i = cols.indexOf(m[2]);
          const nums = group.map((r) => Number(r[i]));
          if (!nums.length) return 0;
          if (fn === "SUM") return nums.reduce((a, b) => a + b, 0);
          if (fn === "AVG") return Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 100) / 100;
          return fn === "MIN" ? Math.min(...nums) : Math.max(...nums);
        }),
      );
    } else {
      out = rows.map((r) =>
        items.map((item) => {
          const i = cols.indexOf(item);
          if (i < 0) throw new Error(`Unknown column ${item}`);
          return r[i];
        }),
      );
    }
    if (q.orderBy) {
      const [name, dirRaw] = q.orderBy.split(/\s+/);
      const desc = (dirRaw ?? "").toUpperCase() === "DESC";
      let index = items.indexOf(name);
      if (index < 0 && !hasAgg && !q.groupBy) {
        // order by a column that is not selected
        const ci = cols.indexOf(name);
        if (ci < 0) throw new Error("Unknown column");
        const paired = rows.map((r, n) => ({ r: out[n], v: r[ci] }));
        paired.sort((a, b) => (a.v < b.v ? -1 : a.v > b.v ? 1 : 0) * (desc ? -1 : 1));
        out = paired.map((p) => p.r);
        index = -2;
      }
      if (index >= 0) out = [...out].sort((a, b) => (a[index] < b[index] ? -1 : a[index] > b[index] ? 1 : 0) * (desc ? -1 : 1));
      else if (index === -1) throw new Error("ORDER BY must use a selected column");
    }
    if (q.limit) out = out.slice(0, Number(q.limit));
    rows = [];
    return { columns: items, rows: out };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Query error" };
  }
}

export function querySql(table: string, q: QueryParts) {
  return [`SELECT ${q.select}`, `FROM ${table}`, q.where && `WHERE ${q.where}`, q.groupBy && `GROUP BY ${q.groupBy}`, q.orderBy && `ORDER BY ${q.orderBy}`, q.limit && `LIMIT ${q.limit}`].filter(Boolean).join("\n");
}

export const sameResult = (a: QueryOutput, b: QueryOutput) => !("error" in a) && !("error" in b) && JSON.stringify(a.rows) === JSON.stringify(b.rows);
