import { useTranslation } from "react-i18next";
import styles from "./example-day.module.css";

const stops = ["travel", "do", "sleep"] as const;

/** Statisch voorbeeld. Wordt in de fase Onderweg vervangen door het echte Vandaag-scherm. */
export function ExampleDay() {
  const { t } = useTranslation();

  return (
    <section aria-label={t("today.label")} className={`frame ${styles.day}`}>
      <p className="muted">{t("today.day", { current: 5, total: 28 })}</p>
      <h2 className={`display ${styles.place}`}>{t("example.place")}</h2>
      <ol className={styles.thread}>
        {stops.map((stop) => (
          <li key={stop} className={styles.stop} data-stop={stop}>
            <h3 className={styles.title}>{t(`today.${stop}`)}</h3>
            <p className={styles.text}>{t(`example.${stop}`)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
