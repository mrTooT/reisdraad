import type { Ref } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { WhyUs } from "./why-us";
import { SaveButton } from "~/components/save-button";
import { placeKey } from "~/saved/list";
import { Scene } from "~/components/scene";
import { destinationsPath } from "~/destinations/paths";
import type { Locale } from "~/i18n/config";
import { formatList, formatMonth } from "~/i18n/format";
import type { Match } from "./score";

/** Alleen wat de pagina nodig heeft, al in de juiste taal. De rest blijft op de server. */
export function toResult({ destination, ...match }: Match, locale: Locale) {
  const regions = destination.regions.filter(({ id }) => match.regionIds.includes(id));
  // Liefst een bijzondere plek in een gebied dat past bij de gekozen maand.
  const place =
    destination.places.find(({ region }) => match.regionIds.includes(region)) ??
    destination.places[0]!;
  return {
    id: destination.id,
    name: destination.name[locale],
    path: destinationsPath(locale, destination.slug[locale]),
    fit: match.fit,
    pros: match.pros,
    cons: match.cons,
    minimumWeeks: destination.weeks.minimum,
    regions: formatList(
      regions.map(({ name }) => name[locale]),
      locale,
    ),
    months: formatList(
      match.months.map((month) => formatMonth(month, locale)),
      locale,
    ),
    strong: match.strong,
    weak: match.weak,
    place: {
      key: placeKey(destination.id, place.id),
      name: place.name[locale],
      why: place.why[locale],
      // Zo staat deze plek op de landenpagina vooraan en is de speld groter.
      path: `${destinationsPath(locale, destination.slug[locale])}?place=${place.id}#places`,
    },
    downside: destination.downsides[0]!.text[locale],
  };
}

export type Result = ReturnType<typeof toResult>;

export function Results({ results, ref }: { results: Result[]; ref: Ref<HTMLHeadingElement> }) {
  const { t, i18n } = useTranslation();
  const wishes = (ids: Result["strong"]) =>
    formatList(
      ids.map((id) => t(`quiz.result.wish.${id}`)),
      i18n.language as Locale,
    );

  return (
    <>
      <h1
        ref={ref}
        tabIndex={-1}
        className="display text-5xl text-balance outline-none sm:text-6xl"
      >
        {results.length === 0
          ? t("quiz.result.none")
          : t("quiz.result.title", { count: results.length })}
      </h1>
      {results.length > 0 && (
        <p className="mt-3 text-lg">
          {t("quiz.result.why.teaser")}{" "}
          <a href="#why" className="font-semibold underline underline-offset-4">
            {t("quiz.result.why.link")}
          </a>
        </p>
      )}
      {results.length < 3 && <p className="mt-4 text-muted">{t("quiz.result.few")}</p>}
      <ol className="mt-6 grid gap-5">
        {results.map((result) => (
          <li key={result.id} className="frame overflow-hidden">
            <Scene id={result.id} className="block h-40 w-full" />
            <div className="border-t-[2.5px] border-ink p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="display text-4xl">{result.name}</h2>
                <p className={`stamp ${result.fit === "great" ? "bg-sun" : "bg-paper"}`}>
                  {t(`quiz.result.fit.${result.fit}`)}
                </p>
              </div>
              <ul className="ticks mt-3 grid gap-1.5">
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
              <h3 className="mt-4 font-semibold">{t("quiz.result.against")}</h3>
              <ul className="crosses mt-1.5 grid gap-1.5">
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
              <section className="tip mt-5">
                <h3 className="display text-2xl">
                  {t("quiz.result.place", { place: result.place.name })}
                </h3>
                <p className="mt-1.5">{result.place.why}</p>
                <Link to={result.place.path} className="button button-light mt-3 w-full">
                  {t("quiz.result.placeCta", { place: result.place.name })}
                </Link>
                <SaveButton place={result.place.key} name={result.place.name} className="mt-2" />
              </section>
              <Link to={result.path} className="button mt-5 w-full">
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
