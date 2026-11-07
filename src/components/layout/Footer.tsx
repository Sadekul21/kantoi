import Link from "next/link";
import { Phone } from "lucide-react";
import { locales, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";

const languageNames: Record<Locale, string> = { en: "English", ms: "Bahasa Melayu", zh: "中文" };

export default function Footer({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const base = `/${locale}`;

  const columns = [
    {
      title: ui.footer.games,
      links: [
        { href: `${base}/math`, label: ui.nav.math },
        { href: `${base}/tech`, label: ui.nav.tech },
        { href: `${base}/play/ai-bohong`, label: ui.home.aiTitle },
        { href: `${base}/play/scam-hunter`, label: ui.home.scamTitle },
        { href: `${base}/play/fakta-auta`, label: ui.home.faktaTitle },
        { href: `${base}/daily`, label: ui.footer.daily },
      ],
    },
    {
      title: ui.footer.tools,
      links: [
        { href: `${base}/semak`, label: ui.home.semakTitle },
        { href: `${base}/scams`, label: ui.nav.scams },
        { href: `${base}/dashboard`, label: ui.nav.dashboard },
        { href: `${base}/league`, label: ui.nav.league },
        { href: `${base}/family`, label: ui.nav.family },
        { href: `${base}/info/teachers`, label: ui.nav.teachers },
      ],
    },
    {
      title: ui.footer.help,
      links: [
        { href: `${base}/info/report`, label: ui.footer.report },
        { href: `${base}/info/privacy`, label: ui.footer.privacy },
        { href: `${base}/info/about`, label: ui.footer.about },
        { href: `${base}/info/contact`, label: ui.footer.contact },
      ],
    },
  ];

  return (
    <>
      {/* Emergency bar: the most useful thing on the page if someone was just scammed */}
      <section className="bg-orange text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-7">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-orange-dark">
              <Phone size={22} aria-hidden="true" />
            </span>
            <div>
              <p className="text-lg font-extrabold">{ui.emergency.title}</p>
              <p className="text-[15px] text-orange-soft">{ui.emergency.text}</p>
            </div>
          </div>
          <a href="tel:997" className="rounded-xl bg-ink px-6 py-3.5 font-extrabold text-white hover:bg-black">
            {ui.emergency.cta}
          </a>
        </div>
      </section>

      <footer className="bg-teal-dark text-[#B9D3D7]">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 pb-8 pt-14">
          <div className="flex flex-wrap gap-10">
            <div className="min-w-[260px] flex-[999_1_300px]">
              <p className="font-logo text-3xl font-bold text-white">
                KANTOI<span className="text-[#FF8A4C]">!</span>
              </p>
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed">{ui.footer.tagline}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {locales.map((item) => (
                  <Link
                    key={item}
                    href={`/${item}`}
                    className={`rounded-full border border-[#2E5960] px-3.5 py-2 text-[13px] font-semibold ${
                      item === locale ? "bg-[#134049] text-white" : "hover:text-white"
                    }`}
                  >
                    {languageNames[item]}
                  </Link>
                ))}
              </div>
            </div>

            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title} className="flex flex-[1_1_160px] flex-col gap-3 text-[15px]">
                <p className="text-sm font-bold uppercase tracking-wide text-white">{column.title}</p>
                {column.links.map((link) => (
                  <Link key={link.href} href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                ))}
              </nav>
            ))}
          </div>

          <div className="flex flex-wrap justify-between gap-3 border-t border-[#1C4A52] pt-6 text-[13px] text-[#8FB3B8]">
            <span>© {new Date().getFullYear()} KANTOI!</span>
            <span>{ui.footer.disclaimer}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
