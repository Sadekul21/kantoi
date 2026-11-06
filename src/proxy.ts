import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, type Locale } from "@/i18n/config";

// Pick a language from the browser's Accept-Language header.
function pickLocale(request: NextRequest): Locale {
  const header = request.headers.get("accept-language") ?? "";
  const wanted = header.toLowerCase();
  if (wanted.startsWith("ms") || wanted.includes("ms-my") || wanted.startsWith("id")) return "ms";
  if (wanted.startsWith("zh")) return "zh";
  return defaultLocale;
}

// Every page lives under /en, /ms or /zh. If someone opens a page
// without a language (for example "/" or "/semak"), send them to one.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstPart = pathname.split("/")[1] ?? "";

  if (isLocale(firstPart)) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${pickLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip API routes, Next.js internals and files like images or the favicon.
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
