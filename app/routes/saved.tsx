import { useTranslation } from "react-i18next";
import { data, Link } from "react-router";
import { CountryMap } from "~/components/country-map";
import { SaveButton } from "~/components/save-button";
import { destinations } from "~/destinations/index.server";
import { maps } from "~/destinations/maps";
import { destinationsPath } from "~/destinations/paths";
import { isLocale, localeFromPath } from "~/i18n/config";
import { createI18n } from "~/i18n/create-i18n";
import { formatList } from "~/i18n/format";
import { placeKey } from "~/saved/list";
import { savedSegment } from "~/saved/paths";
import { readSaved } from "~/saved/saved.server";
import type { Route } from "./+types/saved";

export async function loader({ params, request, url }: Route.LoaderArgs) {
  const { locale } = params;
  if (!isLocale(locale) || url.pathname.split("/")[2] !== savedSegment[locale]) {
    throw data(null, { status: 404 });
  }
  const saved = await readSaved(request);
  const countries = destinations.flatMap((destination) => {
    const places = destination.places
      .filter(({ id }) => saved.includes(placeKey(destination.id, id)))
      .map(({ id, name, why }) => ({
        id,
        key: placeKey(destination.id, id),
        name: name[locale],
        why: why[locale],
      }));
    if (places.length === 0) return [];
    return {
      id: destination.id,
      name: destination.name[locale],
      path: destinationsPath(locale, destination.slug[locale]),
      map: maps[destination.id]!,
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
    <div className="mx-auto max-w-6xl px-5 pt-4 pb-16 sm:px-8">
      <h1 className="display text-5xl sm:text-7xl">{t("saved.title")}</h1>
      {countries.length === 0 ? (
        <>
          <p className="mt-3 max-w-[48ch] text-lg">{t("saved.empty")}</p>
          <Link to={`/${locale}/quiz`} className="button mt-6 w-full sm:w-auto">
            {t("home.cta")}
          </Link>
        </>
      ) : (
        <>
          <p className="mt-3 max-w-[52ch] text-lg">{t("saved.intro")}</p>
          {countries.map((country) => (
            <section key={country.id} aria-labelledby={`saved-${country.id}`} className="mt-10">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                <h2 id={`saved-${country.id}`} className="display text-4xl sm:text-5xl">
                  {country.name}
                </h2>
                <Link
                  to={country.path}
                  className="inline-flex min-h-11 items-center underline underline-offset-4"
                >
                  {t("quiz.result.more", { name: country.name })}
                </Link>
              </div>
              <div className="mt-3 grid gap-5 lg:grid-cols-2 lg:items-start">
                <div className="frame overflow-hidden">
                  <CountryMap
                    map={country.map}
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
                <ul className="grid gap-4">
                  {country.places.map((place) => (
                    <li key={place.id} className="frame p-4">
                      <h3 className="display text-3xl">{place.name}</h3>
                      <p className="mt-2">{place.why}</p>
                      <SaveButton place={place.key} name={place.name} className="mt-3" />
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
