"use client";

import { useMemo, useState } from "react";
import { tr, type Locale } from "@/i18n/config";
import { cleanedTable, evidenceFor, runSql } from "@/tech/engine/dataClean";
import type { QueryOutput } from "@/tech/engines";
import { getGamesUI } from "@/tech/gamesUi";
import type { SqlGame as SqlConfig } from "@/tech/missions";
import FeedbackPanel from "./FeedbackPanel";

// Mini SQL sandbox on the cleaned data. The final answer must be backed by the last query.
export default function SqlGame({ locale, game, cleared, onCleared }: { locale: Locale; game: SqlConfig; cleared: boolean; onCleared: (mistakes: number) => void }) {
  const ui = getGamesUI(locale);
  const table = useMemo(() => cleanedTable(game.table), [game.table]);
  const groups = useMemo(() => Array.from(new Set(table.rows.map((r) => String(r[table.columns.indexOf(game.groupColumn)])))).sort(), [table, game.groupColumn]);
  const [sql, setSql] = useState(game.starter);
  const [ran, setRan] = useState<{ sql: string; output: QueryOutput } | null>(null);
  const [answer, setAnswer] = useState("");
  const [note, setNote] = useState<{ tone: "good" | "bad"; title: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);

  function submit() {
    if (!ran || !evidenceFor(ran.sql, table, game.groupColumn, game.metric, answer)) {
      setMistakes((m) => m + 1);
      setNote({ tone: "bad", title: !ran || "error" in ran.output ? ui.needEvidence : answer === game.answer ? ui.needEvidence : ui.wrongAnswer });
      return;
    }
    if (answer !== game.answer) {
      setMistakes((m) => m + 1);
      setNote({ tone: "bad", title: ui.wrongAnswer });
      return;
    }
    setNote({ tone: "good", title: ui.sqlDone });
    onCleared(mistakes);
  }

  const out = ran?.output;
  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-[22px] border-2 border-[#99F6E4] bg-[#F0FDFA] p-4">
        <p className="font-display text-lg font-extrabold">❓ {tr(game.question, locale)}</p>
        <p className="mt-1 font-mono text-xs text-body">
          {table.name}({table.columns.join(", ")}) · {table.rows.length} {ui.sqlRows}
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-2 rounded-[22px] border border-line bg-white p-4">
          <p className="text-xs font-extrabold uppercase tracking-wide text-muted">{ui.sqlTitle}</p>
          <textarea value={sql} onChange={(e) => setSql(e.target.value)} readOnly={cleared} rows={6} spellCheck={false} aria-label="SQL editor" className="resize-y rounded-xl bg-[#0B1F24] p-3 font-mono text-[14px] leading-relaxed text-[#A7F3D0] outline-none" />
          <p className="text-xs text-muted">{ui.sqlHelp}</p>
          <button type="button" disabled={cleared} onClick={() => (setRan({ sql, output: runSql(sql, table) }), setNote(null))} className="rounded-xl bg-teal px-4 py-2.5 font-extrabold text-white disabled:opacity-50">
            {ui.sqlRun}
          </button>
        </div>
        <div className="overflow-hidden rounded-[22px] border border-line bg-white">
          <p className="border-b border-line bg-page px-3 py-2 text-xs font-extrabold uppercase tracking-wide text-muted">
            {ui.sqlResult}
            {out && !("error" in out) ? ` · ${out.rows.length} ${ui.sqlRows}` : ""}
          </p>
          {!out ? (
            <p className="p-3 text-sm text-muted">—</p>
          ) : "error" in out ? (
            <p className="p-3 font-mono text-sm text-danger">{out.error}</p>
          ) : (
            <div className="max-h-72 overflow-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-page">
                    {out.columns.map((c) => (
                      <th key={c} className="whitespace-nowrap px-3 py-2 font-mono text-xs font-extrabold">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {out.rows.map((row, i) => (
                    <tr key={i} className="border-t border-line">
                      {row.map((cell, k) => (
                        <td key={k} className="whitespace-nowrap px-3 py-1.5">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
      {!cleared && (
        <div className="flex flex-wrap items-end gap-2 rounded-[22px] border border-line bg-white p-4">
          <label className="flex flex-col gap-1 text-sm font-bold">
            {ui.yourAnswer}
            <select value={answer} onChange={(e) => setAnswer(e.target.value)} className="rounded-xl border-2 border-line px-3 py-2 font-semibold">
              <option value="">—</option>
              {groups.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </label>
          <button type="button" disabled={!answer} onClick={submit} className="rounded-xl bg-orange px-5 py-2.5 font-extrabold text-white shadow-[0_4px_0_#C2410C] disabled:opacity-50">
            {ui.submitAnswer}
          </button>
        </div>
      )}
      {note && <FeedbackPanel tone={note.tone} title={note.title} />}
      {cleared && !note && <FeedbackPanel tone="good" title={ui.sqlDone} />}
    </div>
  );
}
