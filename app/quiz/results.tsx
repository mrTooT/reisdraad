import type { Ref } from "react";
import { useTranslation } from "react-i18next";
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
    fit: match.fit,
    pros: match.pros,
    cons: match.cons,
    minimumWeeks: destination.weeks.minimum,
    regions: formatList(regions.map(({ name }) => name[locale]), locale),
    months: formatList(match.months.map((month) => formatMonth(month, locale)), locale),
    place: { name: place.name[locale], why: place.why[locale] },
    downside: destination.downsides[0]!.text[locale],
  };
}

export type Result = ReturnType<typeof toResult>;

export function Results({ results, ref }: { results: Result[]; ref: Ref<HTMLHeadingElement> }) {
  const { t } = useTranslation();

  return (
    <>
      <h1
        ref={ref}
        tabIndex={-1}
        className="text-4xl leading-tight font-bold tracking-tight text-balance outline-none sm:text-5xl"
      >
        {results.length === 0
          ? t("quiz.result.none")
          : t("quiz.result.title", { count: results.length })}
      </h1>
      {results.length < 3 && <p className="mt-4 text-muted">{t("quiz.result.few")}</p>}
      <ol className="mt-8 grid gap-4">
        {results.map((result) => (
          <li key={result.id} className="rounded-3xl bg-surface p-6">
            <h2 className="text-3xl font-bold tracking-tight">{result.name}</h2>
            <p className="mt-1 font-semibold">{t(`quiz.result.fit.${result.fit}`)}</p>
            <ul className="mt-4 grid list-disc gap-1.5 pl-5 leading-relaxed">
              {result.regions && (
                <li>
                  {t("quiz.result.weather", { regions: result.regions, months: result.months })}
                </li>
              )}
              {result.pros.map((pro) => (
                <li key={pro}>{t(`quiz.result.pro.${pro}`)}</li>
              ))}
            </ul>
            <h3 className="mt-4 font-bold">{t("quiz.result.against")}</h3>
            <ul className="mt-1.5 grid list-disc gap-1.5 pl-5 leading-relaxed">
              {result.cons.map((con) => (
                <li key={con}>{t(`quiz.result.con.${con}`, {
                    count: result.minimumWeeks,
                    months: result.months,
                  })}</li>
              ))}
              <li>{result.downside}</li>
            </ul>
            <h3 className="mt-4 font-bold">{t("quiz.result.place", { place: result.place.name })}</h3>
            <p className="mt-1.5 leading-relaxed">{result.place.why}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
