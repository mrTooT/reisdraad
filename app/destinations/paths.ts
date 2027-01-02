import type { Locale } from "~/i18n/config.types";

/** Ook het vaste deel van de URL is per taal anders. */
export const destinationSegment: Record<Locale, string> = {
  nl: "bestemmingen",
  en: "destinations",
};

export function destinationsPath(locale: Locale, slug?: string): string {
  return ["", locale, destinationSegment[locale], slug]
    .filter((part) => part !== undefined)
    .join("/");
}
