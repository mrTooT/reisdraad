import { colombia } from "./data/colombia";
import { japan } from "./data/japan";
import { vietnam } from "./data/vietnam";
import { destinationSchema } from "./schema";
import type { Destination } from "./destination.types";
import type { Locale } from "~/i18n/config.types";

/** Een fout in de data stopt de app bij het opstarten, niet pas bij een bezoeker. */
export const destinations: Destination[] = [japan, colombia, vietnam].map((destination) =>
  destinationSchema.parse(destination),
);

export function findDestination(slug: string, locale: Locale): Destination | undefined {
  return destinations.find((destination) => destination.slug[locale] === slug);
}
