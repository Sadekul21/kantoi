"use client";

import { useId, useMemo, useState } from "react";
import { Check, Search } from "lucide-react";
import { campusGroups } from "@/data/campuses";
import type { Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";

// Search box for schools, colleges and universities.
// If the school isn't listed, the player can use the name they typed.
export default function CampusPicker({ locale, value, onChange }: { locale: Locale; value: string; onChange: (value: string) => void }) {
  const ui = getUI(locale).league;
  const listId = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const q = query.trim().toLowerCase();
  const groups = useMemo(
    () =>
      campusGroups
        .map((group) => ({ ...group, items: q ? group.items.filter((item) => item.toLowerCase().includes(q)) : group.items }))
        .filter((group) => group.items.length > 0),
    [q],
  );
  const exact = campusGroups.some((g) => g.items.some((item) => item.toLowerCase() === q));
  const custom = query.replace(/\s+/g, " ").trim();

  function choose(name: string) {
    onChange(name);
    setQuery("");
    setOpen(false);
  }

  return (
    <div className="relative min-w-0 flex-1">
      <label className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-ink">
        <Search size={18} className="shrink-0 text-muted" aria-hidden="true" />
        <input
          value={open ? query : query || value}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => window.setTimeout(() => setOpen(false), 150)}
          placeholder={value || ui.searchCampus}
          aria-label={ui.pickCampus}
          aria-expanded={open}
          aria-controls={listId}
          role="combobox"
          className="w-full min-w-0 bg-transparent font-semibold outline-none placeholder:text-muted"
        />
      </label>

      {open && (
        <div id={listId} role="listbox" className="absolute left-0 right-0 top-full z-20 mt-2 max-h-80 overflow-y-auto rounded-2xl border border-line bg-white p-2 text-ink shadow-xl">
          {custom.length >= 3 && !exact && (
            <button
              type="button"
              role="option"
              aria-selected={false}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(custom)}
              className="mb-1 w-full rounded-xl bg-orange-soft px-3 py-2.5 text-left text-sm font-bold text-[#9A3412] hover:brightness-95"
            >
              {ui.useCustom} “{custom}”
            </button>
          )}
          {groups.map((group) => (
            <div key={group.id} className="mb-1">
              <p className="px-3 pb-1 pt-2 text-[11px] font-extrabold uppercase tracking-wide text-muted">{ui.groups[group.id]}</p>
              {group.items.map((item) => (
                <button
                  key={item}
                  type="button"
                  role="option"
                  aria-selected={item === value}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => choose(item)}
                  className="flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm font-semibold hover:bg-page"
                >
                  {item}
                  {item === value && <Check size={16} className="shrink-0 text-leaf" />}
                </button>
              ))}
            </div>
          ))}
          {groups.length === 0 && custom.length < 3 && <p className="px-3 py-2 text-sm text-muted">{ui.customHint}</p>}
          <p className="border-t border-line px-3 pt-2 text-xs text-muted">{ui.customHint}</p>
        </div>
      )}
    </div>
  );
}
