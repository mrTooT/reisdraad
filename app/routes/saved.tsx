import { useTranslation } from "react-i18next";
import { data, Link } from "react-router";
import { CountryMap } from "~/components/country-map/country-map";
import { SaveButton } from "~/components/save-button/save-button";
import { destinations } from "~/destinations/index.server";
import { mapLayouts } from "~/destinations/map-layout";
import { destinationsPath } from "~/destinations/paths";
import { isLocale, localeFromPath } from "~/i18n/config";
import { createI18n } from "~/i18n/create-i18n";
import { formatList } from "~/i18n/format";
import { placeKey } from "~/saved/list";
import { savedSegment } from "~/saved/paths";
import { readSaved } from "~/saved/saved.server";
import type { Route } from "./+types/saved";
import styles from "./saved.module.css";

export async function loader({ params, request, url }: Route.LoaderArgs) {
  const { locale } = params;
  if (!isLocale(locale) || url.pathname.split("/")[2] !== savedSegment[locale]) {
    throw data(null, { status: 404 });
  }
  const saved = await readSaved(request);
  const countries = destinations.flatMap((destination) => {
    const layout = mapLayouts[destination.id]!;
    const places = destination.places
      .filter(({ id }) => saved.includes(placeKey(destination.id, id)))
      .map(({ id, name, why }) => ({
        id,
        key: placeKey(destination.id, id),
        name: name[locale],
        why: why[locale],
        pin: layout.pins[id]!,
      }));
    if (places.length === 0) return [];
    return {
      id: destination.id,
      name: destination.name[locale],
      path: destinationsPath(locale, destination.slug[locale]),
      mapSize: { width: layout.width, height: layout.height },
      places,
    };
  });
  return { locale, countries };
}

export function meta({ location }: Route.MetaArgs) {
  const { t } = createI18n(localeFromPath(location.pathname));
  return [{ title: t("saved.metaTitle") }, { name: "robots", content: "noindex" }];
}

export default function Saved({ loaderData }: Route.ComponentProps) {
  const { locale, countries } = loaderData;
  const { t } = useTranslation();

  return (
    <div className={`page ${styles.page}`}>
      <h1 className={`display ${styles.title}`}>{t("saved.title")}</h1>
      {countries.length === 0 ? (
        <>
          <p className={styles.intro}>{t("saved.empty")}</p>
          <Link to={`/${locale}/quiz`} className={`button ${styles.cta}`}>
            {t("home.cta")}
          </Link>
        </>
      ) : (
        <>
          <p className={styles.intro}>{t("saved.intro")}</p>
          {countries.map((country) => (
            <section
              key={country.id}
              aria-labelledby={`saved-${country.id}`}
              className={styles.country}
            >
              <div className={styles.head}>
                <h2 id={`saved-${country.id}`} className={`display ${styles.name}`}>
                  {country.name}
                </h2>
                <Link to={country.path} className="link tap-link">
                  {t("quiz.result.more", { name: country.name })}
                </Link>
              </div>
              <div className={styles.content}>
                <div className={`frame ${styles.map}`}>
                  <CountryMap
                    id={country.id}
                    size={country.mapSize}
                    places={country.places}
                    label={t("destination.mapLabel", {
                      name: country.name,
                      places: formatList(
                        country.places.map(({ name }) => name),
                        locale,
                      ),
                    })}
                  />
                </div>
                <ul className={styles.places}>
                  {country.places.map((place) => (
                    <li key={place.id} className={`frame ${styles.place}`}>
                      <h3 className={`display ${styles.placeName}`}>{place.name}</h3>
                      <p className={styles.why}>{place.why}</p>
                      <SaveButton place={place.key} name={place.name} className={styles.save} />
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </>
      )}
    </div>
  );
}
