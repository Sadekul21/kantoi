// "Shield Defense" (Cyber Fort): the player writes a tiny Python-like defence script that runs on every
// incoming packet. Own parser + interpreter, no eval. Deterministic: same script + same wave = same result.
//
//   blacklist = ["203.0.113.66"]
//   for packet in incoming:
//       if packet.port == 23 or packet.ip in blacklist:
//           firewall.block(packet)

export type Packet = { id: string; ip: string; port: number; rate: number; payload: string; route: number; bad: boolean; label: string };
export type Decision = "block" | "allow";

type Val = string | number | boolean | Val[] | Packet;
type Expr =
  | { k: "lit"; v: Val }
  | { k: "name"; n: string; line: number }
  | { k: "attr"; o: Expr; a: string; line: number }
  | { k: "list"; items: Expr[] }
  | { k: "not"; e: Expr }
  | { k: "bin"; op: string; l: Expr; r: Expr; line: number };
type Stmt =
  | { k: "assign"; n: string; e: Expr; line: number }
  | { k: "if"; branches: { cond: Expr | null; body: Stmt[]; line: number }[] }
  | { k: "act"; d: Decision; line: number }
  | { k: "pass"; line: number };
export type Script = { setup: Stmt[]; body: Stmt[]; loopLine: number };

export type ShieldErrorCode = "noLoop" | "indent" | "syntax" | "unknownName" | "unknownAttr" | "badAction" | "colon" | "emptyBlock" | "typeMix";
export class ShieldError extends Error {
  constructor(public code: ShieldErrorCode, public line: number, public detail = "") {
    super(`${code}@${line} ${detail}`);
  }
}

export const PACKET_FIELDS = ["ip", "port", "rate", "payload"] as const;

// ---------- tokenizer for one expression ----------
type Tok = { t: "num" | "str" | "id" | "op"; v: string };
function tokens(src: string, line: number): Tok[] {
  const out: Tok[] = [];
  const re = /\s*(?:(\d+(?:\.\d+)?)|"([^"]*)"|'([^']*)'|([A-Za-z_]\w*)|(==|!=|<=|>=|[<>()[\],.]))/y;
  let i = 0;
  while (i < src.length) {
    if (/^\s*$/.test(src.slice(i))) break;
    re.lastIndex = i;
    const m = re.exec(src);
    if (!m) throw new ShieldError("syntax", line, src.slice(i).trim().slice(0, 12));
    if (m[1] !== undefined) out.push({ t: "num", v: m[1] });
    else if (m[2] !== undefined || m[3] !== undefined) out.push({ t: "str", v: m[2] ?? m[3] });
    else if (m[4] !== undefined) out.push({ t: "id", v: m[4] });
    else out.push({ t: "op", v: m[5] });
    i = re.lastIndex;
  }
  return out;
}

// ---------- expression parser: or > and > not > comparison > primary ----------
function parseExpr(src: string, line: number): Expr {
  const ts = tokens(src, line);
  let p = 0;
  const peek = () => ts[p];
  const isKw = (v: string) => peek()?.t === "id" && peek().v === v;
  const expectOp = (v: string) => {
    if (peek()?.t !== "op" || peek().v !== v) throw new ShieldError("syntax", line, v);
    p++;
  };
  function primary(): Expr {
    const t = ts[p++];
    if (!t) throw new ShieldError("syntax", line, "…");
    if (t.t === "num") return { k: "lit", v: Number(t.v) };
    if (t.t === "str") return { k: "lit", v: t.v };
    if (t.t === "op" && t.v === "(") {
      const e = or();
      expectOp(")");
      return e;
    }
    if (t.t === "op" && t.v === "[") {
      const items: Expr[] = [];
      while (!(peek()?.t === "op" && peek().v === "]")) {
        items.push(or());
        if (peek()?.t === "op" && peek().v === ",") p++;
        else break;
      }
      expectOp("]");
      return { k: "list", items };
    }
    if (t.t === "id") {
      if (t.v === "True" || t.v === "False") return { k: "lit", v: t.v === "True" };
      let e: Expr = { k: "name", n: t.v, line };
      while (peek()?.t === "op" && peek().v === ".") {
        p++;
        const a = ts[p++];
        if (a?.t !== "id") throw new ShieldError("syntax", line, ".");
        e = { k: "attr", o: e, a: a.v, line };
      }
      return e;
    }
    throw new ShieldError("syntax", line, t.v);
  }
  function cmp(): Expr {
    const l = primary();
    const t = peek();
    if (t?.t === "op" && ["==", "!=", "<", ">", "<=", ">="].includes(t.v)) {
      p++;
      return { k: "bin", op: t.v, l, r: primary(), line };
    }
    if (isKw("in")) {
      p++;
      return { k: "bin", op: "in", l, r: primary(), line };
    }
    if (isKw("not") && ts[p + 1]?.t === "id" && ts[p + 1].v === "in") {
      p += 2;
      return { k: "bin", op: "not in", l, r: primary(), line };
    }
    return l;
  }
  function not(): Expr {
    if (isKw("not")) {
      p++;
      return { k: "not", e: not() };
    }
    return cmp();
  }
  function and(): Expr {
    let l = not();
    while (isKw("and")) {
      p++;
      l = { k: "bin", op: "and", l, r: not(), line };
    }
    return l;
  }
  function or(): Expr {
    let l = and();
    while (isKw("or")) {
      p++;
      l = { k: "bin", op: "or", l, r: and(), line };
    }
    return l;
  }
  const e = or();
  if (p < ts.length) throw new ShieldError("syntax", line, ts[p].v);
  return e;
}

