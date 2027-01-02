import { useTranslation } from "react-i18next";
import AnswersIcon from "./icons/answers.svg?react";
import DownsidesIcon from "./icons/downsides.svg?react";
import PlacesIcon from "./icons/places.svg?react";
import SourcesIcon from "./icons/sources.svg?react";
import styles from "./why-us.module.css";

/** Elke reden moet waar zijn in de app van vandaag. Verandert de werking, pas dan ook de tekst aan. */
const reasons = [
  { key: "answers", Icon: AnswersIcon },
  { key: "downsides", Icon: DownsidesIcon },
  { key: "sources", Icon: SourcesIcon },
  { key: "places", Icon: PlacesIcon },
] as const;

export function WhyUs() {
  const { t } = useTranslation();
  return (
    <section id="why" aria-labelledby="why-title" className={styles.why}>
      <h2 id="why-title" className={`display ${styles.title}`}>
        {t("quiz.result.why.title")}
      </h2>
      <ul className={styles.reasons}>
        {reasons.map(({ key, Icon }) => (
          <li key={key} className={styles.reason}>
            <Icon aria-hidden className={styles.icon} />
            <div>
              <h3 className={`display ${styles.name}`}>{t(`quiz.result.why.${key}.title`)}</h3>
              <p className={styles.text}>{t(`quiz.result.why.${key}.text`)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
