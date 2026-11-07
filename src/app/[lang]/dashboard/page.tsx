import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Dashboard from "@/components/Dashboard";
import { isLocale } from "@/i18n/config";
import { getMathUI } from "@/math/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/dashboard">): Promise<Metadata> {
  const { lang } = await params;
  return { title: isLocale(lang) ? `${getMathUI(lang).dashTitle} · KANTOI!` : "Dashboard", robots: { index: false } };
}

// /en/dashboard — the only page (with Family Shield) that needs sign-in.
export default async function DashboardPage({ params }: PageProps<"/[lang]/dashboard">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-8">
      <Dashboard locale={lang} />
    </div>
  );
}
