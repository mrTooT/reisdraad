import { useMemo } from "react";
import { I18nextProvider } from "react-i18next";
import { data, Outlet } from "react-router";
import { isAvailable, isLocale, locales } from "~/i18n/config";
import { createI18n } from "~/i18n/create-i18n";
import type { Route } from "./+types/locale-layout";

export function loader({ params }: Route.LoaderArgs) {
  const { locale } = params;
  if (!isLocale(locale) || !isAvailable(locale, import.meta.env.DEV)) {
    throw data(null, { status: 404 });
  }
  return { locale };
}

export default function LocaleLayout({ loaderData }: Route.ComponentProps) {
  const { locale } = loaderData;
  const i18n = useMemo(() => createI18n(locale), [locale]);

  return (
    <I18nextProvider i18n={i18n}>
      <a className="skip-link" href="#main">
        {i18n.t("nav.skip")}
      </a>
      <header className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
        <a href={`/${locale}`} className="text-xl font-bold tracking-tight">
          {locales[locale].brand}
        </a>
      </header>
      <main id="main">
        <Outlet />
      </main>
    </I18nextProvider>
  );
}
