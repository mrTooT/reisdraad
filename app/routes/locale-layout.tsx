import { useMemo } from "react";
import { I18nextProvider } from "react-i18next";
import { data, Link, Outlet } from "react-router";
import { isAvailable, isLocale, locales } from "~/i18n/config";
import { destinationsPath } from "~/destinations/paths";
import { createI18n } from "~/i18n/create-i18n";
import { HeartIcon } from "~/components/save-button";
import { savedPath } from "~/saved/paths";
import { readSaved } from "~/saved/saved.server";
import type { Route } from "./+types/locale-layout";

export async function loader({ params, request }: Route.LoaderArgs) {
  const { locale } = params;
  if (!isLocale(locale) || !isAvailable(locale, import.meta.env.DEV)) {
    throw data(null, { status: 404 });
  }
  return { locale, saved: await readSaved(request) };
}

export default function LocaleLayout({ loaderData }: Route.ComponentProps) {
  const { locale, saved } = loaderData;
  const i18n = useMemo(() => createI18n(locale), [locale]);

  return (
    <I18nextProvider i18n={i18n}>
      <a className="skip-link" href="#main">
        {i18n.t("nav.skip")}
      </a>
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-5 py-2 sm:px-8">
        <Link to={`/${locale}`} className="display inline-flex min-h-11 items-center text-3xl">
          {locales[locale].brand}
        </Link>
        <nav className="flex items-center gap-x-5">
          <Link
            to={destinationsPath(locale)}
            className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
          >
            {i18n.t("nav.destinations")}
          </Link>
          <Link
            to={savedPath(locale)}
            aria-label={i18n.t("nav.saved", { count: saved.length })}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 font-semibold"
          >
            <HeartIcon filled={saved.length > 0} className="w-6" />
            {saved.length > 0 && saved.length}
          </Link>
        </nav>
      </header>
      <main id="main">
        <Outlet />
      </main>
    </I18nextProvider>
  );
}
