import type { Goal, QuestLevel } from "./types";

// Code Quest engine: a small JavaScript-like interpreter (no eval) that drives a hero
// through a grid world and records every step as an animation frame. Fully deterministic,
// so the server can re-run a player's code to verify a win.

// ───────────────────────── errors ─────────────────────────
export type QuestErrorCode =
  | "syntax"
  | "unknownVar"
  | "notFunction"
  | "unknownMethod"
  | "badArg"
  | "noTarget"
  | "tooFar"
  | "wall"
  | "water"
  | "blocked"
  | "door"
  | "noDoor"
  | "needKey"
  | "noPath"
  | "defeated"
  | "breach"
  | "tooLong"
  | "tooManyActions"
  | "notBot"
  | "handled"
  | "constAssign"
  | "readOnly";

export class QuestError extends Error {
  constructor(
    public code: QuestErrorCode,
    public line: number,
    public detail = "",
  ) {
    super(`${code} @${line} ${detail}`);
  }
}

// ───────────────────────── tokens ─────────────────────────
type Tok = { k: "num" | "str" | "id" | "op" | "eof"; v: string; line: number };
const OPS = ["===", "!==", "==", "!=", "<=", ">=", "&&", "||", "++", "--", "+=", "-=", "*=", "=", "<", ">", "+", "-", "*", "/", "%", "!", "(", ")", "{", "}", ";", ",", "."];

function tokenize(src: string): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  let line = 1;
  while (i < src.length) {
    const c = src[i];
    if (c === "\n") {
      line++;
      i++;
    } else if (/\s/.test(c)) i++;
    else if (src.startsWith("//", i) || c === "#") while (i < src.length && src[i] !== "\n") i++;
    else if (src.startsWith("/*", i)) {
      const end = src.indexOf("*/", i + 2);
      const chunk = src.slice(i, end < 0 ? src.length : end + 2);
      line += chunk.split("\n").length - 1;
      i += chunk.length;
    } else if (/[A-Za-z_$]/.test(c)) {
      let j = i;
      while (j < src.length && /[\w$]/.test(src[j])) j++;
      out.push({ k: "id", v: src.slice(i, j), line });
      i = j;
    } else if (/\d/.test(c)) {
      let j = i;
      while (j < src.length && /[\d.]/.test(src[j])) j++;
      out.push({ k: "num", v: src.slice(i, j), line });
      i = j;
    } else if (c === '"' || c === "'" || c === "`") {
      let j = i + 1;
      let s = "";
      while (j < src.length && src[j] !== c) {
        if (src[j] === "\n") throw new QuestError("syntax", line, "a text string is missing its closing quote");
        if (src[j] === "\\" && j + 1 < src.length) {
          j++;
          s += src[j] === "n" ? "\n" : src[j];
        } else s += src[j];
        j++;
      }
      if (j >= src.length) throw new QuestError("syntax", line, "a text string is missing its closing quote");
      out.push({ k: "str", v: s, line });
      i = j + 1;
    } else {
      const op = OPS.find((o) => src.startsWith(o, i));
      if (!op) throw new QuestError("syntax", line, `unexpected "${c}"`);
      out.push({ k: "op", v: op, line });
      i += op.length;
    }
  }
  out.push({ k: "eof", v: "", line });
  return out;
}

// ───────────────────────── syntax tree ─────────────────────────
type Expr =
  | { t: "num"; v: number }
  | { t: "str"; v: string }
  | { t: "bool"; v: boolean }
  | { t: "null" }
  | { t: "id"; name: string; line: number }
  | { t: "member"; obj: Expr; prop: string; line: number }
  | { t: "call"; callee: Expr; args: Expr[]; line: number }
  | { t: "assign"; op: string; target: Expr; value: Expr; line: number }
  | { t: "bin"; op: string; a: Expr; b: Expr; line: number }
  | { t: "unary"; op: string; e: Expr; line: number }
  | { t: "update"; op: string; name: string; line: number };
