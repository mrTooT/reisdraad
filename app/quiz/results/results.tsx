import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { SaveButton } from "~/components/save-button/save-button";
import { Scene } from "~/components/scene/scene";
import type { Locale } from "~/i18n/config.types";
import { formatList } from "~/i18n/format";
import { WhyUs } from "../why-us/why-us";
import styles from "./results.module.css";
import type { Result, ResultsProps } from "./results.types";

export function Results({ results, ref }: ResultsProps) {
  const { t, i18n } = useTranslation();
  const wishes = (ids: Result["strong"]) =>
    formatList(
      ids.map((id) => t(`quiz.result.wish.${id}`)),
      i18n.language as Locale,
    );

  return (
    <>
      <h1 ref={ref} tabIndex={-1} className={`display ${styles.title}`}>
        {results.length === 0
          ? t("quiz.result.none")
          : t("quiz.result.title", { count: results.length })}
      </h1>
      {results.length > 0 && (
        <p className={styles.teaser}>
          {t("quiz.result.why.teaser")}{" "}
          <a href="#why" className={`link ${styles.why}`}>
            {t("quiz.result.why.link")}
          </a>
        </p>
      )}
      {results.length < 3 && <p className={`muted ${styles.few}`}>{t("quiz.result.few")}</p>}
      <ol className={styles.list}>
        {results.map((result) => (
          <li key={result.id} className={`frame ${styles.card}`}>
            <Scene id={result.id} className={styles.scene} />
            <div className={styles.body}>
              <div className={styles.head}>
                <h2 className={`display ${styles.name}`}>{result.name}</h2>
                <p className={`stamp ${styles.fit}`} data-fit={result.fit}>
                  {t(`quiz.result.fit.${result.fit}`)}
                </p>
              </div>
              <ul className={`ticks ${styles.pros}`}>
                {result.regions && (
                  <li>
                    {t("quiz.result.weather", { regions: result.regions, months: result.months })}
                  </li>
                )}
                {result.pros.map((pro) => (
                  <li key={pro}>
                    {t(`quiz.result.pro.${pro}`, { wishes: wishes(result.strong) })}
                  </li>
                ))}
              </ul>
              <h3 className={styles.against}>{t("quiz.result.against")}</h3>
              <ul className={`crosses ${styles.cons}`}>
                {result.cons.map((con) => (
                  <li key={con}>
                    {t(`quiz.result.con.${con}`, {
                      count: result.minimumWeeks,
                      months: result.months,
                      wishes: wishes(result.weak),
                    })}
                  </li>
                ))}
                <li>{result.downside}</li>
              </ul>
              <section className={styles.tip}>
                <h3 className={`display ${styles.tipTitle}`}>
                  {t("quiz.result.place", { place: result.place.name })}
                </h3>
                <p className={styles.tipText}>{result.place.why}</p>
                <Link to={result.place.path} className={`button button-light ${styles.tipButton}`}>
                  {t("quiz.result.placeCta", { place: result.place.name })}
                </Link>
                <SaveButton
                  place={result.place.key}
                  name={result.place.name}
                  className={styles.save}
                />
              </section>
              <Link to={result.path} className={`button ${styles.more}`}>
                {t("quiz.result.more", { name: result.name })}
              </Link>
            </div>
          </li>
        ))}
      </ol>
      {results.length > 0 && <WhyUs />}
    </>
  );
}
