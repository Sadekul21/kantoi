import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import Mascot from "@/components/brand/Mascot";
import CityMap from "@/components/tech/CityMap";
import { isLocale } from "@/i18n/config";
import { getTechUI } from "@/tech/ui";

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

  return (
    <>
      <section className="bg-grid overflow-hidden bg-[#0B1F24] text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-8 px-5 pb-12 pt-10 sm:pt-14">
          <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-5">
            <span className="self-start rounded-full border border-mint/35 bg-mint/10 px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#99F6E4]">{ui.badge}</span>
            <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              {ui.heroTitle}
              <br />
              <span className="text-[#FF8A4C]">{ui.heroTitle2}</span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-[#C8E6EA]">{ui.heroText}</p>
          </div>
          <div className="mx-auto flex-[1_1_220px] text-center">
            <Mascot size={230} mood="wow" className="float-y mx-auto h-auto w-[170px] sm:w-[220px]" />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 pb-16 pt-8">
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
