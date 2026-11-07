import { notFound } from "next/navigation";
import FamilyDashboard from "@/components/FamilyDashboard";
import { isLocale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";

export default async function FamilyPage({ params }: PageProps<"/[lang]/family">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getUI(lang);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{ui.family.title}</h1>
      <p className="mb-6 mt-1 font-semibold text-body">{ui.family.subtitle}</p>
      <section className="mb-6 rounded-3xl bg-berry-soft p-5 sm:p-6">
        <h2 className="mb-3 font-display text-lg font-extrabold text-berry">{ui.family.howTitle}</h2>
        <ol className="grid gap-3 sm:grid-cols-2">
          {ui.family.howSteps.map((step, index) => (
            <li key={step} className="flex gap-3 rounded-2xl bg-white p-3 text-[15px] leading-snug">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-berry text-sm font-extrabold text-white">{index + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </section>
      <FamilyDashboard locale={lang} />
    </div>
  );
}
