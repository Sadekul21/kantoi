"use client";

import Image from "next/image";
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
import ZoneIcon from "../ZoneIcon";
import ZoneTransition from "./ZoneTransition";

// One page for every zone, styled from zones.ts.
export default function ZoneLanding({ locale, zoneId, startTier }: { locale: Locale; zoneId: DistrictId; startTier: Tier }) {
  const ui = getZoneUI(locale);
  const zone = getZone(zoneId)!;
  const progress = useTechProgress();
  const [tier, setTier] = useState<Tier>(startTier);

  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 pt-6">
      <ZoneTransition zone={zone.id} name={tr(zone.name, locale)} accent={zone.colors.accent} />
      <Link href={`/${locale}/tech`} className="mb-4 inline-block text-sm font-bold text-cyan hover:underline">
        ← {ui.backToCity}
      </Link>
      <header className={`mb-5 overflow-hidden rounded-[26px] ${zone.colors.card}`}>
        <div className="relative h-40 sm:h-56">
          <Image src={zone.banner} alt="" fill priority sizes="(max-width: 900px) 100vw, 900px" className="object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 flex items-end gap-3">
            {/* frosted plate so the name stays readable over the painted signs */}
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-white/70 bg-black/40 backdrop-blur">
              <ZoneIcon zone={zone.id} size={30} className="text-white" />
            </span>
            <div className="min-w-0 rounded-2xl bg-black/45 px-4 py-2 backdrop-blur-md">
              <p className="text-xs font-extrabold uppercase tracking-wider text-white/85">
                {ui.domain}: {tr(zone.domain, locale)}
              </p>
              <h1 className="font-display text-3xl font-extrabold text-white drop-shadow sm:text-4xl">{tr(zone.name, locale)}</h1>
            </div>
          </div>
        </div>
        <div className="p-5">
          <p className={`max-w-3xl text-[15px] leading-relaxed ${zone.colors.soft}`}>{tr(zone.story, locale)}</p>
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
