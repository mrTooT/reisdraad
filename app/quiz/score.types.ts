import type { Destination } from "~/destinations/destination.types";
import type { Focus } from "./questions.types";
import type { fits } from "./score";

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
