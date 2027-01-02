import { useTranslation } from "react-i18next";
import { data, Link } from "react-router";
import { CountryMap } from "~/components/country-map/country-map";
import { SaveButton } from "~/components/save-button/save-button";
import { Scene } from "~/components/scene/scene";
import { findDestination } from "~/destinations/index.server";
import { destinationSegment, destinationsPath } from "~/destinations/paths";
import { ratings } from "~/destinations/schema";
import { toDetail } from "~/destinations/view.server";
import { isLocale } from "~/i18n/config";
import { createI18n } from "~/i18n/create-i18n";
import { formatList, formatMonth, formatMonthInitial } from "~/i18n/format";
import type { Route } from "./+types/destination";
import styles from "./destination.module.css";
import type { RegionMonthsProps, SourceLinksProps } from "./destination.types";

export function loader({ params, url }: Route.LoaderArgs) {
  const { locale, slug } = params;
  const destination =
    isLocale(locale) && url.pathname.split("/")[2] === destinationSegment[locale]
      ? findDestination(slug, locale)
      : undefined;
  if (!isLocale(locale) || !destination) throw data(null, { status: 404 });
  const i18n = createI18n(locale);
  const detail = toDetail(destination, locale, i18n, url.searchParams.get("place"));
  return {
    locale,
    detail,
    title: i18n.t("destination.metaTitle", { name: detail.name }),
  };
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return [];
  return [{ title: loaderData.title }, { name: "description", content: loaderData.detail.summary }];
}

export default function DestinationPage({ loaderData }: Route.ComponentProps) {
  const { locale, detail } = loaderData;
  const { t } = useTranslation();
  const facts = [
    { key: "when", value: detail.when, note: detail.whenNote, sources: detail.factSources.when },
    {
      key: "budget",
      value: detail.budget,
      note: detail.budgetNote,
      sources: detail.factSources.budget,
    },
    {
      key: "weeks",
      value: detail.weeks,
      note: detail.weeksNote,
      sources: detail.factSources.weeks,
    },
  ] as const;

  return (
    <article>
      <div className={styles.hero}>
        <Scene id={detail.id} className={styles.scene} />
        <header className={styles.intro}>
          <Link to={destinationsPath(locale)} className="link tap-link">
            {t("destination.back")}
          </Link>
          <h1 className={`display ${styles.name}`}>{detail.name}</h1>
          <p className={styles.summary}>{detail.summary}</p>
        </header>
      </div>
      <div className={`page ${styles.content}`}>
        <dl className={`frame ${styles.facts}`}>
          {facts.map(({ key, value, note, sources }) => (
            <div key={key} className={styles.fact}>
              <dt className="muted">{t(`destination.fact.${key}`)}</dt>
              <dd>
                <span className={`display ${styles.factValue}`}>{value}</span>
                <span className={styles.factNote}>
                  {note}
                  {"\u00a0"}
                  <SourceLinks ids={sources} />
                </span>
              </dd>
            </div>
          ))}
        </dl>
        <section className={`frame ${styles.notFor}`} aria-labelledby="not-for">
          <h2 id="not-for" className={`display ${styles.smallHeading}`}>
            {t("destination.fact.notFor")}
          </h2>
          <p className={styles.note}>{detail.notFor}</p>
        </section>

        <section className={`${styles.section} ${styles.places}`} aria-labelledby="places">
          <h2 id="places" className={`display ${styles.heading}`}>
            {t("destination.placesTitle")}
          </h2>
          <div className={`frame ${styles.map}`}>
            <CountryMap
              id={detail.id}
              size={detail.mapSize}
              places={detail.places}
              label={t("destination.mapLabel", {
                name: detail.name,
                places: formatList(
                  detail.places.map(({ name }) => name),
                  locale,
                ),
              })}
            />
          </div>
          <ul className={styles.placeList}>
            {detail.places.map((place) => (
              <li
                key={place.id}
                className={`frame ${styles.place}`}
                data-highlighted={place.highlighted || undefined}
              >
                <h3 className={`display ${styles.placeName}`}>{place.name}</h3>
                <p className="muted">{place.region}</p>
                <p className={styles.placeWhy}>
                  {place.why}
                  {"\u00a0"}
                  <SourceLinks ids={place.sources} />
                </p>
                <SaveButton place={place.key} name={place.name} className={styles.save} />
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="months">
          <h2 id="months" className={`display ${styles.heading}`}>
            {t("destination.monthsTitle")}
          </h2>
          <ul className={styles.legend}>
            {ratings.map((rating) => (
              <li key={rating} className={styles.legendItem}>
                <span
                  aria-hidden
                  className={`${styles.monthBar} ${styles.legendBar}`}
                  data-rating={rating}
                />
                {t(`destination.rating.${rating}`)}
              </li>
            ))}
          </ul>
          <div className={styles.regions}>
            {detail.regions.map((region) => (
              <RegionMonths key={region.id} region={region} locale={locale} />
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="downsides">
          <h2 id="downsides" className={`display ${styles.heading}`}>
            {t("destination.downsidesTitle")}
          </h2>
          <ul className={`crosses ${styles.downsides}`}>
            {detail.downsides.map(({ text, sources }) => (
              <li key={text}>
                {text}
                {"\u00a0"}
                <SourceLinks ids={sources} />
              </li>
            ))}
          </ul>
        </section>

        <section className={`${styles.section} ${styles.sources}`} aria-labelledby="sources">
          <h2 id="sources" className={`display ${styles.sourcesTitle}`}>
            {t("destination.sourcesTitle")}
          </h2>
          <p className={styles.note}>{t("destination.sourcesNote")}</p>
          <ol className={styles.sourceList}>
            {detail.sources.map((source, index) => (
              <li key={source.url} id={`source-${index + 1}`} className={styles.source}>
                <a href={source.url} className="link">
                  {source.publisher}: {source.title}
                </a>
                <span className={`muted ${styles.checked}`}>
                  {t("destination.checked", { date: source.checkedAt })}
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}

function RegionMonths({ region, locale }: RegionMonthsProps) {
  const { t } = useTranslation();
  return (
    <section className={`frame ${styles.region}`}>
      <h3 className={`display ${styles.smallHeading}`}>
        {region.name} <SourceLinks ids={region.sources} />
      </h3>
      <div aria-hidden className={styles.months}>
        {region.months.map(({ rating }, index) => (
          <div key={index}>
            <div className={styles.monthBar} data-rating={rating} />
            <div className={styles.monthInitial}>{formatMonthInitial(index + 1, locale)}</div>
          </div>
        ))}
      </div>
      <details className={styles.why}>
        <summary className={`link ${styles.whyToggle}`}>{t("destination.monthsWhy")}</summary>
        <ol className={styles.reasons}>
          {region.months.map(({ rating, reason }, index) => (
            <li key={index}>
              {t("destination.monthText", {
                month: formatMonth(index + 1, locale),
                rating: t(`destination.rating.${rating}`),
                reason: t(`destination.monthReason.${reason}`),
              })}
            </li>
          ))}
        </ol>
      </details>
    </section>
  );
}

/** Nummers die verwijzen naar de bronnen onderaan. */
function SourceLinks({ ids }: SourceLinksProps) {
  const { t } = useTranslation();
  return (
    <span className={`muted ${styles.sourceLinks}`}>
      {ids.map((id) => (
        <a
          key={id}
          href={`#source-${id}`}
          aria-label={t("destination.sourceNumber", { number: id })}
          className={styles.sourceLink}
        >
          {id}
        </a>
      ))}
    </span>
  );
}
