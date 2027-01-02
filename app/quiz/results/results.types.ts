import type { Ref } from "react";
import type { toResult } from "./to-result";

export type Result = ReturnType<typeof toResult>;

export interface ResultsProps {
  results: Result[];
  /** Zo kan de quiz de focus op de kop zetten, zodat een schermlezer hem voorleest. */
  ref: Ref<HTMLHeadingElement>;
}
