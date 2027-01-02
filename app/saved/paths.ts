import type { Locale } from "~/i18n/config";

export const savedSegment: Record<Locale, string> = { nl: "bewaard", en: "saved" };

export function savedPath(locale: Locale): string {
  return `/${locale}/${savedSegment[locale]}`;
}
