export const any = "any";

export const questions = [
  { id: "climate", multiple: false, options: ["snow", "sun", "mild"] },
  { id: "pace", multiple: false, options: ["active", "relaxed"] },
  {
    id: "focus",
    multiple: true,
    options: ["food", "nature", "wildlife", "culture", "cities", "beach"],
  },
  { id: "budget", multiple: false, options: ["low", "middle", "high"] },
  {
    id: "month",
    multiple: false,
    options: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
  },
  { id: "weeks", multiple: false, options: ["2", "3", "4", "6"] },
] as const;

type Question = (typeof questions)[number];
export type QuestionId = Question["id"];
type Answer<Q extends Question> =
  (Q["multiple"] extends true ? Q["options"][number][] : Q["options"][number]) | typeof any;
/** Een ontbrekend antwoord is nog niet gegeven. "any" betekent: maakt niet uit. */
export type Answers = { [Q in Question as Q["id"]]?: Answer<Q> };
export type Focus = Extract<Question, { id: "focus" }>["options"][number];

/** Leest antwoorden uit de URL en stopt bij het eerste ontbrekende of ongeldige antwoord. */
export function readAnswers(params: URLSearchParams): Answers {
  const answers: Record<string, string | string[]> = {};
  for (const { id, multiple, options } of questions) {
    const values = params.getAll(id);
    if (values.includes(any)) {
      answers[id] = any;
      continue;
    }
    // Vaste volgorde en geen dubbele, zodat dezelfde keuze altijd dezelfde uitkomst geeft.
    const chosen = options.filter((option) => values.includes(option));
    if (
      chosen.length === 0 ||
      values.some((value) => !(options as readonly string[]).includes(value))
    )
      break;
    answers[id] = multiple ? chosen : chosen[0]!;
  }
  return answers as Answers;
}

/** Index van de vraag die nu aan de beurt is. Gelijk aan het aantal vragen als alles is beantwoord. */
export function currentStep(answers: Answers): number {
  return Object.keys(answers).length;
}

/** Losse naam en waarde per antwoord, voor een URL of verborgen velden. */
export function answerEntries(answers: Answers): [string, string][] {
  return Object.entries(answers).flatMap(([id, value]) =>
    [value].flat().map((single): [string, string] => [id, single]),
  );
}

/** Querystring met alleen de eerste antwoorden, bijvoorbeeld om een vraag terug te gaan. */
export function answersUntil(answers: Answers, count: number): string {
  const first = Object.fromEntries(Object.entries(answers).slice(0, count)) as Answers;
  const params = new URLSearchParams(answerEntries(first));
  return params.size > 0 ? `?${params}` : "";
}
