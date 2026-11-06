// The three languages KANTOI! supports.
export const locales = ["en", "ms", "zh"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

// Short labels for the language switcher.
export const localeLabels: Record<Locale, string> = {
  en: "EN",
  ms: "BM",
  zh: "中文",
};

// Every piece of game content is written once in all three languages.
export type Text = Record<Locale, string>;

// Pick the right language from a Text object.
export function tr(text: Text, locale: Locale) {
  return text[locale] ?? text.en;
}
