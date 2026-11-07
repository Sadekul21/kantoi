import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ChevronDown, Lightbulb, Phone, ShieldCheck, Target, Brain, Workflow } from "lucide-react";
import Mascot from "@/components/brand/Mascot";
import { isLocale, tr, type Locale } from "@/i18n/config";
import { ageGroups, scamTypes, sources, stateLosses, type ScamType } from "@/data/scamLibrary";
import { getScamUI } from "@/data/scamLibraryUi";

export async function generateMetadata({ params }: PageProps<"/[lang]/scams">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const ui = getScamUI(lang);
  return { title: `${ui.badge} · KANTOI!`, description: ui.intro };
}

const tones: Record<ScamType["tone"], { tile: string; chip: string; border: string }> = {
  orange: { tile: "bg-orange-soft", chip: "bg-orange text-white", border: "hover:border-orange" },
  berry: { tile: "bg-berry-soft", chip: "bg-berry text-white", border: "hover:border-berry" },
  cyan: { tile: "bg-cyan-soft", chip: "bg-cyan text-white", border: "hover:border-cyan" },
  leaf: { tile: "bg-leaf-soft", chip: "bg-leaf text-white", border: "hover:border-leaf" },
  sun: { tile: "bg-[#FFF6D6]", chip: "bg-sun text-ink", border: "hover:border-sun" },
  danger: { tile: "bg-danger-soft", chip: "bg-danger text-white", border: "hover:border-danger" },
};

// A small phone screen showing the (made-up) scam message.
function PhoneMock({ scam, locale, label }: { scam: ScamType; locale: Locale; label: string }) {
  return (
    <div className="rounded-[22px] border-[5px] border-ink bg-[#E9F1EE] p-2.5 shadow-md" aria-label={label}>
      <div className="mb-2 flex items-center gap-2 rounded-xl bg-white px-2.5 py-1.5">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-page text-xs" aria-hidden="true">
          {scam.emoji}
        </span>
        <span className="truncate text-xs font-extrabold">{scam.sample.from}</span>
      </div>
      <p className="rounded-xl rounded-tl-sm bg-white px-3 py-2 text-[13px] leading-snug shadow-sm">{tr(scam.sample.text, locale)}</p>
      <p className="mt-1.5 text-center text-[10px] font-bold uppercase tracking-wide text-muted">{label}</p>
    </div>
  );
}

