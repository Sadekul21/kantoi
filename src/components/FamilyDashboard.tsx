"use client";

import { useEffect, useState } from "react";
import { Copy, Loader2, MessageCircle, Plus, Send, Share2 } from "lucide-react";
import { toast } from "sonner";
import SignInPrompt from "@/components/SignInPrompt";
import type { Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { authClient } from "@/lib/auth-client";
import { addCount } from "@/lib/progress";

type Challenge = {
  id: string;
  createdAt: string;
  results: { name: string; score: number; total: number; at: string }[];
};

// The owner's view: create a challenge, share it, see family results.
export default function FamilyDashboard({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const { data: session, isPending } = authClient.useSession();
  const [challenges, setChallenges] = useState<Challenge[] | null>(null);
  const [creating, setCreating] = useState(false);

  const [reloadKey, setReloadKey] = useState(0);

  // Load this player's challenges (again after creating a new one).
  useEffect(() => {
    if (!session) return;
    let cancelled = false;
    fetch("/api/family", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : { challenges: [] }))
      .then((json) => {
        if (!cancelled) setChallenges(json.challenges);
      })
      .catch(() => {
        if (!cancelled) setChallenges([]);
      });
    return () => {
      cancelled = true;
    };
  }, [session, reloadKey]);

  async function handleCreate() {
    setCreating(true);
    const response = await fetch("/api/family", { method: "POST" });
    setCreating(false);
    if (!response.ok) {
      toast.error(ui.common.error);
      return;
    }
    addCount("familyCreated");
    setReloadKey(reloadKey + 1);
  }

  function shareLink(id: string) {
    return `${window.location.origin}/${locale}/family/${id}`;
  }

  async function handleCopy(id: string) {
    await navigator.clipboard.writeText(shareLink(id));
    toast.success(ui.common.copied);
  }

  // Share links are real <a> tags (not window.open), so phones open the WhatsApp /
  // Telegram app directly and pop-up blockers don't stop them.
  // The challenge link goes on its own line so chat apps make it tappable.
  const whatsappHref = (id: string) => `https://api.whatsapp.com/send?text=${encodeURIComponent(`${ui.family.shareText}\n${shareLink(id)}`)}`;
  const telegramHref = (id: string) => `https://t.me/share/url?url=${encodeURIComponent(shareLink(id))}&text=${encodeURIComponent(ui.family.shareText)}`;

  // Phones have a built-in share sheet (WhatsApp, Telegram, Messenger, SMS…).
  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";
  async function handleShare(id: string) {
    try {
      await navigator.share({ title: "KANTOI!", text: ui.family.shareText, url: shareLink(id) });
    } catch {
      // The person closed the share sheet — nothing to do.
    }
  }

  // Links from localhost only work on this computer (phones can't open them).
  const onLocalhost = typeof window !== "undefined" && ["localhost", "127.0.0.1"].includes(window.location.hostname);

  if (isPending) return <div className="h-64 animate-pulse rounded-3xl bg-white" />;
  if (!session) return <SignInPrompt message={ui.family.signInPrompt} buttonLabel={ui.nav.signIn} />;

  return (
    <div className="flex flex-col gap-5">
      <button
        onClick={handleCreate}
        disabled={creating}
        className="flex items-center justify-center gap-2 self-start rounded-xl bg-berry px-6 py-3.5 font-extrabold text-white disabled:opacity-60"
      >
        {creating ? <Loader2 size={18} className="animate-spin" /> : <Plus size={18} />}
        {ui.family.create}
      </button>

      {onLocalhost && <p className="rounded-2xl bg-sun/40 px-4 py-3 text-sm font-semibold">ℹ️ {ui.family.localNote}</p>}

      <h2 className="font-display text-xl font-extrabold">{ui.family.yourChallenges}</h2>

      {challenges === null ? (
        <div className="h-40 animate-pulse rounded-3xl bg-white" />
      ) : challenges.length === 0 ? (
        <p className="rounded-3xl border border-line bg-white p-6 text-body">{ui.home.familyText}</p>
      ) : (
        challenges.map((challenge) => (
          <div key={challenge.id} className="flex flex-col gap-4 rounded-3xl border border-line bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <code className="rounded-lg bg-page px-3 py-1.5 text-sm font-bold">{challenge.id}</code>
              <div className="flex flex-wrap gap-2">
                <a href={whatsappHref(challenge.id)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-xl bg-leaf px-4 py-2.5 text-sm font-bold text-white">
                  <MessageCircle size={16} /> {ui.family.whatsapp}
                </a>
                <a href={telegramHref(challenge.id)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-xl bg-cyan px-4 py-2.5 text-sm font-bold text-white">
                  <Send size={16} /> {ui.family.telegram}
                </a>
                {canShare && (
                  <button onClick={() => handleShare(challenge.id)} aria-label={ui.family.share} className="flex items-center gap-2 rounded-xl border-2 border-line px-3 py-2 text-sm font-bold">
                    <Share2 size={16} /> {ui.family.share}
                  </button>
                )}
                <button onClick={() => handleCopy(challenge.id)} aria-label={ui.family.copy} className="rounded-xl border-2 border-line px-3 py-2">
                  <Copy size={16} />
                </button>
              </div>
            </div>
            <div>
              <p className="mb-2 text-sm font-bold text-body">{ui.family.results}</p>
              {challenge.results.length === 0 ? (
                <p className="text-sm text-muted">{ui.family.notPlayed}</p>
              ) : (
                <ul className="flex flex-col gap-2">
                  {[...challenge.results].reverse().map((result, index) => (
                    <li key={index} className="flex items-center justify-between rounded-xl bg-page px-4 py-3">
                      <span className="font-semibold">{result.name}</span>
                      <span className={`font-bold ${result.score >= 4 ? "text-leaf" : "text-[#9A3412]"}`}>
                        {result.score >= 4 ? ui.family.safe : ui.family.practice} · {result.score}/{result.total}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
