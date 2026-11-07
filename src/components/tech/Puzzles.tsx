"use client";

import { useState } from "react";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import Mascot from "@/components/brand/Mascot";
import { tr, type Locale } from "@/i18n/config";
import { cheers, oops } from "@/math/ui";
import { words, type ChoiceTask, type FillTask, type InputTask, type OrderTask, type SortTask, type SpotTask, type Task } from "@/tech";
import { getTechUI } from "@/tech/ui";
import { checkBoss } from "@/tech/check";
import { BitsPuzzle, CipherPuzzle, GatesPuzzle, QueryPuzzle, RobotPuzzle, SearchPuzzle, SwapPuzzle } from "./Labs";

type Props<T> = { locale: Locale; task: T; onSolved: (mistakes: number) => void };

const randomIndex = (n: number) => Math.floor(Math.random() * n);
const pickLine = (lines: string[]) => lines[randomIndex(lines.length)];
function shuffled<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Cikgu Kancil's reaction under a puzzle.
export function Feedback({ locale, ok, children }: { locale: Locale; ok: boolean; children?: React.ReactNode }) {
  const ui = getTechUI(locale);
  const [line] = useState(() => pickLine(ok ? cheers[locale] : oops[locale]));
  return (
    <div className={`flex gap-3 rounded-2xl p-4 ${ok ? "bg-leaf-soft" : "bg-orange-soft"}`} aria-live="polite">
      <Mascot size={56} mood={ok ? "wow" : "oops"} className="h-auto w-11 shrink-0" />
      <div className="min-w-0">
        <p className="font-display text-lg font-extrabold">
          {ok ? ui.correct : ui.notYet} <span className="font-sans text-base font-bold">{line}</span>
        </p>
        {children && <div className="mt-1 text-[15px] leading-relaxed">{children}</div>}
      </div>
    </div>
  );
}

export function ContinueButton({ locale, onClick }: { locale: Locale; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} autoFocus className="flex items-center justify-center gap-2 rounded-2xl bg-teal px-6 py-3.5 text-lg font-extrabold text-white hover:brightness-110">
      {getTechUI(locale).nextBtn} <ArrowRight size={20} />
    </button>
  );
}

export function CheckButton({ label, disabled, onClick }: { label: string; disabled?: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} className="rounded-2xl bg-orange px-6 py-3.5 text-lg font-extrabold text-white shadow-[0_4px_0_#C2410C] hover:brightness-105 disabled:opacity-50">
      {label}
    </button>
  );
}

// ─────────────── SPOT: tap every suspicious part ───────────────
const viewStyle: Record<SpotTask["view"], string> = {
  email: "bg-white text-ink border border-line",
  sms: "bg-[#E9F1EE] text-ink",
  url: "bg-white text-ink border border-line font-mono",
  page: "bg-white text-ink border border-line",
  log: "bg-[#0B1F24] text-[#A7F3D0] font-mono text-[13px] sm:text-sm",
  code: "bg-[#0B1F24] text-[#E2E8F0] font-mono text-[13px] sm:text-sm",
  table: "bg-white text-ink border border-line text-sm",
};

