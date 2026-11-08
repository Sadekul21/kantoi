"use client";

import { useState } from "react";
import { tr, type Locale } from "@/i18n/config";
import { CLEAN_ACTIONS, findIssue, type CleanAction, type Cell } from "@/tech/engine/dataClean";
import { getGamesUI } from "@/tech/gamesUi";
import type { CleanGame as CleanConfig } from "@/tech/missions";
import FeedbackPanel from "./FeedbackPanel";

type Note = { tone: "good" | "bad"; title: string; body?: string };

// Click suspicious cells, choose a cleaning action, and watch the table get fixed.
export default function CleanGame({ locale, game, cleared, onCleared }: { locale: Locale; game: CleanConfig; cleared: boolean; onCleared: (mistakes: number) => void }) {
  const ui = getGamesUI(locale);
  const { table } = game;
  const idIndex = table.columns.indexOf("id");
  const key = (row: number, column: string) => `${row}:${column}`;
  const [fixed, setFixed] = useState<string[]>(cleared ? table.issues.map((i) => key(i.row, i.column)) : []);
  const [selected, setSelected] = useState<{ row: number; column: string } | null>(null);
  const [note, setNote] = useState<Note | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const removedRows = table.issues.filter((i) => fixed.includes(key(i.row, i.column)) && (i.action === "removeDuplicate" || i.action === "dropRow")).map((i) => i.row);
  const valueOf = (rowId: number, column: string, original: Cell) => {
    const issue = table.issues.find((i) => i.row === rowId && i.column === column && fixed.includes(key(i.row, i.column)));
    return issue && issue.fixed !== undefined ? issue.fixed : original;
  };

  function act(action: CleanAction) {
    if (!selected || cleared) return;
    const issue = findIssue(table, selected.row, selected.column);
    const isOriginal = table.issues.some((i) => i.duplicateOf === selected.row);
    if (!issue || fixed.includes(key(issue.row, issue.column))) {
      if (action === "keep") setNote({ tone: "good", title: ui.nothingWrong });
      else {
        setMistakes((m) => m + 1);
        setNote({ tone: "bad", title: isOriginal && action === "removeDuplicate" ? ui.firstCopy : ui.nothingWrong });
      }
      return;
    }
    if (action !== issue.action) {
      setMistakes((m) => m + 1);
      setNote({ tone: "bad", title: ui.wrongAction, body: tr(issue.why, locale) });
      return;
    }
    const next = [...fixed, key(issue.row, issue.column)];
    setFixed(next);
    setSelected(null);
    setNote({ tone: "good", title: `${ui.fixedOk} ${ui.actions[action]}`, body: tr(issue.why, locale) });
    if (next.length === table.issues.length) onCleared(mistakes);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold">
        <span className="text-body">{ui.cleanHint}</span>
        <span className="rounded-full bg-cyan-soft px-3 py-1 text-[#0B3B45]">{ui.found(fixed.length, table.issues.length)}</span>
      </div>
      <div className="overflow-x-auto rounded-[22px] border border-line bg-white">
        <table className="w-full min-w-[460px] text-left text-sm">
          <thead>
            <tr className="bg-page">
              {table.columns.map((c) => (
                <th key={c} className="px-3 py-2 font-mono text-xs font-extrabold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => {
              const id = row[idIndex] as number;
              const gone = removedRows.includes(id);
              return (
                <tr key={id} className={`border-t border-line ${gone ? "bg-page text-muted line-through" : ""}`}>
                  {table.columns.map((c, ci) => {
                    const value = valueOf(id, c, row[ci]);
                    const isFixed = table.issues.some((i) => i.row === id && i.column === c && fixed.includes(key(i.row, i.column)) && i.fixed !== undefined);
                    const on = selected?.row === id && selected.column === c;
                    return (
                      <td key={c} className="p-0.5">
                        <button
                          type="button"
                          disabled={gone || cleared}
                          onClick={() => (setSelected({ row: id, column: c }), setNote(null))}
                          aria-label={`${ui.row} ${id}, ${c}: ${value === null || value === "" ? "blank" : value}`}
                          className={`w-full rounded-md px-2.5 py-1.5 text-left font-mono text-[13px] ${on ? "bg-sun ring-2 ring-orange" : isFixed ? "bg-leaf-soft font-bold text-leaf" : "hover:bg-cyan-soft"}`}
                        >
                          {value === null || value === "" ? <span className="text-danger">—</span> : String(value)}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {selected && !cleared && (
        <div className="rounded-[20px] border-2 border-orange bg-white p-4">
          <p className="mb-2 text-sm font-bold">
            {ui.selected}: {ui.row} {selected.row} · <span className="font-mono">{selected.column}</span> — {ui.chooseAction}
          </p>
          <div className="flex flex-wrap gap-2">
            {CLEAN_ACTIONS.map((a) => (
              <button key={a} type="button" onClick={() => act(a)} className="rounded-xl border-2 border-line px-3 py-2 text-sm font-bold hover:border-teal hover:bg-cyan-soft">
                {ui.actions[a]}
              </button>
            ))}
          </div>
        </div>
      )}
      {note && <FeedbackPanel tone={note.tone} title={note.title}>{note.body}</FeedbackPanel>}
      {cleared && <FeedbackPanel tone="good" title={ui.cleanDone} />}
    </div>
  );
}
