"use client";

import { useState } from "react";
import { AlertTriangle, ImagePlus, Loader2, Phone, Share2, ShieldCheck, X } from "lucide-react";
import { toast } from "sonner";
import type { Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { addCount } from "@/lib/progress";

type SemakResult = {
  riskLevel: "low" | "medium" | "high";
  scamType: string;
  summary: string;
  redFlags: string[];
  whatToDo: string[];
  howToCheck: string[];
};

const MAX_BYTES = 4 * 1024 * 1024;

const riskStyles = {
  low: { box: "bg-leaf-soft border-[#ABEFC6]", text: "text-leaf", bar: "bg-leaf", width: "25%" },
  medium: { box: "bg-[#FFFAEB] border-[#FEDF89]", text: "text-[#B54708]", bar: "bg-[#F79009]", width: "60%" },
  high: { box: "bg-danger-soft border-[#FECDCA]", text: "text-danger", bar: "bg-danger", width: "90%" },
};

// Turn a picked file into the base64 text Gemini needs.
function readAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function SemakChecker({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const [tab, setTab] = useState<"text" | "image">("text");
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SemakResult | null>(null);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const picked = event.target.files?.[0];
    if (!picked) return;
    if (picked.size > MAX_BYTES) {
      toast.error(ui.semak.tooBig);
      return;
    }
    setFile(picked);
    setPreviewUrl(URL.createObjectURL(picked));
  }

  function handleRemoveFile() {
    setFile(null);
    setPreviewUrl(null);
  }

  async function handleCheck(event: React.FormEvent) {
    event.preventDefault();
    const useText = tab === "text" ? text.trim() : "";
    const useFile = tab === "image" ? file : null;
    if (!useText && !useFile) {
      toast.error(ui.semak.empty);
      return;
    }

    setLoading(true);
    setResult(null);
    try {
      const body: Record<string, unknown> = { locale };
      if (useText) body.text = useText;
      if (useFile) body.image = { mimeType: useFile.type, data: await readAsBase64(useFile) };

      const response = await fetch("/api/semak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        toast.error(ui.semak.unavailable);
        return;
      }
      setResult(await response.json());
      addCount("semakChecks");
    } catch {
      toast.error(ui.semak.unavailable);
    } finally {
      setLoading(false);
    }
  }

  function handleWarnFamily() {
    if (!result) return;
    const message = `⚠️ KANTOI! Semak Dulu: ${ui.semak.riskLevels[result.riskLevel]} — ${result.scamType}\n${result.summary}\n${window.location.origin}/${locale}/semak`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  const style = result ? riskStyles[result.riskLevel] : null;

  return (
    <div className="flex flex-col gap-5">
      <form onSubmit={handleCheck} className="flex flex-col gap-4 rounded-3xl border border-line bg-white p-5 sm:p-6">
        <div role="tablist" aria-label="Input type" className="flex rounded-xl bg-page p-1">
          {(["text", "image"] as const).map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={tab === item}
              onClick={() => setTab(item)}
              className={`flex-1 rounded-lg py-2.5 text-sm font-bold transition ${tab === item ? "bg-white shadow-sm" : "text-body"}`}
            >
              {item === "text" ? ui.semak.tabText : ui.semak.tabImage}
            </button>
          ))}
        </div>

        {tab === "text" ? (
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-body">{ui.semak.textLabel}</span>
            <textarea
              value={text}
              onChange={(event) => setText(event.target.value)}
              maxLength={4000}
              rows={6}
              placeholder={ui.semak.textPlaceholder}
              className="resize-y rounded-2xl border border-[#C5D2CD] p-4 text-[15px] outline-none focus:border-cyan focus:ring-2 focus:ring-cyan-soft"
            />
          </label>
        ) : (
          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-body">{ui.semak.imageLabel}</span>
            {previewUrl ? (
              <div className="relative self-start">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={previewUrl} alt="" className="max-h-72 rounded-2xl border border-line" />
                <button
                  type="button"
                  onClick={handleRemoveFile}
                  aria-label={ui.common.remove}
                  className="absolute -right-2 -top-2 rounded-full bg-ink p-1.5 text-white"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <label className="flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-[#C5D2CD] p-8 text-center hover:border-cyan">
                <ImagePlus size={32} className="text-cyan" />
                <span className="font-bold">{ui.semak.choose}</span>
                <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleFileChange} className="sr-only" />
              </label>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-muted">{ui.semak.privacy}</span>
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 rounded-xl bg-leaf px-6 py-3.5 font-extrabold text-white transition hover:brightness-110 disabled:opacity-60"
          >
            {loading && <Loader2 size={18} className="animate-spin" />}
            {loading ? ui.semak.checking : ui.semak.check}
          </button>
        </div>
      </form>

      {result && style && (
        <section aria-live="polite" className="flex flex-col gap-4">
          <div className={`rounded-3xl border p-5 ${style.box}`}>
            <p className="text-xs font-bold uppercase tracking-wide text-muted">{ui.semak.risk}</p>
            <p className={`mt-1 flex items-center gap-2 font-display text-2xl font-extrabold ${style.text}`}>
              {result.riskLevel === "low" ? <ShieldCheck size={26} /> : <AlertTriangle size={26} />}
              {ui.semak.riskLevels[result.riskLevel]}
            </p>
            <div className="mt-3 h-2 rounded-full bg-white">
              <div className={`h-2 rounded-full ${style.bar}`} style={{ width: style.width }} />
            </div>
            <p className="mt-3 text-sm font-semibold text-body">
              {ui.semak.type}: {result.scamType}
            </p>
            <p className="mt-2 leading-relaxed">{result.summary}</p>
          </div>

          <div className="rounded-3xl border border-line bg-white p-5">
            <h2 className="font-extrabold">{ui.semak.flags}</h2>
            {result.redFlags.length === 0 ? (
              <p className="mt-2 text-body">{ui.semak.noFlags}</p>
            ) : (
              <ol className="mt-3 flex flex-col gap-2.5">
                {result.redFlags.map((flag, index) => (
                  <li key={index} className="flex gap-3 text-[15px] leading-relaxed">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-danger-soft text-xs font-extrabold text-danger">
                      {index + 1}
                    </span>
                    {flag}
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-line bg-white p-5">
              <h2 className="font-extrabold text-leaf">{ui.semak.todo}</h2>
              <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-[15px] leading-relaxed">
                {result.whatToDo.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-line bg-white p-5">
              <h2 className="font-extrabold text-cyan">{ui.semak.howToCheck}</h2>
              <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-[15px] leading-relaxed">
                {result.howToCheck.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <p className="text-xs text-muted">{ui.semak.disclaimer}</p>

          <div className="grid grid-cols-2 gap-3">
            <button onClick={handleWarnFamily} className="flex items-center justify-center gap-2 rounded-xl border-2 border-line bg-white py-3.5 font-bold hover:border-leaf">
              <Share2 size={18} /> {ui.semak.warnFamily}
            </button>
            <a href="tel:997" className="flex items-center justify-center gap-2 rounded-xl bg-danger py-3.5 font-bold text-white">
              <Phone size={18} /> {ui.semak.call997}
            </a>
          </div>
        </section>
      )}
    </div>
  );
}
