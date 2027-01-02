import { destinationsPath } from "~/destinations/paths";
import type { Locale } from "~/i18n/config.types";
import { placeKey } from "~/saved/list";
import { formatList, formatMonth } from "~/i18n/format";
import type { Match } from "../score.types";

/** Alleen wat de pagina nodig heeft, al in de juiste taal. De rest blijft op de server. */
export function toResult({ destination, ...match }: Match, locale: Locale) {
  const regions = destination.regions.filter(({ id }) => match.regionIds.includes(id));
  // Liefst een bijzondere plek in een gebied dat past bij de gekozen maand.
  const place =
    destination.places.find(({ region }) => match.regionIds.includes(region)) ??
    destination.places[0]!;
  return {
    id: destination.id,
    name: destination.name[locale],
    path: destinationsPath(locale, destination.slug[locale]),
    fit: match.fit,
    pros: match.pros,
    cons: match.cons,
    minimumWeeks: destination.weeks.minimum,
    regions: formatList(
      regions.map(({ name }) => name[locale]),
      locale,
    ),
    months: formatList(
      match.months.map((month) => formatMonth(month, locale)),
      locale,
    ),
    strong: match.strong,
    weak: match.weak,
    place: {
      key: placeKey(destination.id, place.id),
      name: place.name[locale],
      why: place.why[locale],
      // Zo staat deze plek op de landenpagina vooraan en is de speld groter.
      path: `${destinationsPath(locale, destination.slug[locale])}?place=${place.id}#places`,
    },
    downside: destination.downsides[0]!.text[locale],
  };
}
