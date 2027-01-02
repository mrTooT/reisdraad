import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { ExampleDay } from "~/components/example-day/example-day";
import { localeFromPath } from "~/i18n/config";
import { createI18n } from "~/i18n/create-i18n";
import { Landscape } from "~/quiz/landscape/landscape";
import type { Route } from "./+types/home";
import styles from "./home.module.css";
import type { Answers } from "~/quiz/questions.types";

/** Het landschap van de quiz, met een wandelaar en een ballon om zin te krijgen. */
const welcome: Answers = { pace: "active", month: "any", weeks: "any" };

export function meta({ location }: Route.MetaArgs) {
  const { t } = createI18n(localeFromPath(location.pathname));
  return [{ title: t("meta.title") }, { name: "description", content: t("meta.description") }];
}

export default function Home({ params }: Route.ComponentProps) {
  const { t } = useTranslation();

  return (
    <div className={styles.home}>
      <div className={styles.hero}>
        <Landscape answers={welcome} className={styles.landscape} />
        <section className={styles.intro}>
          <h1 className={`display ${styles.title}`}>{t("home.title")}</h1>
          <p className={styles.lead}>{t("home.intro")}</p>
          <Link to={`/${params.locale}/quiz`} className={`button ${styles.cta}`}>
            {t("home.cta")}
          </Link>
          <p className={`muted ${styles.status}`}>{t("home.status")}</p>
        </section>
      </div>
      <div className={styles.example}>
        <ExampleDay />
      </div>
    </div>
  );
}
