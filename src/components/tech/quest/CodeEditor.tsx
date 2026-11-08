"use client";

import { forwardRef } from "react";

const KW = "let|const|var|function|if|elif|else|while|for|in|not|and|or|pass|return|break|continue|true|false|null|True|False";
const TOKEN = new RegExp(`(\\/\\/.*$|#.*$)|("(?:[^"\\\\]|\\\\.)*"?|'(?:[^'\\\\]|\\\\.)*'?)|(\\b\\d+(?:\\.\\d+)?\\b)|(\\b(?:${KW})\\b)|(\\b(?:hero|firewall|packet)\\b)|(\\.[A-Za-z_]\\w*)`, "g");

// Colour one line of code (comments, strings, numbers, keywords, hero, methods).
function Highlight({ line }: { line: string }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of line.matchAll(TOKEN)) {
    const i = m.index ?? 0;
    if (i > last) out.push(line.slice(last, i));
    const cls = m[1] ? "text-[#8B949E] italic" : m[2] ? "text-[#7EE787]" : m[3] ? "text-[#FFA657]" : m[4] ? "text-[#FF7B72] font-bold" : m[5] ? "text-[#79C0FF] font-bold" : "text-[#D2A8FF]";
    out.push(
      <span key={i} className={cls}>
        {m[0]}
      </span>,
    );
    last = i + m[0].length;
  }
  if (last < line.length) out.push(line.slice(last));
  return <>{out}</>;
}

type Props = { value: string; onChange: (v: string) => void; activeLine?: number; errorLine?: number; readOnly?: boolean; label: string };

// A real-feeling code editor: line numbers, syntax colours, Tab to indent, current/error line marks.
const CodeEditor = forwardRef<HTMLTextAreaElement, Props>(function CodeEditor({ value, onChange, activeLine, errorLine, readOnly, label }, ref) {
  const lines = value.split("\n");
  const rows = Math.max(lines.length + 1, 12);
  const widest = Math.max(...lines.map((l) => l.length), 20);
  return (
    <div className="flex max-h-[420px] min-h-[300px] overflow-auto bg-[#0D1117] font-mono text-[14px] leading-[22px]">
      <div className="sticky left-0 z-10 select-none bg-[#0D1117] py-3 pl-2 pr-3 text-right text-[#6E7681]" aria-hidden="true">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className={`rounded px-1 ${activeLine === i + 1 ? "bg-[#FFD23F] text-[#0D1117]" : errorLine === i + 1 ? "bg-[#F85149] text-white" : ""}`}>
            {i + 1}
          </div>
        ))}
      </div>
      <div className="relative flex-1" style={{ minWidth: `${widest + 4}ch` }}>
        <pre className="pointer-events-none absolute inset-0 m-0 whitespace-pre py-3 pr-4 text-[#E6EDF3]" aria-hidden="true">
          {Array.from({ length: rows }, (_, i) => (
            <div key={i} className={activeLine === i + 1 ? "bg-[#FFD23F]/15" : errorLine === i + 1 ? "bg-[#F85149]/20" : ""}>
              <Highlight line={lines[i] ?? ""} />
              {"​"}
            </div>
          ))}
        </pre>
        <textarea
          ref={ref}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          readOnly={readOnly}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          wrap="off"
          aria-label={label}
          rows={rows}
          className="relative block w-full resize-none overflow-hidden whitespace-pre bg-transparent py-3 pr-4 text-transparent caret-[#FFD23F] outline-none selection:bg-[#264F78] selection:text-transparent"
          onKeyDown={(e) => {
            if (e.key === "Tab") {
              e.preventDefault();
              const el = e.currentTarget;
              const s = el.selectionStart;
              onChange(value.slice(0, s) + "  " + value.slice(el.selectionEnd));
              requestAnimationFrame(() => el.setSelectionRange(s + 2, s + 2));
            }
            if (e.key === "Enter") {
              // keep the indentation of the current line
              e.preventDefault();
              const el = e.currentTarget;
              const s = el.selectionStart;
              const lineStart = value.lastIndexOf("\n", s - 1) + 1;
              const indent = value.slice(lineStart, s).match(/^\s*/)?.[0] ?? "";
              const extra = value.slice(lineStart, s).trimEnd().endsWith("{") ? "  " : "";
              const insert = "\n" + indent + extra;
              onChange(value.slice(0, s) + insert + value.slice(el.selectionEnd));
              requestAnimationFrame(() => el.setSelectionRange(s + insert.length, s + insert.length));
            }
          }}
        />
      </div>
    </div>
  );
});

export default CodeEditor;
