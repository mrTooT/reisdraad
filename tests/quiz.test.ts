import { describe, expect, it } from "vitest";
import { destinations } from "../app/destinations/index.server";
import { resources } from "../app/i18n/create-i18n";
import { answersUntil, currentStep, questions, readAnswers } from "../app/quiz/questions";
import { findMatches } from "../app/quiz/score";

const read = (query: string) => readAnswers(new URLSearchParams(query));
const all = (query: string) => {
  const answers = read(query);
  expect(currentStep(answers)).toBe(questions.length);
  return findMatches(destinations, answers);
};

describe("antwoorden in de URL", () => {
  it("bewaart geldige antwoorden en stopt bij een gat of onzin", () => {
    expect(read("climate=sun&pace=active")).toEqual({ climate: "sun", pace: "active" });
    expect(read("climate=sun&focus=food")).toEqual({ climate: "sun" });
    expect(read("climate=<script>&pace=active")).toEqual({});
  });
  it("leest meerdere wensen, in vaste volgorde en zonder dubbele", () => {
    const start = "climate=any&pace=any";
    expect(read(`${start}&focus=beach&focus=food&focus=food`).focus).toEqual(["food", "beach"]);
    expect(read(`${start}&focus=food&focus=any`).focus).toBe("any");
    expect(read(`${start}&focus=food&focus=onzin`).focus).toBeUndefined();
    expect(read(`${start}&next=focus`).focus).toBeUndefined();
  });
  it("bewaart meerdere wensen bij teruggaan", () => {
    const answers = read("climate=any&pace=any&focus=food&focus=beach&budget=low");
    expect(answersUntil(answers, 3)).toBe("?climate=any&pace=any&focus=food&focus=beach");
  });
  it("kan een vraag terug", () => {
    expect(answersUntil(read("climate=sun&pace=any"), 1)).toBe("?climate=sun");
    expect(answersUntil(read("climate=sun"), 0)).toBe("");
  });
});

describe("uitkomst", () => {
  it("geeft drie bestemmingen als alles goed is", () => {
    expect(all("climate=any&pace=any&focus=any&budget=any&month=any&weeks=any")).toHaveLength(3);
  });
  it("stuurt sneeuw in februari naar Hokkaido", () => {
    const [first] = all("climate=snow&pace=active&focus=nature&budget=high&month=2&weeks=3");
    expect(first).toMatchObject({
      destination: { id: "japan" },
      fit: "great",
      regionIds: ["hokkaido"],
    });
  });
  it("zet Japan niet bovenaan voor een voordelige strandvakantie in de zon", () => {
    const matches = all("climate=sun&pace=relaxed&focus=beach&budget=low&month=3&weeks=4");
    expect(
      matches
        .slice(0, 2)
        .map(({ destination }) => destination.id)
        .sort(),
    ).toEqual(["colombia", "vietnam"]);
  });
  it("zegt per wens of een land er sterk in is", () => {
    const matches = all(
      "climate=any&pace=any&focus=food&focus=wildlife&focus=nature&budget=any&month=any&weeks=any",
    );
    const byId = Object.fromEntries(matches.map((match) => [match.destination.id, match]));
    expect(byId.vietnam).toMatchObject({
      strong: ["food", "nature"],
      weak: ["wildlife"],
      fit: "great",
    });
    expect(byId.colombia).toMatchObject({ strong: ["nature", "wildlife"], weak: ["food"] });
  });
  it("noemt een land niet goed passend als je enige wens er niet is", () => {
    const matches = all("climate=any&pace=any&focus=wildlife&budget=any&month=any&weeks=any");
    expect(matches[0]).toMatchObject({ destination: { id: "colombia" }, fit: "great" });
    for (const { fit } of matches.slice(1)) expect(fit).toBe("partly");
  });
  it("waarschuwt als de reis te kort is", () => {
    const vietnam = all("climate=sun&pace=any&focus=food&budget=low&month=3&weeks=2").find(
      ({ destination }) => destination.id === "vietnam",
    );
    expect(vietnam?.cons).toContain("weeks");
    expect(vietnam?.fit).toBe("partly");
  });
  it("noemt alleen landen met sneeuw als je sneeuw wilt", () => {
    const matches = all("climate=snow&pace=active&focus=nature&budget=low&month=2&weeks=4");
    expect(matches.map(({ destination }) => destination.id)).toEqual(["japan"]);
  });
  it("noemt een betere maand als sneeuw in juli niet kan", () => {
    const [japan] = all("climate=snow&pace=any&focus=any&budget=any&month=7&weeks=any");
    expect(japan).toMatchObject({ fit: "partly", regionIds: [], months: [1, 2] });
    expect(japan?.cons).toContain("weather");
  });
  it("geeft voor elk antwoord op weer en maand een uitkomst", () => {
    for (const climate of ["snow", "sun", "mild", "any"])
      for (let month = 1; month <= 12; month++)
        expect(
          all(`climate=${climate}&pace=any&focus=any&budget=any&month=${month}&weeks=any`).length,
          `${climate} ${month}`,
        ).toBeGreaterThan(0);
  });
});

describe("teksten", () => {
  for (const [locale, { translation }] of Object.entries(resources)) {
    it(`${locale} heeft een tekst voor elk antwoord`, () => {
      for (const { id, options } of questions) {
        const texts: Record<string, string> = translation.quiz[id];
        expect(texts.question).toBeTruthy();
        if (id !== "month")
          for (const option of options) expect(texts[option], option).toBeTruthy();
      }
    });
  }
});
