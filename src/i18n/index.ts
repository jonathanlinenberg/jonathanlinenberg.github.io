import en from "./en";
import es from "./es";

export const locales = { en: "English", es: "Español" } as const;
export type Locale = keyof typeof locales;
export const defaultLocale: Locale = "en";

const dictionaries = { en, es } satisfies Record<Locale, typeof en>;

export function getLocale(url: URL): Locale {
  const [, segment] = url.pathname.split("/");
  return segment && segment in locales ? (segment as Locale) : defaultLocale;
}

export function useTranslations(locale: Locale) {
  return dictionaries[locale];
}

/** Same page, other locale: swaps the leading `/<locale>` path segment. */
export function switchLocalePath(url: URL, target: Locale): string {
  const current = getLocale(url);
  return url.pathname.replace(new RegExp(`^/${current}(?=/|$)`), `/${target}`);
}
