import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { PhoneIcon } from "@/components/brand/CaseIcons";
import BossChat from "@/components/BossChat";
import { isLocale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import { scenarioIds } from "@/data/scenarios";

// Boss level of Scam Hunter: chat live with an AI scammer and try not to get fooled.
export default async function BossPage({ params, searchParams }: PageProps<"/[lang]/boss">) {
  const { lang } = await params;
  const { scenario } = await searchParams;
  const suggested = scenarioIds.find((id) => id === scenario);
  if (!isLocale(lang)) notFound();
  const ui = getUI(lang);

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="mb-6 flex items-center gap-3">
        <Link
          href={`/${lang}/play/scam-hunter`}
          aria-label={ui.common.back}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white"
        >
          <ChevronLeft size={20} />
        </Link>
        <PhoneIcon size={52} />
        <h1 className="font-display text-2xl font-extrabold sm:text-3xl">{ui.chat.title}</h1>
      </div>
      <BossChat locale={lang} suggested={suggested} />
    </div>
  );
}
