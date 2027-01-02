import type { Destination, MonthReason } from "~/destinations/schema";
import { any, type Answers, type Focus } from "./questions";

const climates: Record<"snow" | "sun" | "mild", readonly MonthReason[]> = {
  snow: ["snow"],
  sun: ["beachWeather", "drySeason", "mildAndDry"],
  mild: ["mild", "mildAndDry", "mildSummer", "blossom", "autumnColours", "coolAndDry"],
};
const paces = {
  active: ["hiking", "winterSports", "wildlife"],
  relaxed: ["beach", "food", "art"],
} as const;
const focuses: Record<Focus, readonly string[]> = {
  food: ["food"],
  nature: ["nature"],
  wildlife: ["wildlife"],
  culture: ["culture", "art"],
  cities: ["cities"],
  beach: ["beach"],
};

/** Gemiddelde dag in dollars, waarbij smart.to het gemiddelde uit de bron is. */
const budgetLimits = { low: 80, middle: 160, high: Infinity };

export const fits = ["great", "partly"] as const;

export interface Match {
  destination: Destination;
  fit: (typeof fits)[number];
  score: number;
  /** Gebieden die passen bij de gekozen maand en het gekozen weer. */
  regionIds: string[];
  /** Maanden waarin het weer past. Kan het niet in de gekozen maand, dan staan hier de andere. */
  months: number[];
  pros: ("focus" | "pace" | "budget" | "weeks")[];
  cons: ("weather" | "focus" | "budget" | "weeks")[];
  /** Wat je belangrijk vindt: waar dit land sterk in is, en waarin minder. */
  strong: Focus[];
  weak: Focus[];
}

/** Geeft null als het gevraagde weer er in geen enkele maand is, zoals sneeuw in Vietnam. */
export function scoreDestination(destination: Destination, answers: Answers): Match | null {
  const {
    climate = any,
    pace = any,
    focus = any,
    budget = any,
    month = any,
    weeks = any,
  } = answers;
  const pros: Match["pros"] = [];
  const cons: Match["cons"] = [];
  let points = 0;
  let possible = 0;

  const allMonths = [...Array(12).keys()];
  const chosenMonths = month === any ? allMonths : [Number(month) - 1];
  const suits = (region: Destination["regions"][number], index: number) => {
    const { rating, reason } = region.months[index]!;
    return rating === "good" && (climate === any || climates[climate].includes(reason));
  };
  const regions = destination.regions.filter((region) =>
    chosenMonths.some((index) => suits(region, index)),
  );
  const goodMonths = allMonths.filter((index) =>
    destination.regions.some((region) => suits(region, index)),
  );
  if (goodMonths.length === 0) return null;
  const months =
    regions.length > 0 ? chosenMonths.filter((index) => goodMonths.includes(index)) : goodMonths;

  // Weer telt het zwaarst: een reis in de verkeerde maand maak je met de rest niet goed.
  if (climate !== any || month !== any) {
    possible += 5;
    if (regions.length > 0) points += 5;
    else {
      points += 2; // Een andere maand kiezen lost het op.
      cons.push("weather");
    }
  }

  const has = (wanted: readonly string[]) =>
    destination.interests.some((interest) => wanted.includes(interest));
  const wishes = focus === any ? [] : focus;
  const strong = wishes.filter((wish) => has(focuses[wish]));
  const weak = wishes.filter((wish) => !strong.includes(wish));
  if (wishes.length > 0) {
    // Meer wensen maken dit niet zwaarder dan het weer: het telt naar verhouding.
    possible += 3;
    points += (3 * strong.length) / wishes.length;
    if (strong.length > 0) pros.push("focus");
    if (weak.length > 0) cons.push("focus");
  }
  if (pace !== any) {
    possible += 1;
    if (has(paces[pace])) {
      points += 1;
      pros.push("pace");
    }
  }
  if (budget !== any) {
    possible += 2;
    if (destination.dailyBudget.smart.to <= budgetLimits[budget]) {
      points += 2;
      pros.push("budget");
    } else cons.push("budget");
  }
  if (weeks !== any) {
    possible += 2;
    if (Number(weeks) >= destination.weeks.minimum) {
      points += 2;
      pros.push("weeks");
    } else cons.push("weeks");
  }

  const score = possible === 0 ? 1 : points / possible;
  return {
    destination,
    score,
    // Wie veel aanvinkt, krijgt zelden alles. Mist er minder dan de helft, dan past het nog goed.
    fit:
      cons.every((con) => con === "focus") && weak.length * 2 < Math.max(wishes.length, 1)
        ? "great"
        : "partly",
    regionIds: regions.map(({ id }) => id),
    months: months.map((index) => index + 1),
    pros,
    cons,
    strong,
    weak,
  };
}

/** Hooguit drie, beste eerst. Een bestemming die te weinig past, valt af. */
export function findMatches(destinations: Destination[], answers: Answers): Match[] {
  return destinations
    .map((destination) => scoreDestination(destination, answers))
    .filter((match) => match !== null)
    .filter(({ score }) => score >= 0.4)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}
