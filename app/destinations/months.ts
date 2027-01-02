import type { Destination } from "./destination.types";

/** In hoeveel gebieden is het weer goed, per maand van januari tot en met december. */
export function goodRegionsPerMonth(regions: Destination["regions"]): number[] {
  return [...Array(12).keys()].map(
    (index) => regions.filter(({ months }) => months[index]!.rating === "good").length,
  );
}

/** De maanden waarin het in de meeste gebieden tegelijk goed is. */
export function bestMonths(regions: Destination["regions"]): { months: number[]; good: number } {
  const counts = goodRegionsPerMonth(regions);
  const good = Math.max(...counts);
  return { good, months: counts.flatMap((count, index) => (count === good ? [index + 1] : [])) };
}

/** Maakt van [1, 2, 3, 8, 12] de reeksen [12, 3] en [8, 8]. December loopt door in januari. */
export function monthRanges(months: number[]): [number, number][] {
  if (months.length === 12) return [[1, 12]];
  const chosen = new Set(months);
  const previous = (month: number) => (month === 1 ? 12 : month - 1);
  const next = (month: number) => (month === 12 ? 1 : month + 1);
  const ranges = months
    .filter((month) => !chosen.has(previous(month)))
    .map((start): [number, number] => {
      let end = start;
      while (chosen.has(next(end))) end = next(end);
      return [start, end];
    });
  // Een reeks over de jaarwisseling staat voorop.
  return ranges.sort(([a, aEnd], [b, bEnd]) => Number(bEnd < b) - Number(aEnd < a) || a - b);
}
