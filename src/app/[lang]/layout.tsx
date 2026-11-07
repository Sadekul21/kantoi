import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Toaster } from "sonner";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { isLocale, locales } from "@/i18n/config";
import "../globals.css";

export const metadata: Metadata = {
  title: "KANTOI! — Catch the lie before it catches you",
  description:
    "Fun 1-minute games that teach Malaysian students to spot scams, fake news and AI mistakes. English, Bahasa Melayu and 中文.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0E3B43",
};

// Build the three language versions of every page ahead of time.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const htmlLang = lang === "zh" ? "zh-Hans" : lang;

  return (
    <html lang={htmlLang} data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Fredoka:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Noto+Sans+SC:wght@500;700&display=swap"
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <Navbar locale={lang} />
        <main className="flex-1">{children}</main>
        <Footer locale={lang} />
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
