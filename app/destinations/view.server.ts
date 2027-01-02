import type { i18n } from "i18next";
import { placeKey } from "~/saved/list";
import { formatDate, formatList, formatMonth, formatPrice } from "~/i18n/format";
import { mapLayouts } from "./map-layout";
import { bestMonths, monthRanges } from "./months";
import type { Locale } from "~/i18n/config.types";
import type { Destination } from "./destination.types";

/** Kort, voor een kaartje in een lijst. Alleen wat de pagina nodig heeft, al in de juiste taal. */
export function toCard(destination: Destination, locale: Locale, { t }: i18n) {
  const { dailyBudget, regions, weeks } = destination;
  const best = bestMonths(regions);
  const price = (amount: number) => formatPrice(amount, locale, dailyBudget.currency);
  const ranges = monthRanges(best.months).map(([from, to]) =>
    from === to
      ? formatMonth(from, locale)
      : t("destination.range", { from: formatMonth(from, locale), to: formatMonth(to, locale) }),
  );
  return {
    id: destination.id,
    slug: destination.slug[locale],
    name: destination.name[locale],
    summary: destination.summary[locale],
    when: formatList(ranges, locale),
    whenNote:
      best.good === regions.length
        ? t("destination.goodEverywhere")
        : t("destination.goodIn", { good: best.good, total: regions.length }),
    budget: t("destination.budgetSmart", {
      from: price(dailyBudget.smart.from),
      to: price(dailyBudget.smart.to),
    }),
    budgetNote: t("destination.budgetNote", {
      from: price(dailyBudget.comfortable.from),
      to: price(dailyBudget.comfortable.to),
    }),
    weeks: t("destination.weeksIdeal", { from: weeks.ideal[0], to: weeks.ideal[1] }),
    weeksNote: t("destination.weeksMinimum", { count: weeks.minimum }),
  };
}

export function toDetail(
  destination: Destination,
  locale: Locale,
  i18n: i18n,
  highlight: string | null = null,
) {
  const { pins, ...mapSize } = mapLayouts[destination.id]!;
  const sourceIds = Object.keys(destination.sources);
  const numbers = (ids: string[]) => ids.map((id) => sourceIds.indexOf(id) + 1);
  return {
    ...toCard(destination, locale, i18n),
    notFor: destination.notFor[locale],
    factSources: {
      when: numbers([...new Set(destination.regions.flatMap(({ sources }) => sources))]),
      budget: numbers(destination.dailyBudget.sources),
      weeks: numbers(destination.weeks.sources),
    },
    mapSize,
    // De plek waar je op tikte staat vooraan.
    places: [...destination.places]
      .sort((a, b) => Number(b.id === highlight) - Number(a.id === highlight))
      .map((place) => ({
        id: place.id,
        key: placeKey(destination.id, place.id),
        highlighted: place.id === highlight,
        pin: pins[place.id]!,
        name: place.name[locale],
        why: place.why[locale],
        region: destination.regions.find(({ id }) => id === place.region)!.name[locale],
        sources: numbers(place.sources),
      })),
    regions: destination.regions.map((region) => ({
      id: region.id,
      name: region.name[locale],
      months: region.months,
      sources: numbers(region.sources),
    })),
    downsides: destination.downsides.map((downside) => ({
      text: downside.text[locale],
      sources: numbers(downside.sources),
    })),
    sources: Object.values(destination.sources).map(({ title, publisher, url, checkedAt }) => ({
      title,
      publisher,
      url,
      checkedAt: formatDate(checkedAt, locale),
    })),
  };
}
