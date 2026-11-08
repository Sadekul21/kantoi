import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ShieldHub from "@/components/tech/ShieldHub";
import { isLocale } from "@/i18n/config";
import { getShieldUI, shieldPath } from "@/tech/shieldUi";

export async function generateMetadata({ params }: PageProps<"/[lang]/tech/shield">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const ui = getShieldUI(lang);
  return { title: `${ui.name}: ${ui.tagline} · KANTOI!`, description: ui.story };
}

// /en/tech/shield — the Shield Defense (Cyber Fort tower defence) mission path. Always open, no lock.
export default async function ShieldPage({ params }: PageProps<"/[lang]/tech/shield">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getShieldUI(lang);
  return (
    <div className="min-h-screen bg-[#050B1A] bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.15),transparent_60%)]">
      <div className="mx-auto max-w-4xl px-4 pb-16 pt-6">
        <Link href={`/${lang}/tech`} className="mb-4 inline-block text-sm font-bold text-[#67E8F9] hover:underline">
          {ui.back}
        </Link>
        <header className="relative mb-6 overflow-hidden rounded-[26px] border-2 border-[#155E75] bg-[#071226] p-6 text-white shadow-[0_0_40px_rgba(34,211,238,0.2)]">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border-4 border-[#22D3EE]/40 shadow-[0_0_60px_rgba(34,211,238,0.35)]" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(34,211,238,0.06)_0_1px,transparent_1px_4px)]" aria-hidden="true" />
          <p className="relative font-mono text-xs font-extrabold uppercase tracking-[0.25em] text-[#67E8F9]">
            🛡️ {ui.mode} · {shieldPath.length} {ui.missions}
          </p>
          <h1 className="relative font-display text-3xl font-extrabold sm:text-4xl">
            {ui.name}: <span className="text-[#22D3EE]">{ui.tagline}</span>
          </h1>
          <p className="relative mt-2 max-w-2xl text-[15px] leading-relaxed text-[#A5F3FC]">{ui.story}</p>
          <pre className="relative mt-4 max-w-md overflow-x-auto rounded-xl border border-[#155E75] bg-black/50 p-3 font-mono text-[13px] leading-relaxed text-[#E6EDF3]">
            <span className="text-[#FF7B72]">for</span> packet <span className="text-[#FF7B72]">in</span> incoming:{"\n"}
            {"    "}<span className="text-[#FF7B72]">if</span> packet.port == <span className="text-[#FFA657]">23</span>:{"\n"}
            {"        "}<span className="text-[#79C0FF]">firewall</span>.block(packet)
          </pre>
        </header>
        <ShieldHub locale={lang} />
      </div>
    </div>
  );
}
