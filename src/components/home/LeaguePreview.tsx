"use client";

import { useEffect, useState } from "react";

type CampusRow = { campus: string; points: number };

// Shows the top 3 campuses on the home page. Loads from /api/league.
export default function LeaguePreview({ emptyText, ptsLabel }: { emptyText: string; ptsLabel: string }) {
  const [rows, setRows] = useState<CampusRow[] | null>(null);

  useEffect(() => {
    fetch("/api/league")
      .then((response) => (response.ok ? response.json() : { campuses: [] }))
      .then((data) => setRows((data.campuses ?? []).slice(0, 3)))
      .catch(() => setRows([]));
  }, []);

  if (rows === null) {
    return (
      <div className="flex flex-col gap-2">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-12 animate-pulse rounded-xl bg-white/10" />
        ))}
      </div>
    );
  }

  if (rows.length === 0) {
    return <p className="rounded-xl bg-white/10 px-4 py-3 font-semibold text-cyan-soft">{emptyText}</p>;
  }

  return (
    <ol className="flex flex-col gap-2">
      {rows.map((row, index) => (
        <li key={row.campus} className="flex items-center justify-between gap-3 rounded-xl bg-white/10 px-4 py-3 font-semibold">
          <span className="truncate">
            <b className={index === 0 ? "text-sun" : ""}>{index + 1}</b>&nbsp;&nbsp;{row.campus}
          </span>
          <span className="shrink-0">
            {row.points} {ptsLabel}
          </span>
        </li>
      ))}
    </ol>
  );
}