// ---------- statements (indentation based) ----------
type Line = { n: number; ind: number; text: string };

function parseBlock(lines: Line[], start: number, ind: number): { body: Stmt[]; next: number } {
  const body: Stmt[] = [];
  let i = start;
  while (i < lines.length && lines[i].ind >= ind) {
    const ln = lines[i];
    if (ln.ind > ind) throw new ShieldError("indent", ln.n);
    const text = ln.text;
    const head = text.match(/^(if|elif|else)\b(.*)$/);
    if (head && head[1] !== "if") throw new ShieldError("syntax", ln.n, head[1]);
    if (head) {
      const branches: { cond: Expr | null; body: Stmt[]; line: number }[] = [];
      let j = i;
      for (;;) {
        const l = lines[j];
        const m = l.text.match(/^(if|elif|else)\b\s*(.*)$/)!;
        if (!m[2].endsWith(":")) throw new ShieldError("colon", l.n);
        const condSrc = m[2].slice(0, -1).trim();
        if (m[1] === "else" && condSrc) throw new ShieldError("syntax", l.n, condSrc);
        if (m[1] !== "else" && !condSrc) throw new ShieldError("syntax", l.n, m[1]);
        const childInd = lines[j + 1]?.ind ?? -1;
        if (j + 1 >= lines.length || childInd <= ind) throw new ShieldError("emptyBlock", l.n);
        const blk = parseBlock(lines, j + 1, childInd);
        branches.push({ cond: m[1] === "else" ? null : parseExpr(condSrc, l.n), body: blk.body, line: l.n });
        j = blk.next;
        if (m[1] === "else" || j >= lines.length || lines[j].ind !== ind || !/^(elif|else)\b/.test(lines[j].text)) break;
      }
      body.push({ k: "if", branches });
      i = j;
      continue;
    }
    const act = text.match(/^firewall\.(\w+)\((\w*)\)$/);
    if (act) {
      if (act[1] !== "block" && act[1] !== "allow") throw new ShieldError("badAction", ln.n, act[1]);
      if (act[2] !== "packet") throw new ShieldError("unknownName", ln.n, act[2] || "()");
      body.push({ k: "act", d: act[1], line: ln.n });
    } else if (text === "pass") body.push({ k: "pass", line: ln.n });
    else {
      const as = text.match(/^([A-Za-z_]\w*)\s*=(?!=)\s*(.+)$/);
      if (!as) throw new ShieldError("syntax", ln.n, text.slice(0, 16));
      body.push({ k: "assign", n: as[1], e: parseExpr(as[2], ln.n), line: ln.n });
    }
    i++;
  }
  return { body, next: i };
}

