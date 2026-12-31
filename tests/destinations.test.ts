import { describe, expect, it } from "vitest";
import { destinations, findDestination } from "../app/destinations/index.server";
import {
  destinationSchema,
  interests,
  monthReasons,
  ratings,
  type Destination,
} from "../app/destinations/schema";
import { resources } from "../app/i18n/create-i18n";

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
