import type { Text } from "@/i18n/config";
import type { QueryTable } from "../types";
import { runQuery, type QueryOutput, type QueryParts } from "../engines";

// "The Missing Numbers Mystery": clean a messy table, then query it with a small SQL parser.

export type CleanAction = "removeDuplicate" | "fillMean" | "fillMedian" | "fixFormat" | "dropRow" | "keep";
export const CLEAN_ACTIONS: CleanAction[] = ["removeDuplicate", "fillMean", "fillMedian", "fixFormat", "dropRow", "keep"];

export type Cell = string | number | null;
export type DataIssue = {
  row: number; // row id
  column: string; // which cell shows the problem (any cell in the row works for row-level issues)
  rowLevel: boolean; // duplicates and impossible rows can be fixed from any cell of the row
  action: CleanAction; // the correct action
  duplicateOf?: number; // for duplicates: the id of the first copy
  fixed?: Cell; // new value after the fix (fill / format)
  why: Text; // shown after fixing or when the wrong action is picked
};
export type CleanTable = { name: string; columns: string[]; rows: Cell[][]; issues: DataIssue[] };

export const findIssue = (table: CleanTable, rowId: number, column: string) =>
  table.issues.find((i) => i.row === rowId && (i.rowLevel || i.column === column));

// The table after every correct fix — what the SQL sandbox queries.
export function cleanedTable(table: CleanTable): QueryTable {
  const idIndex = table.columns.indexOf("id");
  const rows: (string | number)[][] = [];
  for (const row of table.rows) {
    const id = row[idIndex] as number;
    const issues = table.issues.filter((i) => i.row === id);
    if (issues.some((i) => i.action === "removeDuplicate" || i.action === "dropRow")) continue;
    const copy = [...row];
    for (const issue of issues) copy[table.columns.indexOf(issue.column)] = issue.fixed ?? copy[table.columns.indexOf(issue.column)];
    rows.push(copy.map((c) => c ?? ""));
  }
  return { name: table.name, columns: table.columns, rows };
}

// ───────── mini SQL parser (text → parts for runQuery) ─────────
// SELECT cols | * | COUNT(*) | AVG(col) … FROM t [WHERE a op v [AND …]] [GROUP BY col] [ORDER BY x [ASC|DESC]] [LIMIT n]

export type SqlError = { error: string };

export function parseSql(source: string, table: QueryTable): { parts: QueryParts } | SqlError {
  const text = source.trim().replace(/;\s*$/, "");
  if (!text) return { error: "Write a query first, starting with SELECT." };
  const m = text.match(/^select\s+([\s\S]+?)\s+from\s+(\w+)([\s\S]*)$/i);
  if (!m) return { error: "A query looks like: SELECT columns FROM table" };
  if (m[2].toLowerCase() !== table.name.toLowerCase()) return { error: `Unknown table "${m[2]}". Use ${table.name}.` };
  const col = (name: string) => table.columns.find((c) => c.toLowerCase() === name.toLowerCase());

  const items: string[] = [];
  if (m[1].trim() === "*") items.push("*");
  else
    for (const raw of m[1].split(",")) {
      const item = raw.trim();
      if (/\s+as\s+/i.test(item)) return { error: "AS (renaming) isn't supported here — just remove it." };
      const agg = item.match(/^(count|avg|sum|min|max)\s*\(\s*(\*|\w+)\s*\)$/i);
      if (agg) {
        const c = agg[2] === "*" ? "*" : col(agg[2]);
        if (!c) return { error: `Unknown column "${agg[2]}".` };
        if (c === "*" && agg[1].toUpperCase() !== "COUNT") return { error: "Only COUNT can use *." };
        items.push(`${agg[1].toUpperCase()}(${c})`);
      } else {
        const c = col(item);
        if (!c) return { error: `Unknown column "${item}".` };
        items.push(c);
      }
    }

  let rest = m[3].trim();
  const take = (re: RegExp) => {
    const hit = rest.match(re);
    if (!hit) return null;
    rest = rest.slice(hit[0].length).trim();
    return hit;
  };
  let where = "";
  const w = take(/^where\s+([\s\S]+?)(?=\s+group\s+by\b|\s+order\s+by\b|\s+limit\b|$)/i);
  if (w) {
    const conds: string[] = [];
    for (const part of w[1].split(/\s+and\s+/i)) {
      const c = part.trim().match(/^(\w+)\s*(>=|<=|!=|=|>|<)\s*('([^']*)'|"([^"]*)"|-?\d+(?:\.\d+)?)$/);
      if (!c) return { error: `Can't read the condition "${part.trim()}". Try: city = 'Penang' or sales > 400` };
      const name = col(c[1]);
      if (!name) return { error: `Unknown column "${c[1]}".` };
      const value = c[4] ?? c[5];
      conds.push(`${name} ${c[2]} ${value !== undefined ? `'${value}'` : c[3]}`);
    }
    where = conds.join(" AND ");
  }
  let groupBy = "";
  const g = take(/^group\s+by\s+(\w+)/i);
  if (g) {
    const name = col(g[1]);
    if (!name) return { error: `Unknown column "${g[1]}".` };
    groupBy = name;
  }
  let orderBy = "";
  const o = take(/^order\s+by\s+((?:count|avg|sum|min|max)\s*\(\s*(?:\*|\w+)\s*\)|\w+)(\s+(asc|desc))?/i);
  if (o) {
    const agg = o[1].match(/^(count|avg|sum|min|max)\s*\(\s*(\*|\w+)\s*\)$/i);
    const target = agg ? `${agg[1].toUpperCase()}(${agg[2] === "*" ? "*" : col(agg[2]) ?? agg[2]})` : col(o[1]) ?? o[1];
    orderBy = `${target} ${(o[3] ?? "ASC").toUpperCase()}`;
  }
  let limit = "";
  const l = take(/^limit\s+(\d+)/i);
  if (l) limit = l[1];
  if (rest) return { error: `I don't understand "${rest.slice(0, 30)}". Check the order: WHERE → GROUP BY → ORDER BY → LIMIT.` };
  return { parts: { select: items.join(", "), where, groupBy, orderBy, limit } };
}

export function runSql(source: string, table: QueryTable): QueryOutput {
  const parsed = parseSql(source, table);
  if ("error" in parsed) return parsed;
  return runQuery(table, parsed.parts);
}

// The final answer must be backed by the query: it groups by the right column with no
// WHERE filter (so every group is compared), shows the metric, and its top row is the answer.
export function evidenceFor(source: string, table: QueryTable, groupColumn: string, metric: string, answer: string): boolean {
  const parsed = parseSql(source, table);
  if ("error" in parsed) return false;
  const { parts } = parsed;
  if (parts.where || parts.groupBy !== groupColumn) return false;
  const output = runQuery(table, parts);
  if ("error" in output) return false;
  const gi = output.columns.indexOf(groupColumn);
  const mi = output.columns.indexOf(metric);
  if (gi < 0 || mi < 0 || !output.rows.length) return false;
  const limited = parts.limit !== "" && output.rows.length < new Set(table.rows.map((r) => r[table.columns.indexOf(groupColumn)])).size;
  if (limited && parts.orderBy !== `${metric} DESC`) return false; // LIMIT only proves it after sorting high → low
  const top = [...output.rows].sort((a, b) => Number(b[mi]) - Number(a[mi]))[0];
  return String(top[gi]) === answer;
}
