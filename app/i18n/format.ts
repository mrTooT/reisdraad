import { locales } from "./config";
import type { Locale } from "./config.types";

/** Datum zonder tijd ("2027-05-14"). UTC voorkomt dat de dag verspringt per tijdzone. */
export function formatDay(isoDate: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locales[locale].intl, {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

export function formatPrice(
  amount: number,
  locale: Locale,
  currency: string = locales[locale].currency,
): string {
  return new Intl.NumberFormat(locales[locale].intl, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatMonth(month: number, locale: Locale): string {
  return new Intl.DateTimeFormat(locales[locale].intl, { month: "long", timeZone: "UTC" }).format(
    new Date(Date.UTC(2027, month - 1, 1)),
  );
}

export function formatList(items: string[], locale: Locale): string {
  return new Intl.ListFormat(locales[locale].intl, { type: "conjunction" }).format(items);
}

/** Datum met jaar, bijvoorbeeld voor "gecontroleerd op". */
export function formatDate(isoDate: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locales[locale].intl, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

/** Eerste letter van de maand, voor boven een smalle kolom. */
export function formatMonthInitial(month: number, locale: Locale): string {
  return new Intl.DateTimeFormat(locales[locale].intl, {
    month: "narrow",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(2027, month - 1, 1)));
}
