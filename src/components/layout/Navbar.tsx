"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, LogOut, Trophy } from "lucide-react";
import Logo from "@/components/brand/Logo";
import { authClient } from "@/lib/auth-client";
import { setSignedIn, syncAccount } from "@/lib/accountSync";
import { locales, localeLabels, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";

export default function Navbar({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session } = authClient.useSession();
  const userId = session?.user.id;

  // On sign-in (and once per browser session), merge guest progress into the account.
  useEffect(() => {
    setSignedIn(Boolean(userId));
    if (!userId) return;
    const flag = `kantoi-synced-${userId}`;
    if (window.sessionStorage.getItem(flag)) return;
    syncAccount().then((ok) => {
      if (ok) window.sessionStorage.setItem(flag, "1");
    });
  }, [userId]);

  // Same page, different language: swap the first part of the URL.
  function pathFor(newLocale: Locale) {
    const parts = pathname.split("/");
    parts[1] = newLocale;
    return parts.join("/") || `/${newLocale}`;
  }

  async function handleSignIn() {
    await authClient.signIn.social({ provider: "google", callbackURL: pathname });
  }

  async function handleSignOut() {
    await authClient.signOut();
    setMenuOpen(false);
  }

  const links = [
    { href: `/${locale}/math`, label: ui.nav.math },
    { href: `/${locale}/tech`, label: ui.nav.tech },
    { href: `/${locale}/scams`, label: ui.nav.scams },
    { href: `/${locale}/semak`, label: ui.nav.semak },
    { href: `/${locale}/league`, label: ui.nav.league },
    { href: `/${locale}/family`, label: ui.nav.family },
  ];

  const languageSwitcher = (
    <div role="group" aria-label="Language" className="flex rounded-full border border-white/15 bg-white/10 p-1">
      {locales.map((item) => (
        <Link
          key={item}
          href={pathFor(item)}
          className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-bold transition ${
            item === locale ? "bg-white text-teal" : "text-cyan-soft hover:text-white"
          }`}
          onClick={(event) => {
            setMenuOpen(false);
            // Keep the query (?level=…) and #section when switching language.
            const extra = window.location.search + window.location.hash;
            if (extra) {
              event.preventDefault();
              router.push(pathFor(item) + extra);
            }
          }}
        >
          {localeLabels[item]}
        </Link>
      ))}
    </div>
  );

  const authButton = session ? (
    <div className="flex items-center gap-2">
      <Link
        href={`/${locale}/dashboard`}
        className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5 text-sm font-semibold text-white hover:bg-white/15"
        onClick={() => setMenuOpen(false)}
      >
        <Trophy size={16} aria-hidden="true" />
        <span className="max-w-28 truncate">{session.user.name?.split(" ")[0]}</span>
      </Link>
      <button
        onClick={handleSignOut}
        aria-label={ui.nav.signOut}
        className="rounded-xl bg-white/10 p-2.5 text-white hover:bg-white/15"
      >
        <LogOut size={16} />
      </button>
    </div>
  ) : (
    <button
      onClick={handleSignIn}
      className="whitespace-nowrap rounded-xl bg-orange px-4 py-2.5 text-sm font-extrabold text-white shadow-[0_3px_0_#C2410C] transition hover:brightness-105"
    >
      {ui.nav.signIn}
    </button>
  );

  return (
    <header className="bg-grid relative z-30 border-b border-white/10 bg-teal text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4">
        <Link href={`/${locale}`} aria-label="KANTOI! home">
          <Logo onDark size={42} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-4 whitespace-nowrap text-[14px] font-semibold xl:flex 2xl:gap-5 2xl:text-[15px]">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-cyan-soft transition hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          {languageSwitcher}
          {authButton}
        </div>

        <button
          className="rounded-xl bg-white/10 p-2.5 xl:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={ui.nav.menu}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 px-5 pb-5 xl:hidden">
          <nav aria-label="Mobile" className="flex flex-col py-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b border-white/10 py-3.5 text-base font-semibold text-cyan-soft"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            {languageSwitcher}
            {authButton}
          </div>
        </div>
      )}
    </header>
  );
}
