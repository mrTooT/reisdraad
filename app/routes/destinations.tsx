import { useTranslation } from "react-i18next";
import { data, Link } from "react-router";
import { Scene } from "~/components/scene";
import { destinations } from "~/destinations/index.server";
import { destinationSegment, destinationsPath } from "~/destinations/paths";
import { toCard } from "~/destinations/view.server";
import { isLocale, localeFromPath } from "~/i18n/config";
import { createI18n } from "~/i18n/create-i18n";
import type { Route } from "./+types/destinations";

export function loader({ params, request }: Route.LoaderArgs) {
  const { locale } = params;
  // /nl/destinations bestaat niet: elke taal heeft een eigen adres.
  if (!isLocale(locale) || new URL(request.url).pathname.split("/")[2] !== destinationSegment[locale]) {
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
    <div className="mx-auto max-w-6xl px-5 pt-4 pb-16 sm:px-8">
      <h1 className="display max-w-[16ch] text-5xl sm:text-7xl">{t("destination.list.title")}</h1>
      <p className="mt-3 max-w-[52ch] text-lg">{t("destination.list.intro")}</p>
      <ul className="mt-8 grid gap-5 md:grid-cols-3">
        {cards.map((card) => (
          <li key={card.id} className="frame relative flex flex-col overflow-hidden">
            <Scene id={card.id} className="block h-44 w-full" />
            <div className="flex-1 border-t-[2.5px] border-ink p-5">
              <h2 className="display text-4xl">
                <Link to={destinationsPath(locale, card.slug)} className="after:absolute after:inset-0">
                  {card.name}
                </Link>
              </h2>
              <p className="mt-1.5">{card.summary}</p>
              <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                <dt className="text-muted">{t("destination.fact.when")}</dt>
                <dd className="font-semibold">{card.when}</dd>
                <dt className="text-muted">{t("destination.fact.budget")}</dt>
                <dd className="font-semibold">{card.budget}</dd>
                <dt className="text-muted">{t("destination.fact.weeks")}</dt>
                <dd className="font-semibold">{card.weeks}</dd>
              </dl>
            </div>
          </li>
        ))}
      </ul>
      <Link to={`/${locale}/quiz`} className="button mt-8">
        {t("destination.list.quiz")}
      </Link>
    </div>
  );
}
