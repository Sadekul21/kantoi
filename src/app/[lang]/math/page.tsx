import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Mascot from "@/components/brand/Mascot";
import { RobotIcon } from "@/components/brand/CaseIcons";
import LevelCards from "@/components/math/LevelCards";
import TopicSearch from "@/components/math/TopicSearch";
import { levelStyle } from "@/components/math/styles";
import StatusBadge from "@/components/math/StatusBadge";
import { isLocale, tr } from "@/i18n/config";
import { categories, levels, topics, topicsInCategory } from "@/math";
import { getMathUI } from "@/math/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/math">): Promise<Metadata> {
  const { lang } = await params;
  return { title: isLocale(lang) ? `${getMathUI(lang).labName} · KANTOI!` : "Math Lab" };
}

const stageStyles = ["bg-cyan-soft text-[#0B5566]", "bg-orange-soft text-[#9A3412]", "bg-berry-soft text-[#831843]", "bg-leaf-soft text-[#166534]"];

export default async function MathLabPage({ params }: PageProps<"/[lang]/math">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getMathUI(lang);

  return (
    <>
      {/* HERO */}
      <section className="bg-grid overflow-hidden bg-teal text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-8 px-5 pb-14 pt-10 sm:pt-14">
          <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-5">
            <span className="self-start rounded-full border border-mint/35 bg-mint/10 px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#99F6E4]">
              {ui.heroBadge}
            </span>
            <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[56px]">
              {ui.heroTitle}
              <br />
              <span className="text-[#FF8A4C]">{ui.heroTitle2}</span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-[#C8E6EA]">{ui.heroText}</p>
            <dl className="flex flex-wrap gap-3">
              {[
                [String(topics.length), ui.statTopics],
                ["∞", ui.statQuestions],
                ["3", ui.statLanguages],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-white/10 px-4 py-2.5">
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-display text-2xl font-extrabold text-mint">
                    {value} <span className="text-sm font-bold text-[#C8E6EA]">{label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mx-auto flex-[1_1_260px] text-center">
            <Mascot size={260} mood="wow" className="float-y mx-auto h-auto w-[200px] sm:w-[250px]" />
          </div>
        </div>
      </section>

      {/* LEARN → PRACTICE → TEST → MASTER */}
      <section className="mx-auto max-w-6xl px-5 pt-10">
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ui.stages.map((stage, index) => (
            <li key={stage} className="flex gap-3 rounded-2xl border border-line bg-white p-4">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-lg font-extrabold ${stageStyles[index]}`}>
                {index + 1}
              </span>
              <div>
                <p className="font-display text-lg font-extrabold">{stage}</p>
                <p className="text-sm leading-relaxed text-body">{ui.stageText[index]}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 1 · CHOOSE YOUR CLASS */}
      <section className="mx-auto max-w-6xl px-5 pt-14">
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{ui.chooseClass}</h2>
        <p className="mb-6 mt-2 text-[17px] text-body">{ui.chooseClassText}</p>
        <LevelCards locale={lang} />
        <div className="mt-4">
          <LevelCards locale={lang} university />
          <p className="mt-2 text-sm font-semibold text-muted">{ui.advancedNote}</p>
        </div>
      </section>

      {/* 2 · STUCK? */}
      <section className="mx-auto max-w-6xl px-5 pt-14">
        <div className="grid items-start gap-6 rounded-[28px] bg-orange-soft p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight">{ui.struggle}</h2>
            <p className="mt-2 text-[17px] leading-relaxed text-[#5A2A10]">{ui.struggleText}</p>
          </div>
          <TopicSearch locale={lang} />
        </div>
      </section>

      {/* 3 · ALL TOPICS */}
      <section className="mx-auto max-w-6xl px-5 pt-14">
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{ui.allTopics}</h2>
        <p className="mb-4 mt-2 text-[17px] text-body">{ui.allTopicsText}</p>
        <div className="mb-6 flex flex-wrap gap-2">
          {levels.map((level) => (
            <span key={level.id} className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${levelStyle[level.id].soft} ${levelStyle[level.id].text}`}>
              <span className={`h-2.5 w-2.5 rounded-full ${levelStyle[level.id].solid}`} />
              {tr(level.name, lang)} · {tr(level.years, lang)}
            </span>
          ))}
        </div>
        <div className="mb-6 flex flex-wrap gap-2">
          {(["mastered", "proficient", "familiar", "attempted"] as const).map((status) => (
            <span key={status} className="flex items-center gap-1.5 text-xs font-semibold text-body">
              <StatusBadge locale={lang} status={status} /> {ui.statusHelp[status]}
            </span>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <div key={category.id} className="flex flex-col gap-3 rounded-[22px] border border-line bg-white p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-page text-2xl" aria-hidden="true">
                  {category.emoji}
                </span>
                <div>
                  <p className="text-xs font-extrabold text-muted">{category.no}</p>
                  <h3 className="font-display text-lg font-extrabold leading-tight">{tr(category.name, lang)}</h3>
                </div>
              </div>
              <ul className="flex flex-col gap-1.5">
                {topicsInCategory(category.id).map((topic) => (
                  <li key={topic.id}>
                    <Link
                      href={`/${lang}/math/topic/${topic.id}?level=${topic.levels[0]}`}
                      className="flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-[15px] font-semibold hover:bg-page"
                    >
                      <span className="flex min-w-0 flex-wrap items-center gap-1.5">
                        {tr(topic.title, lang)}
                        <StatusBadge locale={lang} topicId={topic.id} hideNone />
                      </span>
                      <span className="flex shrink-0 gap-1" aria-label={topic.levels.map((l) => tr(levels[l].years, lang)).join(", ")}>
                        {topic.levels.map((l) => (
                          <span key={l} className={`h-2.5 w-2.5 rounded-full ${levelStyle[l].solid}`} />
                        ))}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* BONUS: AI mistake hunt */}
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-14">
        <Link href={`/${lang}/play/ai-bohong`} className="group flex flex-wrap items-center gap-5 rounded-[26px] bg-cyan-soft p-6 transition hover:shadow-xl sm:p-8">
          <RobotIcon />
          <div className="min-w-[200px] flex-1">
            <h2 className="font-display text-2xl font-extrabold">{ui.spotAi}</h2>
            <p className="mt-1 text-[15px] leading-relaxed text-[#0B3B45]">{ui.spotAiText}</p>
          </div>
          <span className="rounded-xl bg-cyan px-5 py-3 font-extrabold text-white shadow-[0_4px_0_#0B5566]">{ui.play} →</span>
        </Link>
      </section>
    </>
  );
}