type Stmt =
  | { t: "var"; kind: string; name: string; init?: Expr; line: number }
  | { t: "func"; name: string; params: string[]; body: Stmt[]; line: number }
  | { t: "if"; cond: Expr; then: Stmt[]; orElse?: Stmt[]; line: number }
  | { t: "while"; cond: Expr; body: Stmt[]; line: number }
  | { t: "for"; init?: Stmt; cond?: Expr; update?: Expr; body: Stmt[]; line: number }
  | { t: "return"; value?: Expr; line: number }
  | { t: "break" | "continue"; line: number }
  | { t: "expr"; e: Expr; line: number };

const KEYWORDS = ["let", "const", "var", "function", "if", "else", "while", "for", "return", "break", "continue", "true", "false", "null"];

export function parse(src: string): Stmt[] {
  const toks = tokenize(src);
  let p = 0;
  const peek = (o = 0) => toks[p + o];
  const next = () => toks[p++];
  const isOp = (v: string) => peek().k === "op" && peek().v === v;
  const isId = (v: string) => peek().k === "id" && peek().v === v;
  const expect = (v: string) => {
    if (!isOp(v)) throw new QuestError("syntax", peek().line, peek().k === "eof" ? `missing "${v}" at the end` : `expected "${v}" but found "${peek().v}"`);
    return next();
  };
  const semi = () => {
    while (isOp(";")) next();
  };

  const primary = (): Expr => {
    const tok = next();
    if (tok.k === "num") return { t: "num", v: Number(tok.v) };
    if (tok.k === "str") return { t: "str", v: tok.v };
    if (tok.k === "id") {
      if (tok.v === "true" || tok.v === "false") return { t: "bool", v: tok.v === "true" };
      if (tok.v === "null" || tok.v === "undefined") return { t: "null" };
      if (KEYWORDS.includes(tok.v)) throw new QuestError("syntax", tok.line, `"${tok.v}" can't be used here`);
      return { t: "id", name: tok.v, line: tok.line };
    }
    if (tok.k === "op" && tok.v === "(") {
      const e = expr();
      expect(")");
      return e;
    }
    throw new QuestError("syntax", tok.line, tok.k === "eof" ? "the code ends too early" : `unexpected "${tok.v}"`);
  };
  const postfix = (): Expr => {
    let e = primary();
    for (;;) {
      if (isOp(".")) {
        const dot = next();
        const name = next();
        if (name.k !== "id") throw new QuestError("syntax", dot.line, "expected a name after the dot");
        e = { t: "member", obj: e, prop: name.v, line: name.line };
      } else if (isOp("(")) {
        const open = next();
        const args: Expr[] = [];
        while (!isOp(")")) {
          if (peek().k === "eof") throw new QuestError("syntax", open.line, 'missing ")" to close the brackets');
          args.push(expr());
          if (!isOp(")")) {
            if (peek().k === "eof" || peek().line !== open.line) throw new QuestError("syntax", open.line, 'missing ")" to close the brackets');
            expect(",");
          }
        }
        next();
        e = { t: "call", callee: e, args, line: open.line };
      } else if ((isOp("++") || isOp("--")) && e.t === "id") {
        e = { t: "update", op: next().v, name: e.name, line: e.line };
      } else return e;
    }
  };
  const unary = (): Expr => {
    if (isOp("!") || isOp("-")) {
      const op = next();
      return { t: "unary", op: op.v, e: unary(), line: op.line };
    }
    return postfix();
  };
  const level = (ops: string[], below: () => Expr) => (): Expr => {
    let a = below();
    while (peek().k === "op" && ops.includes(peek().v)) {
      const op = next();
      a = { t: "bin", op: op.v, a, b: below(), line: op.line };
    }
    return a;
  };
  const mul = level(["*", "/", "%"], unary);
  const add = level(["+", "-"], mul);
  const rel = level(["<", ">", "<=", ">="], add);
  const eq = level(["==", "!=", "===", "!=="], rel);
  const and = level(["&&"], eq);
  const or = level(["||"], and);
  const expr = (): Expr => {
    const left = or();
    if (peek().k === "op" && ["=", "+=", "-=", "*="].includes(peek().v)) {
      const op = next();
      if (left.t !== "id") throw new QuestError("syntax", op.line, "you can only assign to a variable name");
      return { t: "assign", op: op.v, target: left, value: expr(), line: op.line };
    }
    return left;
  };

  const block = (): Stmt[] => {
    if (!isOp("{")) return [statement()]; // allow single statements without braces
    const open = next();
    const body: Stmt[] = [];
    while (!isOp("}")) {
      if (peek().k === "eof") throw new QuestError("syntax", open.line, 'this block is never closed with "}"');
      body.push(statement());
    }
    next();
    return body;
  };

  const statement = (): Stmt => {
    const tok = peek();
    if (tok.k === "op" && tok.v === "}") throw new QuestError("syntax", tok.line, 'there is an extra "}"');
    if (tok.k === "id") {
      if (["let", "const", "var"].includes(tok.v)) {
        next();
        const name = next();
        if (name.k !== "id" || KEYWORDS.includes(name.v)) throw new QuestError("syntax", name.line, `expected a variable name after ${tok.v}`);
        let init: Expr | undefined;
        if (isOp("=")) {
          next();
          init = expr();
        }
        semi();
        return { t: "var", kind: tok.v, name: name.v, init, line: tok.line };
      }
      if (tok.v === "function") {
        next();
        const name = next();
        if (name.k !== "id") throw new QuestError("syntax", name.line, "a function needs a name");
        expect("(");
        const params: string[] = [];
        while (!isOp(")")) {
          const prm = next();
          if (prm.k !== "id") throw new QuestError("syntax", prm.line, "expected a parameter name");
          params.push(prm.v);
          if (!isOp(")")) expect(",");
        }
        next();
        return { t: "func", name: name.v, params, body: block(), line: tok.line };
      }
      if (tok.v === "if") {
        next();
        expect("(");
        const cond = expr();
        expect(")");
        const then = block();
        let orElse: Stmt[] | undefined;
        if (isId("else")) {
          next();
          orElse = isId("if") ? [statement()] : block();
        }
        return { t: "if", cond, then, orElse, line: tok.line };
      }
      if (tok.v === "else") throw new QuestError("syntax", tok.line, "else must come right after an if block");
      if (tok.v === "while") {
        next();
        expect("(");
        const cond = expr();
        expect(")");
        return { t: "while", cond, body: block(), line: tok.line };
      }
      if (tok.v === "for") {
        next();
        expect("(");
        const init = isOp(";") ? undefined : statement();
        if (isOp(";")) next();
        const cond = isOp(";") ? undefined : expr();
        expect(";");
        const update = isOp(")") ? undefined : expr();
        expect(")");
        return { t: "for", init, cond, update, body: block(), line: tok.line };
      }
      if (tok.v === "return") {
        next();
        const value = isOp(";") || isOp("}") || peek().line !== tok.line ? undefined : expr();
        semi();
        return { t: "return", value, line: tok.line };
      }
      if (tok.v === "break" || tok.v === "continue") {
        next();
        semi();
        return { t: tok.v, line: tok.line };
      }
    }
    const e = expr();
    if (e.t === "member") throw new QuestError("syntax", e.line, `add () after ${e.prop} to run it`);
    if (e.t === "id") throw new QuestError(KEYWORDS.includes(e.name) ? "syntax" : "unknownVar", e.line, e.name);
    semi();
    return { t: "expr", e, line: tok.line };
  };

  const program: Stmt[] = [];
  while (peek().k !== "eof") program.push(statement());
  return program;
}