export function parseShield(src: string): Script {
  const lines: Line[] = [];
  src.split("\n").forEach((raw, i) => {
    const noComment = raw.replace(/#.*$/, "").replace(/\t/g, "    ");
    if (!noComment.trim()) return;
    lines.push({ n: i + 1, ind: noComment.length - noComment.trimStart().length, text: noComment.trim() });
  });
  const loopAt = lines.findIndex((l) => /^for\b/.test(l.text));
  if (loopAt < 0) throw new ShieldError("noLoop", lines[lines.length - 1]?.n ?? 1);
  const loop = lines[loopAt];
  if (loop.ind !== 0 || !/^for\s+packet\s+in\s+incoming\s*:$/.test(loop.text)) throw new ShieldError("noLoop", loop.n);
  const setupLines = lines.slice(0, loopAt);
  setupLines.forEach((l) => {
    if (l.ind !== 0) throw new ShieldError("indent", l.n);
  });
  const setup = parseBlock(setupLines, 0, 0).body;
  const inner = lines[loopAt + 1];
  if (!inner || inner.ind === 0) throw new ShieldError("emptyBlock", loop.n);
  const blk = parseBlock(lines, loopAt + 1, inner.ind);
  if (blk.next < lines.length) throw new ShieldError("indent", lines[blk.next].n);
  return { setup, body: blk.body, loopLine: loop.n };
}

// ---------- interpreter ----------
function evalExpr(e: Expr, env: Map<string, Val>): Val {
  switch (e.k) {
    case "lit":
      return e.v;
    case "list":
      return e.items.map((x) => evalExpr(x, env));
    case "name": {
      if (!env.has(e.n)) throw new ShieldError("unknownName", e.line, e.n);
      return env.get(e.n)!;
    }
    case "attr": {
      const o = evalExpr(e.o, env);
      if (typeof o !== "object" || Array.isArray(o) || !(PACKET_FIELDS as readonly string[]).includes(e.a)) throw new ShieldError("unknownAttr", e.line, e.a);
      return (o as Packet)[e.a as (typeof PACKET_FIELDS)[number]];
    }
    case "not":
      return !evalExpr(e.e, env);
    case "bin": {
      if (e.op === "and") return Boolean(evalExpr(e.l, env)) && Boolean(evalExpr(e.r, env));
      if (e.op === "or") return Boolean(evalExpr(e.l, env)) || Boolean(evalExpr(e.r, env));
      const l = evalExpr(e.l, env);
      const r = evalExpr(e.r, env);
      if (e.op === "in" || e.op === "not in") {
        const has = Array.isArray(r) ? r.includes(l) : typeof r === "string" && typeof l === "string" ? r.toLowerCase().includes(l.toLowerCase()) : null;
        if (has === null) throw new ShieldError("typeMix", e.line, "in");
        return e.op === "in" ? has : !has;
      }
      if (e.op === "==") return l === r;
      if (e.op === "!=") return l !== r;
      if (typeof l !== "number" || typeof r !== "number") throw new ShieldError("typeMix", e.line, e.op);
      return e.op === "<" ? l < r : e.op === ">" ? l > r : e.op === "<=" ? l <= r : l >= r;
    }
  }
}

function exec(body: Stmt[], env: Map<string, Val>, trace: number[]): Decision | null {
  for (const s of body) {
    if (s.k === "assign") {
      trace.push(s.line);
      env.set(s.n, evalExpr(s.e, env));
    } else if (s.k === "act") {
      trace.push(s.line);
      return s.d;
    } else if (s.k === "pass") trace.push(s.line);
    else {
      for (const b of s.branches) {
        trace.push(b.line);
        if (b.cond === null || evalExpr(b.cond, env)) {
          const d = exec(b.body, env, trace);
          if (d) return d;
          break;
        }
      }
    }
  }
  return null;
}

export type PacketResult = { packet: Packet; decision: Decision; lines: number[]; outcome: "stopped" | "breach" | "served" | "wrongBlock" };
export type ShieldRun = { results: PacketResult[]; breaches: number; wrongBlocks: number; served: number; stopped: number };

// Packets nobody decides about are allowed through (like a firewall with "default allow").
export function runShield(script: Script, wave: Packet[]): ShieldRun {
  const env = new Map<string, Val>();
  const setupTrace: number[] = [];
  exec(script.setup, env, setupTrace);
  const results = wave.map((packet) => {
    const scope = new Map(env);
    scope.set("packet", packet);
    const lines = [script.loopLine];
    const decision = exec(script.body, scope, lines) ?? "allow";
    const outcome = decision === "block" ? (packet.bad ? "stopped" : "wrongBlock") : packet.bad ? "breach" : "served";
    return { packet, decision, lines, outcome } as PacketResult;
  });
  return {
    results,
    breaches: results.filter((r) => r.outcome === "breach").length,
    wrongBlocks: results.filter((r) => r.outcome === "wrongBlock").length,
    served: results.filter((r) => r.outcome === "served").length,
    stopped: results.filter((r) => r.outcome === "stopped").length,
  };
}

export const countShieldLines = (src: string) => src.split("\n").filter((l) => l.replace(/#.*$/, "").trim()).length;
