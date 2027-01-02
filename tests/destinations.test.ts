import { describe, expect, it } from "vitest";
import { destinations, findDestination } from "../app/destinations/index.server";
import {
  destinationSchema,
  interests,
  monthReasons,
  ratings,
  type Destination,
} from "../app/destinations/schema";
import { mapWidth } from "../app/destinations/maps";
import { bestMonths, monthRanges } from "../app/destinations/months";
import { toDetail } from "../app/destinations/view.server";
import type { Locale } from "../app/i18n/config";
import { createI18n, resources } from "../app/i18n/create-i18n";

const messages = (change: (copy: Destination) => void) => {
  const copy = structuredClone(destinations[0]!);
  change(copy);
  const result = destinationSchema.safeParse(copy);
  return result.success ? null : result.error.issues.map((issue) => issue.message).join(" | ");
};

describe("bestemmingen", () => {
  it("bevat Japan, Colombia en Vietnam", () => {
    expect(destinations.map(({ id }) => id)).toEqual(["japan", "colombia", "vietnam"]);
  });
  it("vindt een bestemming op slug en taal", () => {
    expect(findDestination("vietnam", "nl")?.id).toBe("vietnam");
    expect(findDestination("bestaat-niet", "nl")).toBeUndefined();
  });
  it("noemt bij Vietnam alleen de maanden die in elk gebied goed zijn", () => {
    const { regions } = findDestination("vietnam", "nl")!;
    const everywhere = [...Array(12).keys()].filter((month) =>
      regions.every((region) => region.months[month]?.rating === "good"),
    );
    expect(everywhere).toEqual([1, 2, 3]);
  });
});

describe("controle op fouten", () => {
  it("keurt de ongewijzigde data goed", () => {
    expect(messages(() => {})).toBeNull();
  });
  it("weigert een feit zonder bron", () => {
    expect(messages((copy) => (copy.downsides[0]!.sources = []))).not.toBeNull();
    expect(messages((copy) => (copy.weeks.sources = ["weg"]))).toContain("onbekende bron: weg");
  });
  it("weigert een ontbrekende maand", () => {
    expect(messages((copy) => copy.regions[0]!.months.pop())).not.toBeNull();
  });
  it("weigert een ontbrekende of lege vertaling", () => {
    expect(
      messages((copy) => Reflect.deleteProperty(copy.places[0]!.why, "en")),
    ).not.toBeNull();
    expect(messages((copy) => (copy.places[0]!.why.en = " "))).not.toBeNull();
  });
  it("weigert een onbekend gebied, een onveilige link en een omgedraaid budget", () => {
    expect(messages((copy) => (copy.places[0]!.region = "maan"))).toContain("onbekend gebied");
    expect(
      messages((copy) => (copy.sources.climate!.url = "javascript:alert(1)")),
    ).not.toBeNull();
    expect(messages((copy) => (copy.dailyBudget.smart.to = 1))).not.toBeNull();
  });
});

describe("vertalingen van vaste waarden", () => {
  for (const [locale, { translation }] of Object.entries(resources)) {
    it(`${locale} heeft elke reden, beoordeling en interesse`, () => {
      const { monthReason, rating, interest } = translation.destination;
      expect(Object.keys(monthReason).sort()).toEqual([...monthReasons].sort());
      expect(Object.keys(rating).sort()).toEqual([...ratings].sort());
      expect(Object.keys(interest).sort()).toEqual([...interests].sort());
    });
  }
});

describe("beste maanden", () => {
  const best = (slug: string) => bestMonths(findDestination(slug, "nl")!.regions);

  it("kiest de maanden waarin de meeste gebieden goed zijn", () => {
    expect(best("vietnam")).toEqual({ good: 3, months: [2, 3, 4] });
    expect(best("japan")).toEqual({ good: 3, months: [10] });
    expect(best("colombia")).toEqual({ good: 2, months: [1, 2, 3, 8, 12] });
  });
  it("maakt reeksen, ook over de jaarwisseling", () => {
    expect(monthRanges([1, 2, 3, 8, 12])).toEqual([[12, 3], [8, 8]]);
    expect(monthRanges([2, 3, 4])).toEqual([[2, 4]]);
    expect(monthRanges([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])).toEqual([[1, 12]]);
  });
});

describe("bestemmingspagina", () => {
  for (const locale of Object.keys(resources) as Locale[]) {
    for (const destination of destinations) {
      it(`${destination.id} is compleet in ${locale}`, () => {
        const detail = toDetail(destination, locale, createI18n(locale));
        // Elke plek staat op de kaart, en binnen beeld.
        for (const { id } of detail.places) {
          const pin = detail.map.pins[id];
          expect(pin, id).toBeDefined();
          expect(pin!.x).toBeGreaterThan(0);
          expect(pin!.x).toBeLessThan(mapWidth);
          expect(pin!.y).toBeLessThan(detail.map.height);
        }
        // Elk bronnummer verwijst naar een bron onderaan de pagina.
        const numbers = [...detail.places, ...detail.regions, ...detail.downsides]
          .flatMap(({ sources }) => sources)
          .concat(Object.values(detail.factSources).flat());
        for (const number of numbers) expect(detail.sources[number - 1]).toBeDefined();
        expect(JSON.stringify(detail)).not.toContain("destination.");
      });
    }
  }
});
