import { useTranslation } from "react-i18next";
import { data, Link } from "react-router";
import { CountryMap } from "~/components/country-map";
import { SaveButton } from "~/components/save-button";
import { Scene } from "~/components/scene";
import { findDestination } from "~/destinations/index.server";
import { destinationSegment, destinationsPath } from "~/destinations/paths";
import { ratings } from "~/destinations/schema";
import { toDetail } from "~/destinations/view.server";
import { isLocale, type Locale } from "~/i18n/config";
import { createI18n } from "~/i18n/create-i18n";
import { formatList, formatMonth, formatMonthInitial } from "~/i18n/format";
import type { Route } from "./+types/destination";

export function loader({ params, url }: Route.LoaderArgs) {
  const { locale, slug } = params;
  const destination =
    isLocale(locale) && url.pathname.split("/")[2] === destinationSegment[locale]
      ? findDestination(slug, locale)
      : undefined;
  if (!isLocale(locale) || !destination) throw data(null, { status: 404 });
  const i18n = createI18n(locale);
  const detail = toDetail(
    destination,
    locale,
    i18n,
    url.searchParams.get("place"),
  );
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
      <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-10 lg:px-8 lg:pt-4">
        <Scene
          id={detail.id}
          className="block h-64 w-full border-y-[2.5px] border-ink sm:h-96 lg:order-1 lg:rounded-lg lg:border-x-[2.5px]"
        />
        <header className="px-5 pt-5 sm:px-8 lg:p-0">
          <Link
            to={destinationsPath(locale)}
            className="inline-flex min-h-11 items-center underline underline-offset-4"
          >
            {t("destination.back")}
          </Link>
          <h1 className="display text-7xl sm:text-8xl">{detail.name}</h1>
          <p className="mt-2 max-w-[40ch] text-xl">{detail.summary}</p>
        </header>
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <dl className="frame mt-6 grid divide-y-[2.5px] divide-ink sm:grid-cols-3 sm:divide-x-[2.5px] sm:divide-y-0">
          {facts.map(({ key, value, note, sources }) => (
            <div key={key} className="p-4">
              <dt className="text-muted">{t(`destination.fact.${key}`)}</dt>
              <dd>
                <span className="display block text-3xl">{value}</span>
                <span className="mt-1 block">
                  {note}
                  {"\u00a0"}
                  <SourceLinks ids={sources} />
                </span>
              </dd>
            </div>
          ))}
        </dl>
        <section className="frame mt-4 bg-sun p-4" aria-labelledby="not-for">
          <h2 id="not-for" className="display text-2xl">
            {t("destination.fact.notFor")}
          </h2>
          <p className="mt-1">{detail.notFor}</p>
        </section>

        <section
          className="mt-12 grid gap-6 lg:grid-cols-2 lg:items-start"
          aria-labelledby="places"
        >
          <h2 id="places" className="display scroll-mt-4 text-4xl sm:text-5xl lg:col-span-2">
            {t("destination.placesTitle")}
          </h2>
          <div className="frame overflow-hidden">
            <CountryMap
              map={detail.map}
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
          <ul className="grid gap-4">
            {detail.places.map((place) => (
              <li key={place.id} className={`frame p-4 ${place.highlighted ? "bg-sun" : ""}`}>
                <h3 className="display text-3xl">{place.name}</h3>
                <p className="text-muted">{place.region}</p>
                <p className="mt-2">
                  {place.why}
                  {"\u00a0"}
                  <SourceLinks ids={place.sources} />
                </p>
                <SaveButton place={place.key} name={place.name} className="mt-3" />
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="months">
          <h2 id="months" className="display text-4xl sm:text-5xl">
            {t("destination.monthsTitle")}
          </h2>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {ratings.map((rating) => (
              <li key={rating} className="flex items-end gap-2">
                <span aria-hidden className="month-bar !h-6 w-4" data-rating={rating} />
                {t(`destination.rating.${rating}`)}
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-4 lg:grid-cols-3 lg:items-start">
            {detail.regions.map((region) => (
              <RegionMonths key={region.id} region={region} locale={locale} />
            ))}
          </div>
        </section>

        <section className="mt-12" aria-labelledby="downsides">
          <h2 id="downsides" className="display text-4xl sm:text-5xl">
            {t("destination.downsidesTitle")}
          </h2>
          <ul className="crosses mt-4 grid max-w-[65ch] gap-3 text-lg">
            {detail.downsides.map(({ text, sources }) => (
              <li key={text}>
                {text}
                {"\u00a0"}
                <SourceLinks ids={sources} />
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 border-t-[2.5px] border-ink pt-6" aria-labelledby="sources">
          <h2 id="sources" className="display text-3xl">
            {t("destination.sourcesTitle")}
          </h2>
          <p className="mt-1">{t("destination.sourcesNote")}</p>
          <ol className="mt-4 grid list-decimal gap-3 pl-6">
            {detail.sources.map((source, index) => (
              <li key={source.url} id={`source-${index + 1}`} className="scroll-mt-6 pl-1">
                <a href={source.url} className="underline underline-offset-4">
                  {source.publisher}: {source.title}
                </a>
                <span className="block text-muted">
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

type Region = Route.ComponentProps["loaderData"]["detail"]["regions"][number];

function RegionMonths({ region, locale }: { region: Region; locale: Locale }) {
  const { t } = useTranslation();
  return (
    <section className="frame p-4">
      <h3 className="display text-2xl">
        {region.name} <SourceLinks ids={region.sources} />
      </h3>
      <div aria-hidden className="months mt-3">
        {region.months.map(({ rating }, index) => (
          <div key={index}>
            <div className="month-bar" data-rating={rating} />
            <div className="mt-1 text-center text-sm font-semibold">
              {formatMonthInitial(index + 1, locale)}
            </div>
          </div>
        ))}
      </div>
      <details className="mt-2">
        <summary className="flex min-h-11 cursor-pointer items-center underline underline-offset-4">
          {t("destination.monthsWhy")}
        </summary>
        <ol className="grid gap-1">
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
function SourceLinks({ ids }: { ids: number[] }) {
  const { t } = useTranslation();
  return (
    <span className="font-sans text-sm font-normal tracking-normal whitespace-nowrap text-muted">
      {ids.map((id) => (
        <a
          key={id}
          href={`#source-${id}`}
          aria-label={t("destination.sourceNumber", { number: id })}
          className="px-1 py-2 underline underline-offset-2"
        >
          {id}
        </a>
      ))}
    </span>
  );
}
