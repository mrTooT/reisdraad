export const any = "any";

export const questions = [
  { id: "climate", options: ["snow", "sun", "mild"] },
  { id: "pace", options: ["active", "relaxed"] },
  { id: "focus", options: ["food", "nature", "culture", "beach"] },
  { id: "budget", options: ["low", "middle", "high"] },
  { id: "month", options: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"] },
  { id: "weeks", options: ["2", "3", "4", "6"] },
] as const;

export type QuestionId = (typeof questions)[number]["id"];
type Options = { [Q in (typeof questions)[number] as Q["id"]]: Q["options"][number] };
/** Een ontbrekend antwoord is nog niet gegeven. "any" betekent: maakt niet uit. */
export type Answers = { [Q in QuestionId]?: Options[Q] | typeof any };

/** Leest antwoorden uit de URL en stopt bij het eerste ontbrekende of ongeldige antwoord. */
export function readAnswers(params: URLSearchParams): Answers {
  const answers: Record<string, string> = {};
  for (const { id, options } of questions) {
    const value = params.get(id);
    if (value === null || (value !== any && !(options as readonly string[]).includes(value))) break;
    answers[id] = value;
  }
  return answers as Answers;
}

/** Index van de vraag die nu aan de beurt is. Gelijk aan het aantal vragen als alles is beantwoord. */
export function currentStep(answers: Answers): number {
  return Object.keys(answers).length;
}

/** Querystring met alleen de eerste antwoorden, bijvoorbeeld om een vraag terug te gaan. */
export function answersUntil(answers: Answers, count: number): string {
  const params = new URLSearchParams(Object.entries(answers).slice(0, count));
  return params.size > 0 ? `?${params}` : "";
}
