import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { ExampleDay } from "~/components/example-day";
import { localeFromPath } from "~/i18n/config";
import { createI18n } from "~/i18n/create-i18n";
import { Landscape } from "~/quiz/landscape";
import type { Answers } from "~/quiz/questions";
import "~/quiz/quiz.css";
import type { Route } from "./+types/home";

/** Het landschap van de quiz, met een wandelaar en een ballon om zin te krijgen. */
const welcome: Answers = { pace: "active", month: "any", weeks: "any" };

export function meta({ location }: Route.MetaArgs) {
  const { t } = createI18n(localeFromPath(location.pathname));
  return [
    { title: t("meta.title") },
    { name: "description", content: t("meta.description") },
  ];
}

export default function Home({ params }: Route.ComponentProps) {
  const { t } = useTranslation();

  return (
    <div className="mx-auto max-w-6xl pb-20 lg:px-8">
      <div className="lg:mt-4 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12">
        <div className="home-hero lg:order-1">
          <Landscape answers={welcome} done={false} />
        </div>
        <section className="px-5 pt-6 sm:px-8 lg:p-0">
          <h1 className="display max-w-[14ch] text-6xl text-balance xl:text-7xl">
            {t("home.title")}
          </h1>
          <p className="mt-4 max-w-[52ch] text-lg">{t("home.intro")}</p>
          <Link to={`/${params.locale}/quiz`} className="button mt-6 w-full sm:w-auto">
            {t("home.cta")}
          </Link>
          <p className="mt-3 max-w-[52ch] text-muted">{t("home.status")}</p>
        </section>
      </div>
      <div className="mt-12 px-5 sm:px-8 lg:max-w-xl lg:px-0">
        <ExampleDay />
      </div>
    </div>
  );
}
