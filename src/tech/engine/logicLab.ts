// "Escape the Logic Lab" — a tiny, safe language for the lab robot. No eval():
// the source is tokenised and parsed by hand, then run on a grid to produce animation frames.
//
// Commands: moveUp() moveDown() moveLeft() moveRight() pickKey() openDoor()
// Statements: let x = 3   x = x + 1   repeat(n) { … }   if (cond) { … } else { … }
// Expressions: numbers, true/false, variables, + - *, == != < > <= >=, && ||, !, ( )
// Read-only sensors: hasKey, onKey, atExit, robotX, robotY
// Grid: # wall · . floor · S start · K key · D locked door · E exit

export const COMMANDS = ["moveUp", "moveDown", "moveLeft", "moveRight", "pickKey", "openDoor"] as const;
const SENSORS = ["hasKey", "onKey", "atExit", "robotX", "robotY"];
const KEYWORDS = ["let", "repeat", "if", "else", "true", "false"];

export type LabErrorCode =
  | "unknownCommand"
  | "unknownVar"
  | "syntax"
  | "noArgs"
  | "badNumber"
  | "readonly"
  | "declared"
  | "type"
  | "wall"
  | "doorLocked"
  | "noKey"
  | "needKey"
  | "noDoor"
  | "tooManySteps";

export class LabError extends Error {
  constructor(
    public code: LabErrorCode,
    public line: number,
    public detail = "",
  ) {
    super(`${code} on line ${line}${detail ? `: ${detail}` : ""}`);
  }
}

// ───────────── tokens ─────────────
type Tok = { type: "id" | "num" | "op" | "eof"; value: string; line: number };

function tokenize(source: string): Tok[] {
  const toks: Tok[] = [];
  let line = 1;
  let i = 0;
  const ops = ["==", "!=", "<=", ">=", "&&", "||", "<", ">", "=", "+", "-", "*", "!", "(", ")", "{", "}", ";", ","];
  while (i < source.length) {
    const ch = source[i];
    if (ch === "\n") {
      line++;
      i++;
    } else if (/\s/.test(ch)) i++;
    else if (source.startsWith("//", i) || ch === "#") {
      while (i < source.length && source[i] !== "\n") i++;
    } else if (/[A-Za-z_]/.test(ch)) {
      let j = i;
      while (j < source.length && /\w/.test(source[j])) j++;
      toks.push({ type: "id", value: source.slice(i, j), line });
      i = j;
    } else if (/\d/.test(ch)) {
      let j = i;
      while (j < source.length && /\d/.test(source[j])) j++;
      toks.push({ type: "num", value: source.slice(i, j), line });
      i = j;
    } else {
      const op = ops.find((o) => source.startsWith(o, i));
      if (!op) throw new LabError("syntax", line, `unexpected "${ch}"`);
      toks.push({ type: "op", value: op, line });
      i += op.length;
    }
  }
  toks.push({ type: "eof", value: "", line });
  return toks;
}

// ───────────── syntax tree ─────────────
type Expr =
  | { k: "num"; v: number }
  | { k: "bool"; v: boolean }
  | { k: "var"; name: string; line: number }
  | { k: "not"; e: Expr; line: number }
  | { k: "bin"; op: string; a: Expr; b: Expr; line: number };
export type Stmt =
  | { k: "cmd"; name: (typeof COMMANDS)[number]; line: number }
  | { k: "let" | "set"; name: string; e: Expr; line: number }
  | { k: "repeat"; count: Expr; body: Stmt[]; line: number }
  | { k: "if"; cond: Expr; then: Stmt[]; orElse: Stmt[]; line: number };

function suggest(name: string) {
  const lower = name.toLowerCase();
  const hit = COMMANDS.find((c) => c.toLowerCase() === lower || c.toLowerCase().startsWith(lower) || lower.startsWith(c.toLowerCase()));
  if (hit) return hit;
  if (lower === "move" || lower === "forward" || lower === "walk") return "moveRight";
  if (lower.includes("key")) return "pickKey";
  if (lower.includes("door") || lower === "open") return "openDoor";
  return "";
}

