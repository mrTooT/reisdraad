import { describe, expect, it } from "vitest";
import { defaultLocale, isAvailable, isLocale, localeFromPath, locales } from "../app/i18n/config";
import { createI18n, resources } from "../app/i18n/create-i18n";
import { formatDay, formatPrice } from "../app/i18n/format";

function leaves(value: object, prefix = ""): Record<string, string> {
  return Object.entries(value).reduce<Record<string, string>>((all, [key, child]) => {
    const path = `${prefix}${key}`;
    return typeof child === "string"
      ? { ...all, [path]: child }
      : { ...all, ...leaves(child, `${path}.`) };
  }, {});
}
const variables = (text: string) => (text.match(/{{\s*\w+\s*}}/g) ?? []).sort();

describe("vertalingen", () => {
  const source = leaves(resources[defaultLocale].translation);

  for (const [locale, { translation }] of Object.entries(resources)) {
    const target = leaves(translation);

    it(`${locale} heeft precies dezelfde sleutels als ${defaultLocale}`, () => {
      expect(Object.keys(target).sort()).toEqual(Object.keys(source).sort());
    });
    it(`${locale} heeft geen lege teksten en dezelfde variabelen`, () => {
      for (const [key, text] of Object.entries(target)) {
        expect(text.trim(), key).not.toBe("");
        expect(variables(text), key).toEqual(variables(source[key] ?? ""));
      }
    });
  }

  it("vult per markt de eigen merknaam in", () => {
    expect(createI18n("nl").t("meta.title")).toContain("Reisdraad");
    expect(createI18n("en").t("meta.title")).toContain("Wayloom");
  });
});

describe("taalkeuze", () => {
  it("herkent alleen ondersteunde talen", () => {
    expect(isLocale("nl")).toBe(true);
    expect(isLocale("toString")).toBe(false);
    expect(localeFromPath("/en/reis")).toBe("en");
    expect(localeFromPath("/onbekend")).toBe(defaultLocale);
  });
  it("verbergt talen die nog niet live zijn in productie", () => {
    expect(locales.nl.live).toBe(true);
    expect(isAvailable("en", false)).toBe(locales.en.live);
    expect(isAvailable("en", true)).toBe(true);
  });
});

describe("notatie", () => {
  it("schrijft datums en prijzen in de taal van de gebruiker", () => {
    expect(formatDay("2027-05-14", "nl")).toBe("vrijdag 14 mei");
    expect(formatDay("2027-05-14", "en")).toContain("Friday");
    expect(formatPrice(1250, "nl").replace(/\s/g, " ")).toBe("€ 1.250");
  });
});
