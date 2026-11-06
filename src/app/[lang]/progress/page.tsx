import { notFound } from "next/navigation";
import ProgressView from "@/components/ProgressView";
import { isLocale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";

export default async function ProgressPage({ params }: PageProps<"/[lang]/progress">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getUI(lang);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-6 font-display text-3xl font-extrabold sm:text-4xl">{ui.progress.title}</h1>
      <ProgressView locale={lang} />
    </div>
  );
}
