import { z } from "zod";
import { locales, type Locale } from "~/i18n/config";

const localeCodes = Object.keys(locales) as [Locale, ...Locale[]];

export const interests = [
  "art",
  "beach",
  "cities",
  "culture",
  "food",
  "hiking",
  "nature",
  "wildlife",
  "winterSports",
] as const;

export const ratings = ["good", "mixed", "poor"] as const;

/** Vaste redenen, zodat maanden en bestemmingen te vergelijken en te vertalen zijn. */
export const monthReasons = [
  "afternoonShowers",
  "blossom",
  "autumnColours",
  "beachWeather",
  "coldAndMisty",
  "coldAndSunny",
  "coolAndDry",
  "coolForBeach",
  "changeable",
  "drySeason",
  "floodRisk",
  "heavyRain",
  "highWater",
  "hotAndHumid",
  "lessRain",
  "lowWater",
  "mild",
  "mildAndDry",
  "mildSummer",
  "rainySeason",
  "snow",
  "typhoons",
] as const;

const text = z.record(z.enum(localeCodes), z.string().trim().min(1));
const sourceIds = z.array(z.string()).min(1);
const code = z.string().regex(/^[a-z]+(-[a-z]+)*$/);

const month = z.object({ rating: z.enum(ratings), reason: z.enum(monthReasons) });

const source = z.object({
  title: z.string().min(1),
  publisher: z.string().min(1),
  url: z.url({ protocol: /^https$/ }),
  checkedAt: z.iso.date(),
});

/** Bedrag per persoon per dag, zonder vlucht, in de munt van de bron. */
const range = z
  .object({ from: z.number().positive(), to: z.number().positive() })
  .refine(({ from, to }) => from < to, "from moet lager zijn dan to");

export const destinationSchema = z
  .object({
    id: code,
    slug: z.record(z.enum(localeCodes), code),
    name: text,
    /** Omschrijving in een zin, ook voor zoekmachines. */
    summary: text,
    /** Voor wie dit niets is. Moet volgen uit de nadelen hieronder, met hun bronnen. */
    notFor: text,
    countries: z.array(z.string().regex(/^[A-Z]{2}$/)).min(1),
    dailyBudget: z.object({
      currency: z.string().regex(/^[A-Z]{3}$/),
      smart: range,
      comfortable: range,
      sources: sourceIds,
    }),
    weeks: z
      .object({
        minimum: z.number().int().positive(),
        ideal: z.tuple([z.number().int().positive(), z.number().int().positive()]),
        sources: sourceIds,
      })
      .refine(
        ({ minimum, ideal }) => minimum <= ideal[0] && ideal[0] <= ideal[1],
        "de minimale reisduur mag niet langer zijn dan de ideale",
      ),
    interests: z.array(z.enum(interests)).min(1),
    regions: z
      .array(
        z.object({
          id: code,
          name: text,
          /** Januari tot en met december. */
          months: z.array(month).length(12),
          sources: sourceIds,
        }),
      )
      .min(1),
    places: z
      .array(
        z.object({
          id: code,
          region: code,
          name: text,
          why: text,
          sources: sourceIds,
        }),
      )
      .min(3),
    downsides: z.array(z.object({ text, sources: sourceIds })).min(2),
    sources: z.record(z.string(), source),
  })
  .superRefine((destination, context) => {
    const known = new Set(Object.keys(destination.sources));
    const used = new Set<string>();
    const facts = [
      destination.dailyBudget,
      destination.weeks,
      ...destination.regions,
      ...destination.places,
      ...destination.downsides,
    ];
    for (const id of facts.flatMap((fact) => fact.sources)) {
      used.add(id);
      if (!known.has(id)) context.addIssue({ code: "custom", message: `onbekende bron: ${id}` });
    }
    for (const id of known) {
      if (!used.has(id)) context.addIssue({ code: "custom", message: `ongebruikte bron: ${id}` });
    }

    const regions = new Set(destination.regions.map((region) => region.id));
    for (const place of destination.places) {
      if (!regions.has(place.region)) {
        context.addIssue({ code: "custom", message: `onbekend gebied: ${place.region}` });
      }
    }
  });

export type Destination = z.infer<typeof destinationSchema>;
export type MonthReason = (typeof monthReasons)[number];
export type MonthRating = z.infer<typeof month>;

export function good(reason: MonthReason): MonthRating {
  return { rating: "good", reason };
}
export function mixed(reason: MonthReason): MonthRating {
  return { rating: "mixed", reason };
}
export function poor(reason: MonthReason): MonthRating {
  return { rating: "poor", reason };
}
