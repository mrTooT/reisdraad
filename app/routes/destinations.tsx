import { useTranslation } from "react-i18next";
import { data, Link } from "react-router";
import { Scene } from "~/components/scene/scene";
import { destinations } from "~/destinations/index.server";
import { destinationSegment, destinationsPath } from "~/destinations/paths";
import { toCard } from "~/destinations/view.server";
import { isLocale, localeFromPath } from "~/i18n/config";
import { createI18n } from "~/i18n/create-i18n";
import type { Route } from "./+types/destinations";
import styles from "./destinations.module.css";

export function loader({ params, url }: Route.LoaderArgs) {
  const { locale } = params;
  // /nl/destinations bestaat niet: elke taal heeft een eigen adres.
  if (!isLocale(locale) || url.pathname.split("/")[2] !== destinationSegment[locale]) {
    throw data(null, { status: 404 });
  }
  const i18n = createI18n(locale);
  return { locale, cards: destinations.map((destination) => toCard(destination, locale, i18n)) };
}

export function meta({ location }: Route.MetaArgs) {
  const { t } = createI18n(localeFromPath(location.pathname));
  return [
    { title: t("destination.list.metaTitle") },
    { name: "description", content: t("destination.list.intro") },
  ];
}

export default function Destinations({ loaderData }: Route.ComponentProps) {
  const { locale, cards } = loaderData;
  const { t } = useTranslation();

  return (
    <div className={`page ${styles.destinations}`}>
      <h1 className={`display ${styles.title}`}>{t("destination.list.title")}</h1>
      <p className={styles.intro}>{t("destination.list.intro")}</p>
      <ul className={styles.list}>
        {cards.map((card) => (
          <li key={card.id} className={`frame ${styles.card}`}>
            <Scene id={card.id} className={styles.scene} />
            <div className={styles.body}>
              <h2 className={`display ${styles.name}`}>
                <Link to={destinationsPath(locale, card.slug)} className={styles.link}>
                  {card.name}
                </Link>
              </h2>
              <p className={styles.summary}>{card.summary}</p>
              <dl className={styles.facts}>
                <dt className="muted">{t("destination.fact.when")}</dt>
                <dd>{card.when}</dd>
                <dt className="muted">{t("destination.fact.budget")}</dt>
                <dd>{card.budget}</dd>
                <dt className="muted">{t("destination.fact.weeks")}</dt>
                <dd>{card.weeks}</dd>
              </dl>
            </div>
          </li>
        ))}
      </ul>
      <Link to={`/${locale}/quiz`} className={`button ${styles.quiz}`}>
        {t("destination.list.quiz")}
      </Link>
    </div>
  );
}
