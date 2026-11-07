import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, LockKeyhole, Unlock } from "lucide-react";
import Mascot from "@/components/brand/Mascot";
import { NewsIcon, PhoneIcon, RobotIcon, ShieldIcon } from "@/components/brand/CaseIcons";
import HeroSink from "@/components/layout/HeroSink";
import Reveal from "@/components/layout/Reveal";
import DailyCard from "@/components/home/DailyCard";
import LeaguePreview from "@/components/home/LeaguePreview";
import { isLocale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { getMathUI } from "@/math/ui";
import { getScamUI } from "@/data/scamLibraryUi";
import { getTechUI } from "@/tech/ui";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getUI(lang);
  const home = ui.home;
  const math = getMathUI(lang);
  const scamUi = getScamUI(lang);
  const tech = getTechUI(lang);
  const lossValue = { en: "RM2.77 billion", ms: "RM2.77 bilion", zh: "RM27.7 亿" };

  const cases = [
    {
      number: "01",
      href: `/${lang}/math`,
      icon: <RobotIcon />,
      title: math.labName,
      sub: math.cardSub,
      tags: math.cardTags,
      desc: math.cardDesc,
      tagStyle: "bg-cyan-soft text-[#0B5566]",
      preview: (
        <div className="flex flex-col gap-2 text-sm">
          <div className="grid grid-cols-4 gap-1.5 text-center text-xs font-extrabold">
            {math.stages.map((stage, index) => (
              <span key={stage} className={index === 1 ? "rounded-lg bg-teal py-1.5 text-white" : "rounded-lg bg-white py-1.5 text-body"}>
                {stage}
              </span>
            ))}
          </div>
          <div className="flex justify-between rounded-xl border-[1.5px] border-orange-dark bg-[#FFF1EB] px-3 py-2.5">
            <span>1/3 + 1/4 = 2/7 ?</span>
            <b className="text-[#C2410C]">KANTOI!</b>
          </div>
          <div className="rounded-xl bg-leaf-soft px-3 py-2.5 font-bold text-[#166534]">✓ 4/12 + 3/12 = 7/12</div>
        </div>
      ),
    },
    {
      number: "02",
      href: `/${lang}/play/scam-hunter`,
      icon: <PhoneIcon />,
      title: home.scamTitle,
      sub: home.scamSub,
      tags: home.scamTags,
      desc: home.scamDesc,
      tagStyle: "bg-orange-soft text-[#9A3412]",
      preview: (
        <div className="flex flex-col gap-2 text-sm">
          <div className="max-w-[85%] self-start rounded-xl rounded-tl-sm border border-line bg-white px-3 py-2.5">
            {home.chipScam}
          </div>
          <div className="max-w-[85%] self-end rounded-xl rounded-tr-sm bg-teal px-3 py-2.5 text-white">🚩 {home.semakTip}</div>
        </div>
      ),
    },
    {
      number: "03",
      href: `/${lang}/play/fakta-auta`,
      icon: <NewsIcon />,
      title: home.faktaTitle,
      sub: home.faktaSub,
      tags: home.faktaTags,
      desc: home.faktaDesc,
      tagStyle: "bg-berry-soft text-[#831843]",
      preview: (
        <div className="grid grid-cols-2 gap-2 text-sm">
          <span className="rounded-xl border-2 border-line bg-white py-2.5 text-center font-bold">{ui.faktaGame.fakta}</span>
          <span className="rounded-xl bg-berry py-2.5 text-center font-bold text-white">{ui.faktaGame.auta}</span>
        </div>
      ),
    },
  ];

  return (
    <>
      {/* HERO */}
      <section className="bg-grid relative overflow-hidden bg-teal text-white">
        <HeroSink>
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-10 px-5 pb-20 pt-12 sm:pt-16">
            <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-6">
              <h1 className="font-display text-[38px] font-extrabold leading-[1.02] tracking-tight min-[400px]:text-[44px] sm:text-6xl lg:text-[66px]">
                {home.title1}
                <br />
                <span className="text-[#FF8A4C]">{home.title2}</span>
              </h1>
              <p className="font-display text-xl font-extrabold leading-snug text-mint sm:text-2xl">{home.tagline}</p>
              <p className="max-w-xl text-lg leading-relaxed text-[#C8E6EA]">{home.subtitle}</p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="#cases"
                  className="rounded-2xl bg-orange px-6 py-4 font-extrabold text-white shadow-[0_4px_0_#C2410C] transition hover:brightness-105"
                >
                  {home.ctaPlay}
                </Link>
                <Link
                  href={`/${lang}/semak`}
                  className="rounded-2xl border-2 border-white/35 px-6 py-3.5 font-bold text-white transition hover:bg-white/10"
                >
                  {home.ctaCheck}
                </Link>
              </div>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-[#C8E6EA]">
                {home.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2">
                    <Check size={18} className="text-mint" aria-hidden="true" />
                    {perk}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mx-auto h-[420px] w-full max-w-[460px] flex-[1_1_380px] sm:h-[500px]">
              <div className="absolute left-1/2 top-6 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,210,63,0.3)_0%,rgba(255,210,63,0.08)_55%,transparent_72%)]" />
              <div className="absolute left-1/2 top-14 h-[320px] w-[320px] -translate-x-1/2 rounded-full border-2 border-dashed border-white/20" />
              <div className="float-y absolute left-1/2 top-6 -translate-x-1/2">
                <Mascot size={330} className="h-auto w-[270px] sm:w-[330px]" />
              </div>
              <div className="bob absolute left-0 top-0 flex sm:top-12 items-center gap-2.5 rounded-2xl bg-white px-3.5 py-3 text-sm font-bold text-ink shadow-xl">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-soft text-[#C2410C]">🚩</span>
                {home.chipScam}
              </div>
              <div className="bob absolute right-0 top-40 hidden items-center gap-2.5 rounded-2xl bg-white px-3.5 py-3 text-sm font-bold text-ink shadow-xl [animation-delay:1s] sm:flex">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-soft text-cyan">🤖</span>
                {home.chipAi}
              </div>
              <div className="bob absolute bottom-10 left-4 flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-3 text-sm font-bold text-ink shadow-xl [animation-delay:2s]">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-leaf-soft text-leaf">✓</span>
                {home.chipCaught}
              </div>
              <div className="absolute bottom-6 right-4 hidden -rotate-8 sm:block rounded-xl border-[3px] border-[#FF8A4C] px-3.5 py-1 font-logo text-3xl font-bold text-[#FF8A4C]">
                KANTOI!
              </div>
            </div>
          </div>
        </HeroSink>
      </section>

      {/* CAUTION TAPE */}
      <div aria-hidden="true" className="caution-stripes h-2.5" />
      <div className="overflow-hidden border-b-2 border-ink bg-sun">
        <div className="tape-move flex w-max gap-10 whitespace-nowrap py-3.5 font-display text-lg font-extrabold tracking-wide text-ink sm:text-xl">
          {[...home.tape, ...home.tape, ...home.tape, ...home.tape].map((text, index) => (
            <span key={index} className="flex gap-10">
              <span>{text}</span>
              <span>✕</span>
            </span>
          ))}
        </div>
      </div>

      {/* WHY IT MATTERS */}
      <section className="mx-auto max-w-6xl px-5 pt-16">
        <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-3xl border border-line bg-white p-6">
            <p className="font-display text-4xl font-extrabold text-orange-dark">{lossValue[lang]}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-body">{home.stat1}</p>
          </div>
          <div className="rounded-3xl border border-line bg-white p-6">
            <p className="font-display text-4xl font-extrabold text-berry">42%</p>
            <p className="mt-2 text-[15px] leading-relaxed text-body">{home.stat2}</p>
          </div>
          <div className="rounded-3xl bg-teal p-6 text-white sm:col-span-2 lg:col-span-1">
            <p className="font-display text-4xl font-extrabold text-mint">{home.stat3Value}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-[#C8E6EA]">{home.stat3}</p>
          </div>
        </Reveal>
        <p className="mt-3 text-xs leading-relaxed text-muted">{home.sources}</p>
      </section>

      {/* TODAY'S CASE */}
      <section className="mx-auto max-w-6xl px-5 pt-16">
        <Reveal className="grid items-center gap-8 rounded-[28px] bg-white p-6 sm:p-8 lg:grid-cols-[1fr_440px]">
          <div className="flex items-center gap-6">
            <Mascot size={150} mood="wow" className="hidden h-auto w-[130px] shrink-0 sm:block" />
            <div>
              <p className="text-sm font-extrabold uppercase tracking-wide text-orange-dark">{home.dailyTitle}</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{ui.family.isScam}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-body">{home.how[0].text}</p>
            </div>
          </div>
          <DailyCard locale={lang} />
        </Reveal>
      </section>

      {/* THE FOUR CASES */}
      <section id="cases" className="mx-auto flex max-w-6xl scroll-mt-6 flex-col gap-8 px-5 pb-10 pt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold uppercase tracking-wide text-orange-dark">{home.featuresEyebrow}</p>
            <h2 className="mt-2 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-[46px]">
              {home.featuresTitle}
            </h2>
          </div>
          <p className="max-w-sm text-[17px] leading-relaxed text-body">{home.featuresText}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cases.map((item, index) => (
            <Reveal key={item.number} delay={index * 0.08} className="h-full">
              <Link
                href={item.href}
                className="group flex h-full flex-col gap-4 rounded-[26px] border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`rounded-lg px-2.5 py-1 text-xs font-extrabold tracking-wide ${item.tagStyle}`}>
                    CASE {item.number}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-semibold text-muted">
                    <Unlock size={13} aria-hidden="true" /> {home.noLogin}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  {item.icon}
                  <div>
                    <h3 className="font-display text-2xl font-extrabold">{item.title}</h3>
                    <p className="text-sm font-semibold text-body">{item.sub}</p>
                  </div>
                </div>
                <p className="text-[15px] leading-relaxed text-body">{item.desc}</p>
                <div className="rounded-2xl bg-page p-3.5">{item.preview}</div>
                <div className="mt-auto flex items-center justify-between pt-1">
                  <span className="text-xs font-semibold text-muted">{item.tags}</span>
                  <span className="font-bold text-cyan transition group-hover:translate-x-1">{home.startCase} →</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Tech City — cyber security & data missions */}
        <Reveal>
          <Link href={`/${lang}/tech`} className="group relative flex flex-wrap items-center gap-5 overflow-hidden rounded-[26px] bg-[#0B1F24] p-6 text-white transition hover:shadow-2xl sm:p-7">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-4xl" aria-hidden="true">
              🏙️
            </span>
            <div className="min-w-[200px] flex-1">
              <p className="text-xs font-extrabold uppercase tracking-wide text-mint">{tech.badge}</p>
              <h3 className="font-display text-2xl font-extrabold">
                {tech.heroTitle} <span className="text-[#FF8A4C]">{tech.heroTitle2}</span>
              </h3>
              <p className="mt-1 text-[15px] text-[#C8E6EA]">💻 Code Core · 🛡️ Cyber Fort · 📊 Data Port · 🌱 → 🔧 → 🚀</p>
            </div>
            <span className="rounded-xl bg-orange px-5 py-3 font-extrabold text-white shadow-[0_4px_0_#C2410C] transition group-hover:translate-x-1">{tech.enter} →</span>
          </Link>
        </Reveal>

        {/* Scam Library — the knowledge behind cases 02–04 */}
        <Reveal>
          <Link
            href={`/${lang}/scams`}
            className="group flex flex-wrap items-center gap-5 rounded-[26px] border-2 border-ink bg-sun p-5 transition hover:shadow-xl sm:p-6"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-3xl" aria-hidden="true">
              📚
            </span>
            <div className="min-w-[200px] flex-1">
              <h3 className="font-display text-2xl font-extrabold">{scamUi.libraryLink}</h3>
              <p className="text-[15px] font-semibold text-ink/80">{scamUi.homeBlurb}</p>
            </div>
            <span className="rounded-xl bg-ink px-5 py-3 font-extrabold text-white transition group-hover:translate-x-1">→</span>
          </Link>
        </Reveal>

        {/* CASE 04 — Semak Dulu */}
        <Reveal>
          <div className="flex flex-wrap items-center gap-10 rounded-[28px] bg-leaf-soft p-6 sm:p-9">
            <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-lg bg-leaf px-2.5 py-1 text-xs font-extrabold uppercase tracking-wide text-white">
                  {home.semakLabel}
                </span>
                <span className="text-sm font-bold text-[#14532D]">{home.semakWorks}</span>
              </div>
              <div className="flex items-center gap-4">
                <ShieldIcon />
                <div>
                  <h3 className="font-display text-3xl font-extrabold tracking-tight">{home.semakTitle}</h3>
                  <p className="font-bold text-[#14532D]">{home.semakSub}</p>
                </div>
              </div>
              <p className="max-w-xl text-[17px] leading-relaxed text-[#1F3A2B]">{home.semakDesc}</p>
              <ol className="flex flex-col gap-2.5">
                {home.semakSteps.map((step, index) => (
                  <li key={step} className="flex items-center gap-3 font-semibold">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-sm font-extrabold text-leaf">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
              <Link
                href={`/${lang}/semak`}
                className="self-start rounded-xl bg-leaf px-6 py-3.5 font-extrabold text-white transition hover:brightness-110"
              >
                {home.semakCta}
              </Link>
            </div>

            <div className="relative mx-auto h-[440px] w-full max-w-[420px] flex-[1_1_340px]">
              <div className="absolute left-1/2 top-0 h-[440px] w-[250px] -translate-x-1/2 rounded-[36px] bg-ink p-3 shadow-2xl">
                <div className="flex h-full flex-col overflow-hidden rounded-[26px] bg-page">
                  <div className="flex items-center gap-2.5 bg-teal px-3.5 py-3 text-white">
                    <span className="h-8 w-8 rounded-full bg-[#2E5960]" />
                    <div>
                      <p className="text-[13px] font-bold">{ui.scamGame.unknown}</p>
                      <p className="text-[11px] text-[#B9D3D7]">WhatsApp</p>
                    </div>
                  </div>
                  <div className="relative flex flex-1 flex-col gap-2 p-3.5 text-xs leading-relaxed">
                    {home.phoneMessages.map(([before, flagged, after]) => (
                      <p key={flagged} className="max-w-[90%] rounded-xl rounded-tl-sm bg-white p-2.5">
                        {before}
                        <mark className="rounded bg-orange-soft px-1 font-bold text-[#9A3412]">{flagged}</mark>
                        {after}
                      </p>
                    ))}
                    <div aria-hidden="true" className="scan-line absolute inset-x-0 h-[3px] bg-leaf shadow-[0_0_14px_#22C55E]" />
                  </div>
                </div>
              </div>
              <div className="bob absolute right-0 top-10 flex flex-col gap-1 rounded-2xl bg-white px-4 py-3.5 shadow-xl">
                <span className="text-xs font-bold uppercase text-muted">{home.semakRisk}</span>
                <span className="flex items-center gap-2 text-lg font-extrabold text-[#9A3412]">
                  <span className="h-2.5 w-2.5 rounded-full bg-orange-dark" />
                  {home.semakHigh}
                </span>
                <span className="text-[13px] text-body">{home.semakFound}</span>
              </div>
              <div className="bob absolute bottom-12 left-0 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3.5 shadow-xl [animation-delay:1.5s]">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-leaf-soft text-leaf">✓</span>
                <div>
                  <p className="text-sm font-bold">{home.semakTip}</p>
                  <p className="text-xs text-body">{home.semakTip2}</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-6xl px-5 py-10">
        <Reveal className="rounded-[28px] border border-line bg-white p-7 sm:p-11">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{home.howTitle}</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {home.how.map((step, index) => (
              <div key={step.title}>
                <p className={`font-display text-6xl font-extrabold leading-none ${["text-cyan", "text-orange-dark", "text-berry"][index]}`}>
                  0{index + 1}
                </p>
                <h3 className="mt-3 text-lg font-extrabold">{step.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-body">{step.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* LEAGUE + FAMILY */}
      <section className="mx-auto grid max-w-6xl gap-5 px-5 pb-20 pt-6 lg:grid-cols-2">
        <Reveal className="h-full">
          <div className="bg-grid flex h-full flex-col gap-4 rounded-[28px] bg-teal p-7 text-white sm:p-8">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-extrabold uppercase tracking-wide text-sun">{home.leagueEyebrow}</p>
              <span className="flex items-center gap-1 text-xs font-semibold text-[#C8E6EA]">
                <LockKeyhole size={13} aria-hidden="true" /> {home.signInToJoin}
              </span>
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight">{home.leagueTitle}</h2>
            <p className="text-[#C8E6EA]">{home.leagueText}</p>
            <LeaguePreview emptyText={home.leagueEmpty} ptsLabel={ui.league.pts} />
            <Link href={`/${lang}/league`} className="mt-auto self-start rounded-xl bg-sun px-5 py-3 font-extrabold text-ink">
              {home.leagueCta}
            </Link>
          </div>
        </Reveal>
        <Reveal className="h-full" delay={0.08}>
          <div className="flex h-full flex-col gap-4 rounded-[28px] bg-berry-soft p-7 sm:p-8">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-extrabold uppercase tracking-wide text-berry">{home.familyEyebrow}</p>
              <span className="flex items-center gap-1 text-xs font-semibold text-muted">
                <LockKeyhole size={13} aria-hidden="true" /> {home.signInToJoin}
              </span>
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight">{home.familyTitle}</h2>
            <p className="text-body">{home.familyText}</p>
            <div className="flex flex-col gap-2">
              <div className="flex justify-between rounded-xl bg-white px-4 py-3">
                <span className="font-semibold">{ui.family.mom}</span>
                <span className="font-bold text-[#166534]">{ui.family.safe} · 5/5</span>
              </div>
              <div className="flex justify-between rounded-xl bg-white px-4 py-3">
                <span className="font-semibold">{ui.family.dad}</span>
                <span className="font-bold text-[#9A3412]">{ui.family.practice} · 3/5</span>
              </div>
            </div>
            <Link href={`/${lang}/family`} className="mt-auto self-start rounded-xl bg-berry px-5 py-3 font-bold text-white">
              {home.familyCta}
            </Link>
          </div>
        </Reveal>
      </section>

      {/* MADE FOR */}
      <section className="border-t border-line bg-page">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{home.madeFor}</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {home.who.map((item, index) => (
              <div key={item.title} className="rounded-3xl border border-line bg-white p-6 shadow-sm">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl text-white ${
                    ["bg-cyan", "bg-orange-dark", "bg-berry"][index]
                  }`}
                  aria-hidden="true"
                >
                  {["🎓", "🧑‍🏫", "🏠"][index]}
                </span>
                <h3 className="mt-4 text-lg font-extrabold">{item.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-body">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