export default async function ScamLibraryPage({ params }: PageProps<"/[lang]/scams">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getScamUI(lang);
  const maxState = Math.max(...stateLosses.map((s) => s.value));
  const maxAge = Math.max(...ageGroups.map((a) => a.value));

  return (
    <>
      {/* HERO */}
      <section className="bg-grid overflow-hidden bg-teal text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-8 px-5 pb-12 pt-10 sm:pt-14">
          <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-5">
            <span className="self-start rounded-full border border-mint/35 bg-mint/10 px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#99F6E4]">{ui.badge}</span>
            <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[56px]">
              {ui.title}
              <br />
              <span className="text-[#FF8A4C]">{ui.title2}</span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-[#C8E6EA]">{ui.intro}</p>
          </div>
          <div className="mx-auto flex-[1_1_220px] text-center">
            <Mascot size={230} mood="wow" className="float-y mx-auto h-auto w-[180px] sm:w-[220px]" />
          </div>
        </div>
      </section>

      {/* KEY NUMBERS */}
      <section className="mx-auto max-w-6xl px-5 pt-10">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-line bg-white p-6">
            <p className="font-display text-4xl font-extrabold text-orange-dark">{lang === "zh" ? "RM29.7 亿" : lang === "ms" ? "RM2.97 bilion" : "RM2.97 billion"}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-body">{ui.statLoss}</p>
            <a href={sources.kdn.url} target="_blank" rel="noreferrer" className="mt-2 block text-xs font-semibold text-muted underline">
              {ui.sources}: KDN
            </a>
          </div>
          <div className="rounded-3xl border border-line bg-white p-6">
            <p className="font-display text-4xl font-extrabold text-berry">140</p>
            <p className="mt-2 text-[15px] leading-relaxed text-body">{ui.statAttempts}</p>
            <a href={sources.gasa.url} target="_blank" rel="noreferrer" className="mt-2 block text-xs font-semibold text-muted underline">
              {ui.sources}: GASA
            </a>
          </div>
          <div className="rounded-3xl bg-teal p-6 text-white">
            <p className="font-display text-4xl font-extrabold text-mint">28,698</p>
            <p className="mt-2 text-[15px] leading-relaxed text-[#C8E6EA]">{ui.statPhone}</p>
            <a href={sources.ccid.url} target="_blank" rel="noreferrer" className="mt-2 block text-xs font-semibold text-[#99F6E4] underline">
              {ui.sources}: PDRM
            </a>
          </div>
        </div>
      </section>

      {/* ALREADY HAPPENED */}
      <section className="mx-auto max-w-6xl px-5 pt-6">
        <div className="flex flex-wrap items-center gap-5 rounded-3xl bg-orange p-6 text-white">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-orange-dark">
            <Phone size={22} aria-hidden="true" />
          </span>
          <div className="min-w-[220px] flex-1">
            <p className="text-lg font-extrabold">{ui.happened}</p>
            <ol className="mt-2 grid gap-1.5 text-[15px] sm:grid-cols-2">
              {ui.happenedSteps.map((step, index) => (
                <li key={step} className="flex gap-2">
                  <b>{index + 1}.</b> {step}
                </li>
              ))}
            </ol>
          </div>
          <a href="tel:997" className="rounded-xl bg-ink px-6 py-3.5 font-extrabold hover:bg-black">
            📞 997
          </a>
        </div>
      </section>

      {/* WHERE + WHO */}
      <section className="mx-auto grid max-w-6xl gap-5 px-5 pt-12 lg:grid-cols-2">
        <div className="rounded-3xl border border-line bg-white p-6">
          <h2 className="font-display text-2xl font-extrabold">📍 {ui.where}</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-body">{ui.whereText}</p>
          <div className="mt-5 flex flex-col gap-3">
            {stateLosses.map((state, index) => (
              <div key={state.name.en}>
                <div className="mb-1 flex justify-between text-sm font-bold">
                  <span>{tr(state.name, lang)}</span>
                  <span>
                    {state.value.toLocaleString("en-US")} <span className="font-semibold text-muted">{ui.millions}</span>
                  </span>
                </div>
                <div className="h-4 rounded-full bg-page">
                  <div className={`h-4 rounded-full ${index === 2 ? "bg-muted" : index === 0 ? "bg-orange-dark" : "bg-orange"}`} style={{ width: `${(state.value / maxState) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 rounded-2xl bg-page p-3 text-sm font-semibold">{ui.jobHotspots}</p>
          <p className="mt-2 text-xs text-muted">
            <a href={sources.kdn.url} target="_blank" rel="noreferrer" className="underline">
              KDN 2026
            </a>{" "}
            ·{" "}
            <a href={sources.job.url} target="_blank" rel="noreferrer" className="underline">
              PDRM CCID 2026
            </a>
          </p>
        </div>

        <div className="rounded-3xl border border-line bg-white p-6">
          <h2 className="font-display text-2xl font-extrabold">🎯 {ui.who}</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-body">{ui.whoText}</p>
          <div className="mt-5 flex flex-col gap-2.5">
            {ageGroups.map((group) => (
              <div key={group.label} className="flex items-center gap-3">
                <span className="w-12 shrink-0 text-sm font-extrabold">{group.label}</span>
                <div className="h-6 flex-1 rounded-lg bg-page">
                  <div className={`flex h-6 items-center justify-end rounded-lg pr-2 text-xs font-extrabold text-white ${group.label === "21–30" ? "bg-berry" : "bg-cyan"}`} style={{ width: `${Math.max(18, (group.value / maxAge) * 100)}%` }}>
                    {group.value.toLocaleString("en-US")}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted">
            {ui.victims} ·{" "}
            <a href={sources.age.url} target="_blank" rel="noreferrer" className="underline">
              PDRM CCID, Jan–Nov 2025
            </a>
          </p>
        </div>
      </section>

      {/* THE SCAM TYPES */}
      <section className="mx-auto max-w-6xl px-5 pt-14">
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{ui.types}</h2>
        <p className="mb-6 mt-2 text-[17px] text-body">{ui.typesText}</p>
        <div className="flex flex-col gap-4">
          {scamTypes.map((scam) => {
            const tone = tones[scam.tone];
            return (
              <details key={scam.id} id={scam.id} className={`group scroll-mt-24 rounded-[26px] border-2 border-line bg-white transition ${tone.border} open:border-ink`}>
                <summary className="flex cursor-pointer list-none flex-wrap items-center gap-4 p-5 sm:flex-nowrap [&::-webkit-details-marker]:hidden">
                  <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-4xl ${tone.tile}`} aria-hidden="true">
                    {scam.emoji}
                  </span>
                  <div className="min-w-[200px] flex-1">
                    <h3 className="font-display text-xl font-extrabold leading-tight">{tr(scam.name, lang)}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-body">{tr(scam.summary, lang)}</p>
                    {scam.stat && (
                      <p className="mt-2 inline-flex flex-wrap items-baseline gap-1.5 rounded-xl bg-page px-3 py-1.5 text-sm">
                        <b className="font-display text-base">{scam.stat.value}</b> <span className="text-body">{tr(scam.stat.label, lang)}</span>
                      </p>
                    )}
                  </div>
                  <span className="ml-auto flex items-center gap-1 rounded-full bg-page px-3 py-1.5 text-sm font-bold text-body">
                    {ui.open} <ChevronDown size={16} className="transition group-open:rotate-180" />
                  </span>
                </summary>

                <div className="grid gap-5 border-t border-line p-5 lg:grid-cols-[1fr_280px]">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <h4 className="mb-2 flex items-center gap-2 font-extrabold text-cyan">
                        <Workflow size={18} /> {ui.howItWorks}
                      </h4>
                      <ol className="flex flex-col gap-2">
                        {scam.how.map((step, index) => (
                          <li key={index} className="flex gap-3 text-[15px]">
                            <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${tone.chip}`}>{index + 1}</span>
                            {tr(step, lang)}
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div>
                      <h4 className="mb-1.5 flex items-center gap-2 font-extrabold text-berry">
                        <Target size={18} /> {ui.whoTargeted}
                      </h4>
                      <p className="text-[15px] leading-relaxed">{tr(scam.targets, lang)}</p>
                    </div>
                    <div>
                      <h4 className="mb-1.5 flex items-center gap-2 font-extrabold text-orange-dark">
                        <Brain size={18} /> {ui.whyFall}
                      </h4>
                      <p className="text-[15px] leading-relaxed">{tr(scam.why, lang)}</p>
                    </div>
                    <div className="rounded-2xl bg-danger-soft p-4">
                      <h4 className="mb-2 flex items-center gap-2 font-extrabold text-danger">
                        <AlertTriangle size={18} /> {ui.redFlags}
                      </h4>
                      <ul className="flex flex-col gap-1.5 text-[15px]">
                        {scam.flags.map((flag, index) => (
                          <li key={index}>🚩 {tr(flag, lang)}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl bg-leaf-soft p-4">
                      <h4 className="mb-2 flex items-center gap-2 font-extrabold text-leaf">
                        <ShieldCheck size={18} /> {ui.safety}
                      </h4>
                      <ul className="flex flex-col gap-1.5 text-[15px]">
                        {scam.tips.map((tip, index) => (
                          <li key={index} className="flex gap-2">
                            <Lightbulb size={16} className="mt-0.5 shrink-0 text-leaf" aria-hidden="true" />
                            {tr(tip, lang)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3">
                    <PhoneMock scam={scam} locale={lang} label={ui.example} />
                    {scam.scenario && (
                      <Link href={`/${lang}/boss?scenario=${scam.scenario}`} className="rounded-xl bg-orange px-4 py-3 text-center font-extrabold text-white shadow-[0_4px_0_#C2410C]">
                        🤖 {ui.practise}
                      </Link>
                    )}
                    <Link href={`/${lang}/semak`} className="rounded-xl border-2 border-line px-4 py-3 text-center font-extrabold hover:border-cyan">
                      🔍 {ui.check}
                    </Link>
                  </div>
                </div>
              </details>
            );
          })}
        </div>
      </section>

      {/* GOLDEN RULES */}
      <section className="mx-auto max-w-6xl px-5 pt-14">
        <div className="rounded-[28px] bg-sun p-6 sm:p-8">
          <h2 className="font-display text-3xl font-extrabold">⭐ {ui.rules}</h2>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {ui.rulesList.map((rule, index) => (
              <li key={rule} className="rounded-2xl bg-white p-4 font-bold">
                <span className="mb-1 block font-display text-2xl font-extrabold text-orange-dark">{index + 1}</span>
                {rule}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SOURCES */}
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-10">
        <h2 className="font-display text-xl font-extrabold">{ui.sources}</h2>
        <p className="mb-3 mt-1 text-sm text-muted">{ui.sourcesNote}</p>
        <ul className="flex flex-col gap-1.5 text-sm">
          {Object.values(sources).map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noreferrer" className="font-semibold text-cyan underline">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
