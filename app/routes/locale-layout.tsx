import { useMemo } from "react";
import { I18nextProvider } from "react-i18next";
import { data, Link, Outlet } from "react-router";
import { isAvailable, isLocale, locales } from "~/i18n/config";
import { destinationsPath } from "~/destinations/paths";
import { createI18n } from "~/i18n/create-i18n";
import type { Route } from "./+types/locale-layout";
import styles from "./locale-layout.module.css";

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
      <a className={styles.skip} href="#main">
        {i18n.t("nav.skip")}
      </a>
      <header className={`page ${styles.header}`}>
        <Link to={`/${locale}`} className={`display tap-link ${styles.brand}`}>
          {locales[locale].brand}
        </Link>
        <nav>
          <Link to={destinationsPath(locale)} className={`link tap-link ${styles.navLink}`}>
            {i18n.t("nav.destinations")}
          </Link>
        </nav>
      </header>
      <main id="main">
        <Outlet />
      </main>
    </I18nextProvider>
  );
}
