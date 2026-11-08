import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import Mascot from "@/components/brand/Mascot";
import CityMap from "@/components/tech/CityMap";
import { isLocale } from "@/i18n/config";
import { getTechUI } from "@/tech/ui";
import Link from "next/link";
import { getQuestUI } from "@/tech/quest/ui";
import { getShieldUI, shieldPath } from "@/tech/shieldUi";
import { questLevels } from "@/tech/quest/levels";

export async function generateMetadata({ params }: PageProps<"/[lang]/tech">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const ui = getTechUI(lang);
  return { title: `${ui.name} · KANTOI!`, description: ui.heroText };
}

// /en/tech — KANTOI Tech City: learn cyber security and data skills through missions.
export default async function TechCityPage({ params }: PageProps<"/[lang]/tech">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getTechUI(lang);
  const quest = getQuestUI(lang);
  const shield = getShieldUI(lang);

  return (
    <>
      <section className="bg-grid overflow-hidden bg-[#0B1F24] text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-8 px-5 pb-12 pt-10 sm:pt-14">
          <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-5">
            <span className="self-start rounded-full border border-mint/35 bg-mint/10 px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#99F6E4]">{ui.badge}</span>
            <p className="font-display text-sm font-extrabold tracking-wide text-[#FFD23F]">{ui.motto}</p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              {ui.heroTitle}
              <br />
              <span className="text-[#FF8A4C]">{ui.heroTitle2}</span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-[#C8E6EA]">{ui.heroText}</p>
            <div className="flex flex-wrap gap-3">
              <Link href={`/${lang}/tech/quest`} className="rounded-2xl border-b-4 border-[#C2410C] bg-orange px-6 py-3.5 font-display text-lg font-extrabold text-white shadow-lg hover:brightness-105">
                ⚔️ {quest.play}
              </Link>
              <Link href={`/${lang}/tech/shield`} className="rounded-2xl border-b-4 border-[#155E75] bg-gradient-to-b from-[#22D3EE] to-[#0891B2] px-6 py-3.5 font-display text-lg font-extrabold text-[#04121F] shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:brightness-110">
                🛡️ {shield.play}
              </Link>
            </div>
          </div>
          <div className="mx-auto flex-[1_1_220px] text-center">
            <Mascot size={230} mood="wow" className="float-y mx-auto h-auto w-[170px] sm:w-[220px]" />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 pb-16 pt-8">
        <div className="mb-6 grid gap-5 lg:grid-cols-2">
          <Link href={`/${lang}/tech/quest`} className="group flex flex-wrap items-center gap-5 rounded-[24px] border-4 border-[#3B2A1A] bg-gradient-to-r from-[#2A1B10] via-[#4A3423] to-[#166534] p-5 text-white shadow-xl transition hover:-translate-y-1">
            <span className="text-5xl" aria-hidden="true">
              ⚔️
            </span>
            <div className="min-w-[200px] flex-1 basis-[calc(100%-5rem)]">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFD23F]">{quest.storyMode} · {questLevels.length} {quest.level}</p>
              <p className="font-display text-2xl font-extrabold">
                {quest.name}: <span className="text-[#FF8A4C]">{quest.tagline}</span>
              </p>
              <p className="mt-1 text-sm text-[#FDE68A]">{quest.story}</p>
            </div>
            <span className="rounded-2xl border-b-4 border-[#C2410C] bg-orange ml-[4.25rem] px-5 py-3 font-display font-extrabold transition group-hover:translate-x-1">{quest.play}</span>
          </Link>
          <Link href={`/${lang}/tech/shield`} className="group relative flex flex-wrap items-center gap-5 overflow-hidden rounded-[24px] border-4 border-[#155E75] bg-gradient-to-r from-[#050B1A] via-[#0B1E3B] to-[#0E7490] p-5 text-white shadow-xl transition hover:-translate-y-1">
            <span className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(34,211,238,0.07)_0_1px,transparent_1px_4px)]" aria-hidden="true" />
            <span className="relative text-5xl" aria-hidden="true">
              🛡️
            </span>
            <div className="relative min-w-[200px] flex-1 basis-[calc(100%-5rem)]">
              <p className="font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-[#67E8F9]">{shield.mode} · {shieldPath.length} {shield.missions}</p>
              <p className="font-display text-2xl font-extrabold">
                {shield.name}: <span className="text-[#22D3EE]">{shield.tagline}</span>
              </p>
              <p className="mt-1 text-sm text-[#A5F3FC]">{shield.story}</p>
            </div>
            <span className="relative rounded-2xl border-b-4 border-[#155E75] bg-gradient-to-b from-[#22D3EE] to-[#0891B2] ml-[4.25rem] px-5 py-3 font-display font-extrabold text-[#04121F] transition group-hover:translate-x-1">▶ {shield.play}</span>
          </Link>
        </div>
        <CityMap locale={lang} />

        <section className="mt-10 rounded-[24px] border border-line bg-white p-6">
          <h2 className="mb-4 font-display text-2xl font-extrabold">{ui.howTitle}</h2>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ui.how.map((step, i) => (
              <li key={step} className="flex gap-3 rounded-2xl bg-page p-4 text-[15px] font-semibold">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange font-display font-extrabold text-white">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-body">{ui.tierNote}</p>
          <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-leaf">
            <ShieldCheck size={16} /> {ui.safety}
          </p>
        </section>
      </div>
    </>
  );
}
