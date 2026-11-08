"use client";

import Link from "next/link";
import { useState } from "react";
import { tr, type Locale } from "@/i18n/config";
import type { DistrictId, Tier } from "@/tech";
import { useTechProgress } from "@/tech/store";
import { getZone } from "@/tech/zones";
import { getZoneUI } from "@/tech/zoneUi";
import Achievements from "./Achievements";
import ModuleMap from "./ModuleMap";
import StageSelector from "./StageSelector";
import XPBar from "./XPBar";

// One page for every zone, styled from zones.ts.
export default function ZoneLanding({ locale, zoneId, startTier }: { locale: Locale; zoneId: DistrictId; startTier: Tier }) {
  const ui = getZoneUI(locale);
  const zone = getZone(zoneId)!;
  const progress = useTechProgress();
  const [tier, setTier] = useState<Tier>(startTier);

  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 pt-6">
      <Link href={`/${locale}/tech`} className="mb-4 inline-block text-sm font-bold text-cyan hover:underline">
        ← {ui.backToCity}
      </Link>
      <header className={`mb-5 overflow-hidden rounded-[26px] p-6 ${zone.colors.card}`}>
        <div className="flex flex-wrap items-start gap-4">
          <span className="text-5xl" aria-hidden="true">
            {zone.emoji}
          </span>
          <div className="min-w-0 flex-1">
            <p className={`text-xs font-extrabold uppercase tracking-wider ${zone.colors.soft}`}>
              {ui.domain}: {tr(zone.domain, locale)}
            </p>
            <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{tr(zone.name, locale)}</h1>
            <p className={`mt-2 max-w-2xl text-[15px] leading-relaxed ${zone.colors.soft}`}>{tr(zone.story, locale)}</p>
          </div>
        </div>
        <div className="mt-4 flex items-start gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-2xl shadow" aria-hidden="true">
            {zone.guide.emoji}
          </span>
          <div className="rounded-2xl rounded-tl-none bg-white px-4 py-2.5 text-ink shadow">
            <p className="text-xs font-extrabold text-cyan">
              {zone.guide.name} · {tr(zone.guide.role, locale)}
            </p>
            <p className="text-sm font-semibold">{tr(zone.welcome, locale)}</p>
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-5">
        <XPBar locale={locale} progress={progress} />
        <StageSelector locale={locale} zone={zoneId} tier={tier} progress={progress} onChange={setTier} />
        <ModuleMap key={tier} locale={locale} zone={zoneId} tier={tier} progress={progress} accent={zone.colors.accent} />
        <Achievements locale={locale} progress={progress} zone={zoneId} />
      </div>
    </div>
  );
}
