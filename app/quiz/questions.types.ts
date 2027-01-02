import type { any, questions } from "./questions";

type Question = (typeof questions)[number];
type Answer<Q extends Question> =
  (Q["multiple"] extends true ? Q["options"][number][] : Q["options"][number]) | typeof any;

export type QuestionId = Question["id"];
/** Een ontbrekend antwoord is nog niet gegeven. "any" betekent: maakt niet uit. */
export type Answers = { [Q in Question as Q["id"]]?: Answer<Q> };
export type Focus = Extract<Question, { id: "focus" }>["options"][number];
