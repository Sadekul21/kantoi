import { notFound } from "next/navigation";
import FamilyPlay from "@/components/FamilyPlay";
import { isLocale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";

// The page a family member opens from the WhatsApp link.
export default async function FamilyPlayPage({ params }: PageProps<"/[lang]/family/[id]">) {
  const { lang, id } = await params;
  if (!isLocale(lang)) notFound();
  const ui = getUI(lang);

  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <h1 className="mb-6 text-center font-display text-3xl font-extrabold">{ui.family.title}</h1>
      <FamilyPlay locale={lang} id={id} />
    </div>
  );
}
