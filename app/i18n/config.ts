import type { Locale } from "./config.types";

/**
 * Eén product, per markt een eigen merk.
 * Een nieuwe markt = een regel hier + een bestand in ./locales.
 */
export const locales = {
  nl: { brand: "Reisdraad", intl: "nl-NL", currency: "EUR", live: true },
  en: { brand: "Wayloom", intl: "en-GB", currency: "EUR", live: false },
} as const;

export const defaultLocale: Locale = "nl";

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && Object.hasOwn(locales, value);
}

/** Talen die nog niet live zijn, werken alleen tijdens het ontwikkelen. */
export function isAvailable(locale: Locale, dev: boolean): boolean {
  return locales[locale].live || dev;
}

export function localeFromPath(pathname: string): Locale {
  const first = pathname.split("/")[1];
  return isLocale(first) ? first : defaultLocale;
}
