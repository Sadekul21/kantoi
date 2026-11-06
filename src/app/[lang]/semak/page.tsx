import { notFound } from "next/navigation";
import { ShieldIcon } from "@/components/brand/CaseIcons";
import SemakChecker from "@/components/SemakChecker";
import { isLocale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";

export default async function SemakPage({ params }: PageProps<"/[lang]/semak">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getUI(lang);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-6 flex items-center gap-4">
        <ShieldIcon size={64} />
        <div>
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{ui.semak.title}</h1>
          <p className="font-semibold text-body">{ui.home.semakSub}</p>
        </div>
      </div>
      <SemakChecker locale={lang} />
    </div>
  );
}