export function SpotPuzzle({ locale, task, onSolved }: Props<SpotTask>) {
  const ui = getTechUI(locale);
  const targets = task.lines.flatMap((line, r) => line.map((seg, c) => (seg.flag ? `${r}-${c}` : null))).filter(Boolean) as string[];
  const [picked, setPicked] = useState<string[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string[]>([]);
  const [tries, setTries] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const solved = found.length === targets.length;
  const revealed = tries >= 3;
  const dark = task.view === "log" || task.view === "code";

  function toggle(key: string) {
    if (solved || found.includes(key)) return;
    setWrong([]);
    setPicked(picked.includes(key) ? picked.filter((k) => k !== key) : [...picked, key]);
  }

  function check() {
    const hits = picked.filter((k) => targets.includes(k));
    const misses = picked.filter((k) => !targets.includes(k));
    const nowFound = Array.from(new Set([...found, ...hits]));
    setFound(nowFound);
    setWrong(misses);
    setPicked([]);
    if (nowFound.length < targets.length || misses.length > 0) {
      setTries(tries + 1);
      setMistakes(mistakes + misses.length + (nowFound.length < targets.length ? 1 : 0));
    }
  }

  const reasons = task.lines.flatMap((line, r) => line.map((seg, c) => ({ key: `${r}-${c}`, seg }))).filter(({ key, seg }) => seg.flag && (found.includes(key) || revealed));

  const cell = (seg: { text: string; flag?: unknown }, key: string) => {
    const isFound = found.includes(key) || (revealed && seg.flag);
    const isWrong = wrong.includes(key);
    const isPicked = picked.includes(key);
    const number = isFound ? reasons.findIndex((r) => r.key === key) + 1 : 0;
    return (
      <button
        key={key}
        type="button"
        onClick={() => toggle(key)}
        disabled={solved}
        className={`rounded px-0.5 text-left transition ${
          isFound
            ? "bg-leaf/25 outline outline-2 outline-leaf"
            : isWrong
              ? "bg-danger/20 outline outline-2 outline-danger"
              : isPicked
                ? "bg-sun/50 outline outline-2 outline-orange"
                : dark
                  ? "hover:bg-white/10"
                  : "hover:bg-sun/25"
        }`}
      >
        {seg.text || "∅"}
        {number > 0 && <sup className="ml-0.5 rounded bg-leaf px-1 text-[10px] font-bold text-white">{number}</sup>}
      </button>
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm font-semibold text-body">
        {ui.tapHint} <b className="text-ink">{found.length}/{targets.length} {ui.found}</b>
      </p>
      <div className={`overflow-x-auto rounded-2xl p-4 ${viewStyle[task.view]}`}>
        {task.header && <p className={`mb-3 border-b pb-2 font-bold ${dark ? "border-white/15 text-white" : "border-line"}`}>{task.header}</p>}
        {task.view === "table" ? (
          <table className="w-full border-collapse">
            <tbody>
              {task.lines.map((line, r) => (
                <tr key={r} className={r === 0 ? "bg-page font-bold" : "border-t border-line"}>
                  {line.map((seg, c) => (
                    <td key={c} className="whitespace-nowrap px-2 py-1.5">
                      {r === 0 ? seg.text : cell(seg, `${r}-${c}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="flex flex-col gap-1.5 leading-relaxed">
            {task.lines.map((line, r) => (
              <p key={r} className="whitespace-pre-wrap break-words">
                {line.map((seg, c) => cell(seg, `${r}-${c}`))}
              </p>
            ))}
          </div>
        )}
      </div>

      {reasons.length > 0 && (
        <ol className="flex flex-col gap-1.5 rounded-2xl bg-leaf-soft p-4 text-[15px]">
          {reasons.map(({ key, seg }, i) => (
            <li key={key} className="flex gap-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-leaf text-[11px] font-bold text-white">{i + 1}</span>
              {seg.flag && tr(seg.flag, locale)}
            </li>
          ))}
        </ol>
      )}

      {solved || revealed ? (
        <>
          <Feedback locale={locale} ok={solved} />
          <ContinueButton locale={locale} onClick={() => onSolved(mistakes)} />
        </>
      ) : (
        <>
          {wrong.length > 0 && <Feedback locale={locale} ok={false}>{tr({ en: "The red part looks normal. Keep hunting!", ms: "Bahagian merah nampak biasa. Teruskan mencari!", zh: "红色部分看起来正常，继续找！" }, locale)}</Feedback>}
          {wrong.length === 0 && tries > 0 && found.length < targets.length && <Feedback locale={locale} ok={false}>{tr({ en: "Good — but there are still more. Look at senders, links, files and urgent words.", ms: "Bagus — tetapi masih ada lagi. Lihat pengirim, pautan, fail dan perkataan mendesak.", zh: "不错——但还有。看看发件人、链接、文件和催促的字眼。" }, locale)}</Feedback>}
          <CheckButton label={ui.checkBtn} disabled={picked.length === 0} onClick={check} />
        </>
      )}
    </div>
  );
}

// ─────────────── SORT: put each card in a bucket ───────────────
export function SortPuzzle({ locale, task, onSolved }: Props<SortTask>) {
  const ui = getTechUI(locale);
  const [order] = useState(() => shuffled(task.items.map((_, i) => i)));
  const [place, setPlace] = useState<Record<number, string>>({});
  const [selected, setSelected] = useState<number | null>(null);
  const [wrong, setWrong] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [solved, setSolved] = useState(false);
  const pool = order.filter((i) => !place[i]);

  function drop(bucket: string) {
    if (selected === null || solved) return;
    setPlace({ ...place, [selected]: bucket });
    setSelected(null);
    setWrong([]);
  }

  function check() {
    const bad = task.items.map((item, i) => (place[i] !== item.bucket ? i : -1)).filter((i) => i >= 0);
    if (bad.length === 0) return setSolved(true);
    setWrong(bad);
    setMistakes(mistakes + bad.length);
  }

  function sendBackWrong() {
    const next = { ...place };
    wrong.forEach((i) => delete next[i]);
    setPlace(next);
    setWrong([]);
  }

  const card = (i: number) => {
    const item = task.items[i];
    const isWrong = wrong.includes(i);
    return (
      <button
        key={i}
        type="button"
        onClick={() => {
          if (solved) return;
          if (place[i]) {
            const next = { ...place };
            delete next[i];
            setPlace(next);
            setWrong([]);
          } else setSelected(selected === i ? null : i);
        }}
        className={`rounded-xl border-2 px-3 py-2 text-left text-sm font-semibold transition ${
          solved ? "border-leaf bg-leaf-soft" : isWrong ? "border-danger bg-danger-soft" : selected === i ? "border-orange bg-orange-soft" : "border-line bg-white hover:border-cyan"
        }`}
      >
        <span className={typeof item.text === "string" ? "font-mono" : ""}>{words(item.text, locale)}</span>
        {(solved || isWrong) && item.why && <span className="mt-1 block text-xs font-normal text-body">{tr(item.why, locale)}</span>}
      </button>
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm font-semibold text-body">{ui.sortHint}</p>
      {pool.length > 0 && <div className="flex flex-wrap gap-2 rounded-2xl bg-page p-3">{pool.map(card)}</div>}
      <div className={`grid gap-3 ${task.buckets.length > 3 ? "sm:grid-cols-2" : task.buckets.length === 3 ? "sm:grid-cols-3" : "grid-cols-2"}`}>
        {task.buckets.map((bucket) => (
          <div
            key={bucket.id}
            role="button"
            tabIndex={0}
            onClick={() => drop(bucket.id)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && drop(bucket.id)}
            className={`flex min-h-28 flex-col gap-2 rounded-2xl border-2 border-dashed p-3 transition ${selected !== null ? "cursor-pointer border-orange bg-orange-soft/40" : "border-line bg-white"}`}
          >
            <p className="font-display font-extrabold">{tr(bucket.label, locale)}</p>
            {order.filter((i) => place[i] === bucket.id).map(card)}
          </div>
        ))}
      </div>
      {solved ? (
        <>
          <Feedback locale={locale} ok />
          <ContinueButton locale={locale} onClick={() => onSolved(mistakes)} />
        </>
      ) : wrong.length > 0 ? (
        <>
          <Feedback locale={locale} ok={false}>
            {tr({ en: "Red cards are in the wrong box — read why, then move them.", ms: "Kad merah dalam kotak salah — baca sebabnya, kemudian alihkan.", zh: "红色卡片放错了——看看原因再移动。" }, locale)}
          </Feedback>
          <button type="button" onClick={sendBackWrong} className="flex items-center justify-center gap-2 rounded-2xl border-2 border-line bg-white px-5 py-3 font-extrabold">
            <RotateCcw size={18} /> {ui.retry}
          </button>
        </>
      ) : (
        <CheckButton label={pool.length ? ui.allPlaced : ui.checkBtn} disabled={pool.length > 0} onClick={check} />
      )}
    </div>
  );
}

// ─────────────── ORDER: tap steps in sequence ───────────────
export function OrderPuzzle({ locale, task, onSolved }: Props<OrderTask>) {
  const ui = getTechUI(locale);
  const [shown] = useState(() => shuffled(task.steps.map((_, i) => i)));
  const [seq, setSeq] = useState<number[]>([]);
  const [result, setResult] = useState<"ok" | "bad" | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const firstWrong = seq.findIndex((step, pos) => step !== pos);

  function check() {
    if (seq.every((step, pos) => step === pos)) setResult("ok");
    else {
      setResult("bad");
      setMistakes(mistakes + 1);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm font-semibold text-body">{ui.orderHint}</p>
      <ol className="flex flex-col gap-2">
        {seq.map((step, pos) => (
          <li key={step}>
            <button
              type="button"
              disabled={result === "ok"}
              onClick={() => {
                setSeq(seq.filter((s) => s !== step));
                setResult(null);
              }}
              className={`flex w-full items-center gap-3 rounded-xl border-2 px-3 py-2.5 text-left text-[15px] font-semibold ${
                result === "ok" ? "border-leaf bg-leaf-soft" : result === "bad" && pos === firstWrong ? "border-danger bg-danger-soft" : "border-teal bg-white"
              }`}
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal text-sm font-extrabold text-white">{pos + 1}</span>
              {tr(task.steps[step], locale)}
            </button>
          </li>
        ))}
      </ol>
      {seq.length < task.steps.length && (
        <div className="flex flex-col gap-2 rounded-2xl bg-page p-3">
          {shown
            .filter((i) => !seq.includes(i))
            .map((i) => (
              <button key={i} type="button" onClick={() => setSeq([...seq, i])} className="rounded-xl border-2 border-line bg-white px-3 py-2.5 text-left text-[15px] font-semibold hover:border-cyan">
                {tr(task.steps[i], locale)}
              </button>
            ))}
        </div>
      )}
      {result === "ok" ? (
        <>
          <Feedback locale={locale} ok>{task.why && tr(task.why, locale)}</Feedback>
          <ContinueButton locale={locale} onClick={() => onSolved(mistakes)} />
        </>
      ) : (
        <>
          {result === "bad" && (
            <Feedback locale={locale} ok={false}>
              {tr({ en: `Step ${firstWrong + 1} is in the wrong place. Tap it to take it out and try again.`, ms: `Langkah ${firstWrong + 1} di tempat yang salah. Tekan untuk keluarkan dan cuba lagi.`, zh: `第 ${firstWrong + 1} 步放错了位置。点它移除后再试。` }, locale)}
            </Feedback>
          )}
          <CheckButton label={ui.checkBtn} disabled={seq.length < task.steps.length} onClick={check} />
        </>
      )}
    </div>
  );
}

// ─────────────── FILL: complete code / queries / rules ───────────────
export function FillPuzzle({ locale, task, onSolved }: Props<FillTask>) {
  const ui = getTechUI(locale);
  const blanks = task.lines.flatMap((line, r) => line.map((part, c) => (typeof part === "string" ? null : { key: `${r}-${c}`, part }))).filter(Boolean) as { key: string; part: { options: string[]; answer: string } }[];
  const [values, setValues] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const wrongKeys = blanks.filter((b) => values[b.key] !== b.part.answer).map((b) => b.key);
  const solved = checked && wrongKeys.length === 0;
  const complete = blanks.every((b) => values[b.key]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm font-semibold text-body">{ui.fillHint}</p>
      <div className="overflow-x-auto rounded-2xl bg-[#0B1F24] p-4 font-mono text-[13px] leading-loose text-[#E2E8F0] sm:text-sm">
        {task.lines.map((line, r) => (
          <div key={r} className="whitespace-pre">
            {line.map((part, c) => {
              if (typeof part === "string") return <span key={c}>{part}</span>;
              const key = `${r}-${c}`;
              const bad = checked && values[key] !== part.answer;
              return (
                <select
                  key={c}
                  value={values[key] ?? ""}
                  disabled={solved}
                  onChange={(e) => {
                    setValues({ ...values, [key]: e.target.value });
                    setChecked(false);
                  }}
                  aria-label={`${ui.step} ${blanks.findIndex((b) => b.key === key) + 1}`}
                  className={`mx-0.5 rounded-md border-2 px-1.5 py-0.5 font-mono font-bold text-ink ${solved ? "border-leaf bg-leaf-soft" : bad ? "border-danger bg-danger-soft" : "border-sun bg-[#FFF8DC]"}`}
                >
                  <option value="" disabled>
                    ▾ ?
                  </option>
                  {part.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              );
            })}
          </div>
        ))}
      </div>
      {solved ? (
        <>
          <Feedback locale={locale} ok>{task.why && tr(task.why, locale)}</Feedback>
          <ContinueButton locale={locale} onClick={() => onSolved(mistakes)} />
        </>
      ) : (
        <>
          {checked && <Feedback locale={locale} ok={false}>{tr({ en: `${wrongKeys.length} blank(s) in red need another look.`, ms: `${wrongKeys.length} tempat kosong merah perlu disemak semula.`, zh: `有 ${wrongKeys.length} 个红色空格要再看看。` }, locale)}</Feedback>}
          <CheckButton
            label={ui.checkBtn}
            disabled={!complete}
            onClick={() => {
              setChecked(true);
              if (wrongKeys.length > 0) setMistakes(mistakes + wrongKeys.length);
            }}
          />
        </>
      )}
    </div>
  );
}

// ─────────────── CHOICE & INPUT (practice versions with instant feedback) ───────────────
export function ChoicePuzzle({ locale, task, onSolved }: Props<ChoiceTask>) {
  const [tried, setTried] = useState<number[]>([]);
  const solved = tried.includes(task.answer);
  return (
    <div className="flex flex-col gap-3">
      <p className="font-display text-xl font-extrabold leading-snug">{tr(task.prompt, locale)}</p>
      {task.code && <pre className="overflow-x-auto rounded-2xl bg-[#0B1F24] p-4 font-mono text-sm text-[#E2E8F0]">{task.code}</pre>}
      {task.options.map((option, i) => {
        const was = tried.includes(i);
        return (
          <button
            key={i}
            type="button"
            disabled={solved || was}
            onClick={() => setTried([...tried, i])}
            className={`flex items-center justify-between gap-2 rounded-2xl border-2 px-4 py-3 text-left font-semibold ${was ? (i === task.answer ? "border-leaf bg-leaf-soft" : "border-danger bg-danger-soft") : "border-line bg-white hover:border-cyan"}`}
          >
            {words(option, locale)}
            {was && (i === task.answer ? <Check size={18} className="text-leaf" /> : <X size={18} className="text-danger" />)}
          </button>
        );
      })}
      {solved && (
        <>
          <Feedback locale={locale} ok>{tr(task.why, locale)}</Feedback>
          <ContinueButton locale={locale} onClick={() => onSolved(tried.length - 1)} />
        </>
      )}
      {!solved && tried.length > 0 && <Feedback locale={locale} ok={false} />}
    </div>
  );
}

export function InputPuzzle({ locale, task, onSolved }: Props<InputTask>) {
  const ui = getTechUI(locale);
  const [value, setValue] = useState("");
  const [wrongs, setWrongs] = useState(0);
  const [solved, setSolved] = useState(false);
  const revealed = wrongs >= 2;
  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        if (!value.trim() || solved) return;
        if (checkBoss(task, value)) setSolved(true);
        else setWrongs(wrongs + 1);
      }}
    >
      <p className="font-display text-xl font-extrabold leading-snug">{tr(task.prompt, locale)}</p>
      {task.code && <pre className="overflow-x-auto rounded-2xl bg-[#0B1F24] p-4 font-mono text-sm text-[#E2E8F0]">{task.code}</pre>}
      <div className="flex items-center gap-2">
        <input value={value} onChange={(e) => setValue(e.target.value)} disabled={solved} aria-label={ui.typeAnswer} placeholder={ui.typeAnswer} inputMode="decimal" className="min-w-0 flex-1 rounded-2xl border-2 border-line bg-white px-4 py-3 font-display text-xl font-bold outline-none focus:border-cyan" />
        {task.unit && <span className="font-bold text-body">{task.unit}</span>}
      </div>
      {solved || revealed ? (
        <>
          <Feedback locale={locale} ok={solved}>
            {!solved && (
              <b>
                {ui.rightAnswer}: {task.answer}
                {task.unit ?? ""}.{" "}
              </b>
            )}
            {tr(task.why, locale)}
          </Feedback>
          <ContinueButton locale={locale} onClick={() => onSolved(wrongs)} />
        </>
      ) : (
        <>
          {wrongs > 0 && <Feedback locale={locale} ok={false} />}
          <button type="submit" disabled={!value.trim()} className="rounded-2xl bg-orange px-6 py-3.5 text-lg font-extrabold text-white shadow-[0_4px_0_#C2410C] hover:brightness-105 disabled:opacity-50">
            {ui.checkBtn}
          </button>
        </>
      )}
    </form>
  );
}

export function TaskView({ locale, task, onSolved }: Props<Task>) {
  switch (task.kind) {
    case "spot":
      return <SpotPuzzle locale={locale} task={task} onSolved={onSolved} />;
    case "sort":
      return <SortPuzzle locale={locale} task={task} onSolved={onSolved} />;
    case "order":
      return <OrderPuzzle locale={locale} task={task} onSolved={onSolved} />;
    case "fill":
      return <FillPuzzle locale={locale} task={task} onSolved={onSolved} />;
    case "choice":
      return <ChoicePuzzle locale={locale} task={task} onSolved={onSolved} />;
    case "input":
      return <InputPuzzle locale={locale} task={task} onSolved={onSolved} />;
    case "robot":
      return <RobotPuzzle locale={locale} task={task} onSolved={onSolved} />;
    case "bits":
      return <BitsPuzzle locale={locale} task={task} onSolved={onSolved} />;
    case "gates":
      return <GatesPuzzle locale={locale} task={task} onSolved={onSolved} />;
    case "swap":
      return <SwapPuzzle locale={locale} task={task} onSolved={onSolved} />;
    case "search":
      return <SearchPuzzle locale={locale} task={task} onSolved={onSolved} />;
    case "cipher":
      return <CipherPuzzle locale={locale} task={task} onSolved={onSolved} />;
    case "query":
      return <QueryPuzzle locale={locale} task={task} onSolved={onSolved} />;
  }
}
