import styles from "./landscape.module.css";
import LandscapeSvg from "./landscape.svg?react";
import type { LandscapeProps } from "./landscape.types";

/**
 * Versiering: laat zien wat je hebt gekozen. De antwoorden zelf staan ook in tekst op de pagina.
 * De tekening staat in landscape.svg. Welke laag je ziet, bepaalt landscape.module.css.
 */
export function Landscape({ answers, className = "" }: LandscapeProps) {
  const { climate, pace, focus, budget, month, weeks } = answers;
  return (
    <LandscapeSvg
      aria-hidden
      className={`${styles.landscape} ${className}`}
      data-climate={climate}
      data-pace={pace}
      data-focus={[focus].flat().join(" ")}
      data-budget={budget}
      data-month={month}
      data-weeks={weeks}
    />
  );
}