export function parseLab(source: string): Stmt[] {
  const toks = tokenize(source);
  let p = 0;
  const peek = () => toks[p];
  const next = () => toks[p++];
  const isOp = (v: string) => peek().type === "op" && peek().value === v;
  const expect = (v: string, what = `"${v}"`) => {
    if (!isOp(v)) throw new LabError("syntax", peek().line, `expected ${what}`);
    return next();
  };
  const skipSemi = () => {
    while (isOp(";")) next();
  };

  // expression parser, lowest to highest precedence
  const primary = (): Expr => {
    const tok = next();
    if (tok.type === "num") return { k: "num", v: Number(tok.value) };
    if (tok.type === "id") {
      if (tok.value === "true" || tok.value === "false") return { k: "bool", v: tok.value === "true" };
      if (KEYWORDS.includes(tok.value)) throw new LabError("syntax", tok.line, `"${tok.value}" can't be used here`);
      if (isOp("(")) throw new LabError("syntax", tok.line, `${tok.value}() is a command, not a value`);
      return { k: "var", name: tok.value, line: tok.line };
    }
    if (tok.type === "op" && tok.value === "(") {
      const e = orExpr();
      expect(")");
      return e;
    }
    if (tok.type === "op" && tok.value === "!") return { k: "not", e: primary(), line: tok.line };
    if (tok.type === "op" && tok.value === "-") return { k: "bin", op: "-", a: { k: "num", v: 0 }, b: primary(), line: tok.line };
    throw new LabError("syntax", tok.line, tok.type === "eof" ? "the line ends too early" : `unexpected "${tok.value}"`);
  };
  const level = (ops: string[], below: () => Expr) => (): Expr => {
    let a = below();
    while (peek().type === "op" && ops.includes(peek().value)) {
      const tok = next();
      a = { k: "bin", op: tok.value, a, b: below(), line: tok.line };
    }
    return a;
  };
  const mul = level(["*"], primary);
  const add = level(["+", "-"], mul);
  const cmp = level(["<", ">", "<=", ">="], add);
  const eq = level(["==", "!="], cmp);
  const andExpr = level(["&&"], eq);
  const orExpr = level(["||"], andExpr);

  const block = (): Stmt[] => {
    const open = expect("{", '"{"');
    const body: Stmt[] = [];
    while (!isOp("}")) {
      if (peek().type === "eof") throw new LabError("syntax", open.line, 'this block is never closed with "}"');
      body.push(statement());
    }
    next();
    return body;
  };

  const statement = (): Stmt => {
    const tok = next();
    if (tok.type !== "id") throw new LabError("syntax", tok.line, tok.value === "}" ? 'there is an extra "}"' : `unexpected "${tok.value}"`);
    if (tok.value === "let") {
      const name = next();
      if (name.type !== "id" || KEYWORDS.includes(name.value)) throw new LabError("syntax", name.line, "expected a variable name after let");
      expect("=");
      const e = orExpr();
      skipSemi();
      return { k: "let", name: name.value, e, line: tok.line };
    }
    if (tok.value === "repeat") {
      expect("(");
      const count = orExpr();
      expect(")");
      return { k: "repeat", count, body: block(), line: tok.line };
    }
    if (tok.value === "if") {
      expect("(");
      const cond = orExpr();
      expect(")");
      const then = block();
      let orElse: Stmt[] = [];
      if (peek().type === "id" && peek().value === "else") {
        next();
        orElse = peek().type === "id" && peek().value === "if" ? [statement()] : block();
      }
      return { k: "if", cond, then, orElse, line: tok.line };
    }
    if (tok.value === "else") throw new LabError("syntax", tok.line, "else must follow an if block");
    if (isOp("(")) {
      next();
      if (!(COMMANDS as readonly string[]).includes(tok.value)) throw new LabError("unknownCommand", tok.line, `${tok.value}|${suggest(tok.value)}`);
      if (!isOp(")")) throw new LabError("noArgs", tok.line, tok.value);
      next();
      skipSemi();
      return { k: "cmd", name: tok.value as (typeof COMMANDS)[number], line: tok.line };
    }
    if (isOp("=")) {
      next();
      const e = orExpr();
      skipSemi();
      return { k: "set", name: tok.value, e, line: tok.line };
    }
    if ((COMMANDS as readonly string[]).includes(tok.value)) throw new LabError("syntax", tok.line, `add () after ${tok.value}`);
    throw new LabError("unknownCommand", tok.line, `${tok.value}|${suggest(tok.value)}`);
  };

  const program: Stmt[] = [];
  while (peek().type !== "eof") program.push(statement());
  return program;
}

