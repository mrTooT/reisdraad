import { useTranslation } from "react-i18next";
import { ExampleDay } from "~/components/example-day";
import { localeFromPath } from "~/i18n/config";
import { createI18n } from "~/i18n/create-i18n";
import type { Route } from "./+types/home";

export function meta({ location }: Route.MetaArgs) {
  const { t } = createI18n(localeFromPath(location.pathname));
  return [
    { title: t("meta.title") },
    { name: "description", content: t("meta.description") },
  ];
}

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 pt-8 pb-20 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:pt-16">
      <section>
        <h1 className="max-w-[14ch] text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:text-6xl">
          {t("home.title")}
        </h1>
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed">{t("home.intro")}</p>
        <p className="mt-6 max-w-[52ch] text-muted">{t("home.status")}</p>
      </section>
      <ExampleDay />
    </div>
  );
}
