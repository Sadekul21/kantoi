"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, Clock, Loader2, Send, XCircle } from "lucide-react";
import { toast } from "sonner";
import Mascot from "@/components/brand/Mascot";
import { scenarios, type ScenarioId } from "@/data/scenarios";
import { todayKey } from "@/data/quick";
import { tr, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { POINTS } from "@/lib/scoring";
import { addCount, recordResult } from "@/lib/progress";
import { celebrate } from "@/lib/celebrate";

type ChatMessage = { from: "scammer" | "player"; text: string };
type Review = { won: boolean; summary: string; goodMoves: string[]; mistakes: string[]; saved?: boolean };

const GAME_SECONDS = 300;
const MAX_PLAYER_TURNS = 6;

// Boss level: a live chat with a Gemini-powered pretend scammer.
export default function BossChat({ locale, suggested }: { locale: Locale; suggested?: ScenarioId }) {
  const ui = getUI(locale);
  const [scenario, setScenario] = useState<ScenarioId | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [pressure, setPressure] = useState(30);
  const [secondsLeft, setSecondsLeft] = useState(GAME_SECONDS);
  const [review, setReview] = useState<Review | null>(null);
  const [failed, setFailed] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const playing = scenario !== null && review === null;

  // Keep the newest message in view.
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, loading]);

  // Count down while the chat is running. When time is up, judge the chat.
  useEffect(() => {
    if (!playing || messages.length === 0) return;
    if (secondsLeft <= 0) {
      handleEnd();
      return;
    }
    const timer = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, secondsLeft, messages.length]);

  async function callApi(mode: "chat" | "judge", history: ChatMessage[], pickedScenario: ScenarioId) {
    const response = await fetch("/api/scammer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ locale, scenario: pickedScenario, mode, messages: history }),
    });
    if (!response.ok) throw new Error("AI unavailable");
    return response.json();
  }

  async function handleStart(id: ScenarioId) {
    setScenario(id);
    setMessages([]);
    setReview(null);
    setFailed(false);
    setSecondsLeft(GAME_SECONDS);
    setLoading(true);
    try {
      const data = await callApi("chat", [], id);
      setMessages([{ from: "scammer", text: data.reply }]);
      setPressure(data.pressure);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  async function finishGame(history: ChatMessage[]) {
    if (!scenario) return;
    setLoading(true);
    try {
      const data: Review = await callApi("judge", history, scenario);
      setReview(data);
      if (data.won) {
        celebrate();
        addCount("bossWins");
        recordResult(`boss:${todayKey()}`, true, POINTS.boss);
        if (data.saved) toast.success(ui.common.savedToCampus);
      }
    } catch {
      toast.error(ui.chat.unavailable);
    } finally {
      setLoading(false);
    }
  }

  async function handleSend(event: React.FormEvent) {
    event.preventDefault();
    const text = input.trim();
    if (!text || loading || !scenario) return;

    const history: ChatMessage[] = [...messages, { from: "player", text }];
    setMessages(history);
    setInput("");

    const playerTurns = history.filter((message) => message.from === "player").length;
    if (playerTurns >= MAX_PLAYER_TURNS) {
      await finishGame(history);
      return;
    }

    setLoading(true);
    try {
      const data = await callApi("chat", history, scenario);
      const next: ChatMessage[] = [...history, { from: "scammer", text: data.reply }];
      setMessages(next);
      setPressure(data.pressure);
      if (data.playerGaveIn) {
        setLoading(false);
        await finishGame(next);
        return;
      }
    } catch {
      toast.error(ui.chat.unavailable);
    } finally {
      setLoading(false);
    }
  }

  function handleEnd() {
    if (messages.length > 0 && !loading) finishGame(messages);
  }

  // 1. Pick a scenario
  if (!scenario) {
    return (
      <div className="flex flex-col gap-5">
        <p className="rounded-2xl bg-orange-soft px-4 py-3 text-sm font-semibold text-[#9A3412]">⚠️ {ui.chat.noReal}</p>
        <h2 className="font-display text-xl font-extrabold">{ui.chat.pickScenario}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {[...scenarios].sort((x, y) => Number(y.id === suggested) - Number(x.id === suggested)).map((item) => (
            <button
              key={item.id}
              onClick={() => handleStart(item.id)}
              className={`flex flex-col gap-1 rounded-2xl border bg-white p-5 text-left transition hover:-translate-y-0.5 hover:border-orange-dark hover:shadow-lg ${
                item.id === suggested ? "border-2 border-orange-dark sm:col-span-2" : "border-line"
              }`}
            >
              {item.id === suggested && <span className="self-start rounded-md bg-orange px-2 py-0.5 text-xs font-extrabold text-white">★</span>}
              <span className="font-extrabold">{tr(item.title, locale)}</span>
              <span className="text-sm text-body">{tr(item.description, locale)}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="font-extrabold">{tr(scenarios.find((item) => item.id === scenario)!.title, locale)}</span>
          <span className="flex items-center gap-1.5 font-bold tabular-nums text-cyan" aria-label={ui.chat.timeLeft}>
            <Clock size={16} /> {minutes}:{seconds}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-20 text-xs font-bold uppercase text-muted">{ui.chat.pressure}</span>
          <div className="h-2 flex-1 rounded-full bg-line">
            <div className="h-2 rounded-full bg-orange-dark transition-all duration-700" style={{ width: `${pressure}%` }} />
          </div>
        </div>
        <p className="text-sm text-body">{ui.chat.goal}</p>
      </div>

      {/* Chat */}
      <div className="flex max-h-[460px] min-h-[300px] flex-col gap-2.5 overflow-y-auto rounded-3xl bg-[#F0F2F5] p-4">
        {failed && <p className="m-auto text-center font-semibold text-danger">{ui.chat.unavailable}</p>}
        {messages.map((message, index) => (
          <div
            key={index}
            className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed ${
              message.from === "scammer" ? "self-start rounded-tl-sm bg-white" : "self-end rounded-tr-sm bg-teal text-white"
            }`}
          >
            {message.text}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 self-start rounded-2xl bg-white px-4 py-2.5 text-muted">
            <Loader2 size={16} className="animate-spin" /> …
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {review ? (
        <div className={`flex flex-col gap-3 rounded-3xl border p-5 ${review.won ? "border-[#ABEFC6] bg-leaf-soft" : "border-[#FECDCA] bg-danger-soft"}`}>
          <div className="flex items-center gap-4">
            <Mascot size={100} mood={review.won ? "wow" : "oops"} className="h-auto w-[80px] shrink-0" />
            <div>
              <p className={`flex items-center gap-2 font-display text-2xl font-extrabold ${review.won ? "text-leaf" : "text-danger"}`}>
                {review.won ? <CheckCircle2 /> : <XCircle />}
                {review.won ? `${ui.chat.won} +${POINTS.boss} IQ` : ui.chat.lost}
              </p>
              <p className="mt-1">{review.summary}</p>
            </div>
          </div>
          {review.goodMoves.length > 0 && (
            <ul className="flex flex-col gap-1.5">
              {review.goodMoves.map((move, index) => (
                <li key={index} className="flex gap-2 text-[15px]">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-leaf" /> {move}
                </li>
              ))}
            </ul>
          )}
          {review.mistakes.length > 0 && (
            <ul className="flex flex-col gap-1.5">
              {review.mistakes.map((mistake, index) => (
                <li key={index} className="flex gap-2 text-[15px]">
                  <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[#B54708]" /> {mistake}
                </li>
              ))}
            </ul>
          )}
          <div className="flex flex-wrap gap-3">
            <button onClick={() => setScenario(null)} className="rounded-xl bg-cyan px-5 py-3 font-bold text-white">
              {ui.common.playAgain}
            </button>
            <Link href={`/${locale}`} className="rounded-xl border-2 border-line bg-white px-5 py-2.5 font-bold">
              {ui.common.backHome}
            </Link>
          </div>
        </div>
      ) : (
        <>
          <form onSubmit={handleSend} className="flex gap-2">
            <label htmlFor="chat-input" className="sr-only">
              {ui.chat.placeholder}
            </label>
            <input
              id="chat-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={500}
              placeholder={ui.chat.placeholder}
              disabled={loading || failed}
              className="min-w-0 flex-1 rounded-xl border border-[#C5D2CD] bg-white px-4 py-3.5 outline-none focus:border-cyan focus:ring-2 focus:ring-cyan-soft"
            />
            <button
              type="submit"
              disabled={loading || failed || !input.trim()}
              aria-label={ui.chat.send}
              className="flex w-14 items-center justify-center rounded-xl bg-orange text-white disabled:opacity-50"
            >
              <Send size={20} />
            </button>
          </form>
          <button
            onClick={handleEnd}
            disabled={loading || messages.length < 2}
            className="self-center text-sm font-bold text-cyan underline underline-offset-4 disabled:opacity-40"
          >
            {ui.chat.endChat}
          </button>
        </>
      )}
    </div>
  );
}