// Lines that count towards a line limit: anything except blank lines, comments and lone braces.
export const countLabLines = (source: string) =>
  source
    .split("\n")
    .map((l) => l.replace(/(\/\/|#).*$/, "").trim())
    .filter((l) => l && !/^[{}]+;?$/.test(l)).length;

export function uses(program: Stmt[], kind: "if" | "repeat" | "let"): boolean {
  return program.some((s) => s.k === kind || (s.k === "repeat" && uses(s.body, kind)) || (s.k === "if" && (uses(s.then, kind) || uses(s.orElse, kind))));
}

// ───────────── run ─────────────
export type LabFrame = { x: number; y: number; hasKey: boolean; keyTaken: boolean; opened: string[]; line: number; event: "start" | "move" | "key" | "door" | "bump" | "exit" };
export type LabRun = { frames: LabFrame[]; result: "exit" | "stopped" | "error"; error?: LabError };

export function readLabGrid(grid: string[]) {
  const find = (ch: string) => {
    for (let y = 0; y < grid.length; y++) {
      const x = grid[y].indexOf(ch);
      if (x >= 0) return { x, y };
    }
    return null;
  };
  return { start: find("S")!, key: find("K"), exit: find("E")!, width: Math.max(...grid.map((r) => r.length)), height: grid.length };
}

export function runLab(grid: string[], program: Stmt[]): LabRun {
  const { start, key, exit } = readLabGrid(grid);
  const st = { x: start.x, y: start.y, hasKey: false, keyTaken: false, opened: [] as string[] };
  const frames: LabFrame[] = [{ ...st, opened: [], line: 0, event: "start" }];
  const vars = new Map<string, number | boolean>();
  let steps = 0;
  class Exit {}

  const push = (line: number, event: LabFrame["event"]) => {
    frames.push({ ...st, opened: [...st.opened], line, event });
    if (++steps > 300) throw new LabError("tooManySteps", line);
  };
  const tile = (x: number, y: number) => grid[y]?.[x] ?? "#";
  const sensor = (name: string): number | boolean | undefined => {
    if (name === "hasKey") return st.hasKey;
    if (name === "onKey") return !!key && !st.keyTaken && st.x === key.x && st.y === key.y;
    if (name === "atExit") return st.x === exit.x && st.y === exit.y;
    if (name === "robotX") return st.x;
    if (name === "robotY") return st.y;
    return undefined;
  };

  const evaluate = (e: Expr): number | boolean => {
    switch (e.k) {
      case "num":
        return e.v;
      case "bool":
        return e.v;
      case "var": {
        const s = sensor(e.name);
        if (s !== undefined) return s;
        if (!vars.has(e.name)) throw new LabError("unknownVar", e.line, e.name);
        return vars.get(e.name)!;
      }
      case "not":
        return !evaluate(e.e);
      case "bin": {
        if (e.op === "&&") return Boolean(evaluate(e.a)) && Boolean(evaluate(e.b));
        if (e.op === "||") return Boolean(evaluate(e.a)) || Boolean(evaluate(e.b));
        const a = evaluate(e.a);
        const b = evaluate(e.b);
        if (e.op === "==") return a === b;
        if (e.op === "!=") return a !== b;
        if (typeof a !== "number" || typeof b !== "number") throw new LabError("type", e.line, e.op);
        switch (e.op) {
          case "+":
            return a + b;
          case "-":
            return a - b;
          case "*":
            return a * b;
          case "<":
            return a < b;
          case ">":
            return a > b;
          case "<=":
            return a <= b;
          default:
            return a >= b;
        }
      }
    }
  };

  const step = (dx: number, dy: number, line: number) => {
    const nx = st.x + dx;
    const ny = st.y + dy;
    const t = tile(nx, ny);
    if (t === "#") {
      push(line, "bump");
      throw new LabError("wall", line);
    }
    if (t === "D" && !st.opened.includes(`${nx},${ny}`)) {
      push(line, "bump");
      throw new LabError("doorLocked", line);
    }
    st.x = nx;
    st.y = ny;
    if (nx === exit.x && ny === exit.y) {
      push(line, "exit");
      throw new Exit();
    }
    push(line, "move");
  };

  const exec = (list: Stmt[]) => {
    for (const s of list) {
      if (s.k === "cmd") {
        if (s.name === "moveUp") step(0, -1, s.line);
        else if (s.name === "moveDown") step(0, 1, s.line);
        else if (s.name === "moveLeft") step(-1, 0, s.line);
        else if (s.name === "moveRight") step(1, 0, s.line);
        else if (s.name === "pickKey") {
          if (!sensor("onKey")) throw new LabError("noKey", s.line);
          st.hasKey = true;
          st.keyTaken = true;
          push(s.line, "key");
        } else {
          const door = [
            [0, -1],
            [0, 1],
            [-1, 0],
            [1, 0],
          ]
            .map(([dx, dy]) => ({ x: st.x + dx, y: st.y + dy }))
            .find((p) => tile(p.x, p.y) === "D" && !st.opened.includes(`${p.x},${p.y}`));
          if (!door) throw new LabError("noDoor", s.line);
          if (!st.hasKey) throw new LabError("needKey", s.line);
          st.opened.push(`${door.x},${door.y}`);
          push(s.line, "door");
        }
      } else if (s.k === "let") {
        if (SENSORS.includes(s.name)) throw new LabError("readonly", s.line, s.name);
        if (vars.has(s.name)) throw new LabError("declared", s.line, s.name);
        vars.set(s.name, evaluate(s.e));
      } else if (s.k === "set") {
        if (SENSORS.includes(s.name)) throw new LabError("readonly", s.line, s.name);
        if (!vars.has(s.name)) throw new LabError("unknownVar", s.line, s.name);
        vars.set(s.name, evaluate(s.e));
      } else if (s.k === "repeat") {
        const n = evaluate(s.count);
        if (typeof n !== "number" || !Number.isInteger(n) || n < 0 || n > 100) throw new LabError("badNumber", s.line);
        for (let i = 0; i < n; i++) exec(s.body);
      } else if (s.k === "if") {
        if (evaluate(s.cond)) exec(s.then);
        else exec(s.orElse);
      }
    }
  };

  try {
    exec(program);
    return { frames, result: "stopped" };
  } catch (e) {
    if (e instanceof Exit) return { frames, result: "exit" };
    if (e instanceof LabError) return { frames, result: "error", error: e };
    throw e;
  }
}