// Lines that count towards a line limit (blank lines, comments and lone braces don't count).
export const countLines = (src: string) =>
  src
    .split("\n")
    .map((l) => l.replace(/\/\/.*$/, "").replace(/#.*$/, "").trim())
    .filter((l) => l && !/^[{}();]+$/.test(l)).length;

function usesConstruct(stmts: Stmt[], c: string): boolean {
  return stmts.some((s) => {
    if ((c === "loop" && (s.t === "while" || s.t === "for")) || (c === "if" && s.t === "if") || (c === "function" && s.t === "func") || (c === "variable" && s.t === "var")) return true;
    const kids = s.t === "if" ? [...s.then, ...(s.orElse ?? [])] : s.t === "while" || s.t === "for" || s.t === "func" ? s.body : [];
    return usesConstruct(kids, c);
  });
}

// ───────────────────────── world ─────────────────────────
export type Fx = { kind: "slash" | "hit" | "pick" | "block" | "allow" | "door" | "bump" | "say" | "defeat"; x: number; y: number; text?: string };
export type Frame = {
  hero: { x: number; y: number; hp: number; facing: 1 | -1 };
  enemies: { hp: number; state: "active" | "defeated" | "blocked" | "allowed" }[];
  items: boolean[]; // still on the map?
  opened: string[];
  keys: number;
  bubble?: string;
  fx?: Fx;
  line: number;
};
export type GoalState = { goal: Goal; done: boolean };
export type QuestRun = { frames: Frame[]; outcome: "win" | "fail" | "error"; error?: QuestError; goals: GoalState[]; lines: number };

type Ref = { ref: "hero" } | { ref: "enemy"; i: number } | { ref: "item"; i: number };
type Fn = { fn: true; params: string[]; body: Stmt[]; name: string };
type Builtin = { builtin: string };
type Val = number | string | boolean | null | Ref | Fn | Builtin;

class Signal {
  constructor(
    public kind: "break" | "continue" | "return" | "win",
    public value: Val = null,
  ) {}
}

export const METHODS = ["moveUp", "moveDown", "moveLeft", "moveRight", "moveXY", "attack", "findNearestEnemy", "findNearestItem", "findNearestBot", "block", "allow", "say", "openDoor"];

function suggest(name: string) {
  const low = name.toLowerCase();
  return METHODS.find((m) => m.toLowerCase() === low) ?? METHODS.find((m) => m.toLowerCase().startsWith(low.slice(0, 4))) ?? "";
}

export function runQuest(level: QuestLevel, source: string): QuestRun {
  const goals: GoalState[] = level.goals.map((goal) => ({ goal, done: false }));
  const lines = countLines(source);
  let program: Stmt[];
  try {
    program = parse(source);
  } catch (e) {
    if (e instanceof QuestError) return { frames: [], outcome: "error", error: e, goals, lines };
    throw e;
  }

  // static goals
  for (const g of goals) {
    if (g.goal.type === "lines") g.done = lines <= g.goal.max && lines > 0;
    if (g.goal.type === "use") g.done = usesConstruct(program, g.goal.construct);
  }

  const map = level.map;
  let start = { x: 0, y: 0 };
  map.forEach((row, y) => {
    const x = row.indexOf("S");
    if (x >= 0) start = { x, y };
  });
  const hero = { x: start.x, y: start.y, hp: level.heroHp, facing: 1 as 1 | -1 };
  const enemies = level.enemies.map((e) => ({ ...e, kind: e.kind ?? "glitch", state: "active" as Frame["enemies"][number]["state"] }));
  const items = level.items.map((it) => ({ ...it, here: true }));
  const opened: string[] = [];
  let keys = 0;
  const said: string[] = [];
  const frames: Frame[] = [];
  let actions = 0;
  let ops = 0;

  const snap = (line: number, fx?: Fx, bubble?: string) =>
    frames.push({ hero: { ...hero }, enemies: enemies.map((e) => ({ hp: e.hp, state: e.state })), items: items.map((i) => i.here), opened: [...opened], keys, bubble, fx, line });
  snap(0);

  const tile = (x: number, y: number) => map[y]?.[x] ?? "#";
  const enemyAt = (x: number, y: number) => enemies.findIndex((e) => e.x === x && e.y === y && e.state === "active");
  const walkable = (x: number, y: number) => {
    const t = tile(x, y);
    if (t === "#" || t === "T" || t === "~") return false;
    if (t === "D" && !opened.includes(`${x},${y}`)) return false;
    return enemyAt(x, y) < 0;
  };
  const dynamicDone = () => {
    for (const g of goals) {
      const t = g.goal.type;
      if (t === "exit") g.done = tile(hero.x, hero.y) === "E";
      if (t === "gems") g.done = items.every((i) => i.kind !== "gem" || !i.here);
      if (t === "defeat") g.done = enemies.every((e) => e.kind !== "glitch" || e.state === "defeated");
      if (t === "bots") g.done = enemies.every((e) => e.kind !== "bot" || (e.type === "phish" ? e.state === "blocked" : e.state === "allowed"));
      if (g.goal.type === "say") g.done = said.includes(g.goal.value);
    }
    // Only the world goals decide when to stop; line limits and "use" goals are judged at the end.
    return goals.every((g) => g.done || g.goal.type === "lines" || g.goal.type === "use");
  };

  // After every action: glitches next to the hero strike back, then check for a win.
  const tick = (line: number, fx?: Fx, bubble?: string) => {
    if (++actions > 400) throw new QuestError("tooManyActions", line);
    snap(line, fx, bubble);
    for (const e of enemies) {
      if (e.kind === "glitch" && e.state === "active" && Math.abs(e.x - hero.x) + Math.abs(e.y - hero.y) === 1) {
        hero.hp -= 1;
        snap(line, { kind: "hit", x: hero.x, y: hero.y, text: "-1" });
        if (hero.hp <= 0) throw new QuestError("defeated", line, e.name);
      }
    }
    if (dynamicDone()) throw new Signal("win");
  };

  const step = (dx: number, dy: number, line: number) => {
    const nx = hero.x + dx;
    const ny = hero.y + dy;
    if (dx) hero.facing = dx > 0 ? 1 : -1;
    const t = tile(nx, ny);
    const blocker = enemyAt(nx, ny);
    if (!walkable(nx, ny)) {
      snap(line, { kind: "bump", x: nx, y: ny });
      if (blocker >= 0) throw new QuestError("blocked", line, enemies[blocker].name);
      if (t === "~") throw new QuestError("water", line);
      if (t === "D") throw new QuestError("door", line);
      throw new QuestError("wall", line);
    }
    hero.x = nx;
    hero.y = ny;
    let fx: Fx | undefined;
    items.forEach((it) => {
      if (it.here && it.x === nx && it.y === ny) {
        it.here = false;
        if (it.kind === "key") keys++;
        fx = { kind: "pick", x: nx, y: ny, text: it.kind === "crystal" ? `+${it.value}` : it.kind === "key" ? "🔑" : "+1" };
      }
    });
    tick(line, fx);
  };

  const target = (v: Val, line: number, kind: "glitch" | "bot") => {
    if (v === null || v === undefined) throw new QuestError("noTarget", line);
    let i = -1;
    if (typeof v === "string") i = enemies.findIndex((e) => e.name.toLowerCase() === v.toLowerCase());
    else if (typeof v === "object" && "ref" in v && v.ref === "enemy") i = v.i;
    if (i < 0) throw new QuestError(typeof v === "string" ? "noTarget" : "badArg", line, String(typeof v === "string" ? v : ""));
    if (enemies[i].kind !== kind) throw new QuestError(kind === "bot" ? "notBot" : "badArg", line, enemies[i].name);
    return i;
  };

  const nearest = <T extends { x: number; y: number }>(list: T[], ok: (t: T) => boolean) => {
    let best = -1;
    let bestD = Infinity;
    list.forEach((t, i) => {
      if (!ok(t)) return;
      const d = Math.abs(t.x - hero.x) + Math.abs(t.y - hero.y);
      if (d < bestD) {
        best = i;
        bestD = d;
      }
    });
    return best;
  };

  const callMethod = (name: string, args: Val[], line: number): Val => {
    const count = (v: Val | undefined) => {
      if (v === undefined) return 1;
      if (typeof v !== "number" || !Number.isInteger(v) || v < 1 || v > 20) throw new QuestError("badArg", line, name);
      return v;
    };
    switch (name) {
      case "moveUp":
      case "moveDown":
      case "moveLeft":
      case "moveRight": {
        const n = count(args[0]);
        const [dx, dy] = { moveUp: [0, -1], moveDown: [0, 1], moveLeft: [-1, 0], moveRight: [1, 0] }[name];
        for (let k = 0; k < n; k++) step(dx, dy, line);
        return null;
      }
      case "moveXY": {
        const [tx, ty] = args;
        if (typeof tx !== "number" || typeof ty !== "number") throw new QuestError("badArg", line, name);
        // breadth-first search for the shortest walkable path
        const key = (x: number, y: number) => `${x},${y}`;
        const prev = new Map<string, string | null>([[key(hero.x, hero.y), null]]);
        const queue = [[hero.x, hero.y]];
        while (queue.length) {
          const [cx, cy] = queue.shift()!;
          if (cx === tx && cy === ty) break;
          for (const [dx, dy] of [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ]) {
            const nx = cx + dx, ny = cy + dy;
            if (!prev.has(key(nx, ny)) && walkable(nx, ny)) {
              prev.set(key(nx, ny), key(cx, cy));
              queue.push([nx, ny]);
            }
          }
        }
        if (!prev.has(key(tx, ty))) throw new QuestError("noPath", line, `${tx}, ${ty}`);
        const path: [number, number][] = [];
        for (let k: string | null = key(tx, ty); k && k !== key(hero.x, hero.y); k = prev.get(k) ?? null) path.unshift(k.split(",").map(Number) as [number, number]);
        for (const [px, py] of path) step(px - hero.x, py - hero.y, line);
        return null;
      }
      case "attack": {
        const i = target(args[0], line, "glitch");
        const e = enemies[i];
        if (e.state !== "active") throw new QuestError("noTarget", line, e.name);
        if (Math.abs(e.x - hero.x) + Math.abs(e.y - hero.y) !== 1) throw new QuestError("tooFar", line, e.name);
        if (e.x !== hero.x) hero.facing = e.x > hero.x ? 1 : -1;
        e.hp -= 1;
        if (e.hp <= 0) e.state = "defeated";
        tick(line, { kind: e.hp <= 0 ? "defeat" : "slash", x: e.x, y: e.y, text: e.hp <= 0 ? "💥" : "-1" });
        return null;
      }
      case "findNearestEnemy": {
        const i = nearest(enemies, (e) => e.kind === "glitch" && e.state === "active");
        return i < 0 ? null : { ref: "enemy", i };
      }
      case "findNearestBot": {
        const i = nearest(enemies, (e) => e.kind === "bot" && e.state === "active");
        return i < 0 ? null : { ref: "enemy", i };
      }
      case "findNearestItem": {
        const i = nearest(items, (it) => it.here);
        return i < 0 ? null : { ref: "item", i };
      }
      case "block":
      case "allow": {
        const i = target(args[0], line, "bot");
        const e = enemies[i];
        if (e.state !== "active") throw new QuestError("handled", line, e.name);
        e.state = name === "block" ? "blocked" : "allowed";
        if (name === "allow" && e.type === "phish") {
          snap(line, { kind: "allow", x: e.x, y: e.y, text: "⚠️" });
          throw new QuestError("breach", line, e.name);
        }
        tick(line, { kind: name, x: e.x, y: e.y, text: name === "block" ? "⛔" : "✅" });
        return null;
      }
      case "say": {
        const text = args.map((a) => show(a)).join(" ");
        said.push(text);
        tick(line, { kind: "say", x: hero.x, y: hero.y }, text);
        return null;
      }
      case "openDoor": {
        const door = [
          [0, -1],
          [0, 1],
          [-1, 0],
          [1, 0],
        ]
          .map(([dx, dy]) => [hero.x + dx, hero.y + dy])
          .find(([x, y]) => tile(x, y) === "D" && !opened.includes(`${x},${y}`));
        if (!door) throw new QuestError("noDoor", line);
        if (keys < 1) throw new QuestError("needKey", line);
        keys--;
        opened.push(`${door[0]},${door[1]}`);
        tick(line, { kind: "door", x: door[0], y: door[1] });
        return null;
      }
    }
    throw new QuestError("unknownMethod", line, `${name}|${suggest(name)}`);
  };

  const show = (v: Val): string => {
    if (v === null) return "null";
    if (typeof v === "object") {
      if ("ref" in v) return v.ref === "enemy" ? enemies[v.i].name : v.ref === "item" ? items[v.i].kind : "hero";
      return "function";
    }
    return String(v);
  };

  // ── evaluator ──
  type Scope = { vars: Map<string, { v: Val; konst: boolean }>; parent: Scope | null };
  const globals: Scope = { vars: new Map([["hero", { v: { ref: "hero" }, konst: true }]]), parent: null };
  const lookup = (s: Scope | null, name: string): { v: Val; konst: boolean } | undefined => (s ? (s.vars.get(name) ?? lookup(s.parent, name)) : undefined);
  const truthy = (v: Val) => !(v === null || v === false || v === 0 || v === "");

  const prop = (obj: Val, name: string, line: number): Val => {
    if (obj && typeof obj === "object" && "ref" in obj) {
      if (obj.ref === "hero") {
        if (name === "x") return hero.x;
        if (name === "y") return hero.y;
        if (name === "health") return hero.hp;
        if (METHODS.includes(name)) return { builtin: name };
        throw new QuestError("unknownMethod", line, `${name}|${suggest(name)}`);
      }
      if (obj.ref === "enemy") {
        const e = enemies[obj.i];
        const map: Record<string, Val> = { name: e.name, x: e.x, y: e.y, health: Math.max(0, e.hp), type: e.type ?? "glitch" };
        if (name in map) return map[name];
      }
      if (obj.ref === "item") {
        const it = items[obj.i];
        const map: Record<string, Val> = { x: it.x, y: it.y, value: it.value ?? 1, kind: it.kind };
        if (name in map) return map[name];
      }
      return null;
    }
    if (obj === null) throw new QuestError("noTarget", line, name);
    if (typeof obj === "string" && name === "length") return obj.length;
    return null;
  };

  const evaluate = (e: Expr, s: Scope): Val => {
    if (++ops > 30000) throw new QuestError("tooLong", "line" in e ? e.line : 0);
    switch (e.t) {
      case "num":
        return e.v;
      case "str":
        return e.v;
      case "bool":
        return e.v;
      case "null":
        return null;
      case "id": {
        const found = lookup(s, e.name);
        if (!found) throw new QuestError("unknownVar", e.line, e.name);
        return found.v;
      }
      case "member":
        return prop(evaluate(e.obj, s), e.prop, e.line);
      case "unary": {
        const v = evaluate(e.e, s);
        return e.op === "!" ? !truthy(v) : -(v as number);
      }
      case "update": {
        const found = lookup(s, e.name);
        if (!found) throw new QuestError("unknownVar", e.line, e.name);
        if (found.konst) throw new QuestError("constAssign", e.line, e.name);
        const old = found.v as number;
        found.v = e.op === "++" ? old + 1 : old - 1;
        return old;
      }
      case "assign": {
        const name = (e.target as { name: string }).name;
        const found = lookup(s, name);
        if (!found) throw new QuestError("unknownVar", e.line, name);
        if (name === "hero") throw new QuestError("readOnly", e.line, name);
        if (found.konst) throw new QuestError("constAssign", e.line, name);
        const v = evaluate(e.value, s);
        found.v = e.op === "=" ? v : e.op === "+=" ? ((typeof found.v === "string" || typeof v === "string" ? show(found.v) + show(v) : (found.v as number) + (v as number)) as Val) : e.op === "-=" ? (found.v as number) - (v as number) : (found.v as number) * (v as number);
        return found.v;
      }
      case "bin": {
        if (e.op === "&&") return truthy(evaluate(e.a, s)) ? evaluate(e.b, s) : evaluate(e.a, s);
        if (e.op === "||") {
          const a = evaluate(e.a, s);
          return truthy(a) ? a : evaluate(e.b, s);
        }
        const a = evaluate(e.a, s);
        const b = evaluate(e.b, s);
        const same = (x: Val, y: Val) => (x && y && typeof x === "object" && typeof y === "object" && "ref" in x && "ref" in y ? x.ref === y.ref && (x as { i?: number }).i === (y as { i?: number }).i : x === y);
        switch (e.op) {
          case "==":
          case "===":
            return same(a, b);
          case "!=":
          case "!==":
            return !same(a, b);
          case "+":
            return typeof a === "string" || typeof b === "string" ? show(a) + show(b) : (a as number) + (b as number);
          case "-":
            return (a as number) - (b as number);
          case "*":
            return (a as number) * (b as number);
          case "/":
            return (a as number) / (b as number);
          case "%":
            return (a as number) % (b as number);
          case "<":
            return (a as number) < (b as number);
          case ">":
            return (a as number) > (b as number);
          case "<=":
            return (a as number) <= (b as number);
          default:
            return (a as number) >= (b as number);
        }
      }
      case "call": {
        if (e.callee.t === "member") {
          const obj = evaluate(e.callee.obj, s);
          if (obj && typeof obj === "object" && "ref" in obj && obj.ref === "hero") {
            if (!METHODS.includes(e.callee.prop)) throw new QuestError("unknownMethod", e.line, `${e.callee.prop}|${suggest(e.callee.prop)}`);
            return callMethod(e.callee.prop, e.args.map((a) => evaluate(a, s)), e.line);
          }
          throw new QuestError("notFunction", e.line, e.callee.prop);
        }
        const fnv = evaluate(e.callee, s);
        if (fnv && typeof fnv === "object" && "builtin" in fnv) return callMethod(fnv.builtin, e.args.map((a) => evaluate(a, s)), e.line);
        if (!(fnv && typeof fnv === "object" && "fn" in fnv)) {
          const name = e.callee.t === "id" ? e.callee.name : "?";
          if (METHODS.includes(name)) throw new QuestError("notFunction", e.line, `${name}|hero.${name}`);
          throw new QuestError("notFunction", e.line, name);
        }
        const local: Scope = { vars: new Map(), parent: globals };
        fnv.params.forEach((pn, i) => local.vars.set(pn, { v: i < e.args.length ? evaluate(e.args[i], s) : null, konst: false }));
        try {
          execBlock(fnv.body, local);
        } catch (sig) {
          if (sig instanceof Signal && sig.kind === "return") return sig.value;
          throw sig;
        }
        return null;
      }
    }
  };

  const execBlock = (stmts: Stmt[], s: Scope) => {
    // hoist functions so they can be called before they are written
    for (const st of stmts) if (st.t === "func") s.vars.set(st.name, { v: { fn: true, params: st.params, body: st.body, name: st.name }, konst: false });
    for (const st of stmts) exec(st, s);
  };

  const exec = (st: Stmt, s: Scope) => {
    if (++ops > 30000) throw new QuestError("tooLong", st.line);
    switch (st.t) {
      case "var":
        if (st.name === "hero") throw new QuestError("readOnly", st.line, st.name);
        s.vars.set(st.name, { v: st.init ? evaluate(st.init, s) : null, konst: st.kind === "const" });
        return;
      case "func":
        return;
      case "expr":
        evaluate(st.e, s);
        return;
      case "if":
        if (truthy(evaluate(st.cond, s))) execBlock(st.then, { vars: new Map(), parent: s });
        else if (st.orElse) execBlock(st.orElse, { vars: new Map(), parent: s });
        return;
      case "while":
        while (truthy(evaluate(st.cond, s))) {
          try {
            execBlock(st.body, { vars: new Map(), parent: s });
          } catch (sig) {
            if (sig instanceof Signal && sig.kind === "break") break;
            if (sig instanceof Signal && sig.kind === "continue") continue;
            throw sig;
          }
        }
        return;
      case "for": {
        const scope: Scope = { vars: new Map(), parent: s };
        if (st.init) exec(st.init, scope);
        while (!st.cond || truthy(evaluate(st.cond, scope))) {
          try {
            execBlock(st.body, { vars: new Map(), parent: scope });
          } catch (sig) {
            if (sig instanceof Signal && sig.kind === "break") break;
            if (!(sig instanceof Signal && sig.kind === "continue")) throw sig;
          }
          if (st.update) evaluate(st.update, scope);
        }
        return;
      }
      case "return":
        throw new Signal("return", st.value ? evaluate(st.value, s) : null);
      case "break":
      case "continue":
        throw new Signal(st.t);
    }
  };

  try {
    execBlock(program, globals);
  } catch (e) {
    if (e instanceof Signal && e.kind === "win") return { frames, outcome: goals.every((g) => g.done) ? "win" : "fail", goals, lines };
    if (e instanceof QuestError) {
      dynamicDone();
      return { frames, outcome: "error", error: e, goals, lines };
    }
    if (e instanceof Signal) return { frames, outcome: "fail", goals, lines };
    throw e;
  }
  // Static-only levels (or goals already met with no action) still need a final check.
  return { frames, outcome: dynamicDone() && goals.every((g) => g.done) ? "win" : "fail", goals, lines };
}
