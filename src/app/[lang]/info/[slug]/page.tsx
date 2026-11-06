import Link from "next/link";
import { notFound } from "next/navigation";
import Mascot from "@/components/brand/Mascot";
import { infoPages } from "@/data/info";
import { isLocale, tr } from "@/i18n/config";
import { getUI } from "@/i18n/ui";

export function generateStaticParams() {
  return Object.keys(infoPages).map((slug) => ({ slug }));
}

// Simple text pages: About, Privacy, For teachers, How to report, Contact.
export default async function InfoPage({ params }: PageProps<"/[lang]/info/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const page = infoPages[slug];
  if (!page) notFound();
  const ui = getUI(lang);

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <div className="flex items-center gap-4">
        <Mascot size={110} className="h-auto w-[90px] shrink-0" />
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{tr(page.title, lang)}</h1>
      </div>
      <div className="mt-8 flex flex-col gap-5">
        {page.sections.map((section, index) => (
          <section key={index} className="rounded-3xl border border-line bg-white p-6">
            <h2 className="font-display text-xl font-extrabold">{tr(section.heading, lang)}</h2>
            {section.body.map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex} className="mt-3 leading-relaxed text-body">
                {tr(paragraph, lang)}
              </p>
            ))}
          </section>
        ))}
      </div>
      <Link href={`/${lang}`} className="mt-8 inline-block font-bold text-cyan">
        ← {ui.common.backHome}
      </Link>
    </article>
  );
}
