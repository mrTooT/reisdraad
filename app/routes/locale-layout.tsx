import { useMemo } from "react";
import { I18nextProvider } from "react-i18next";
import { data, Link, Outlet } from "react-router";
import { isAvailable, isLocale, locales } from "~/i18n/config";
import { destinationsPath } from "~/destinations/paths";
import { createI18n } from "~/i18n/create-i18n";
import HeartIcon from "~/components/save-button/heart.svg?react";
import { savedPath } from "~/saved/paths";
import { readSaved } from "~/saved/saved.server";
import type { Route } from "./+types/locale-layout";
import styles from "./locale-layout.module.css";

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
      <a className={styles.skip} href="#main">
        {i18n.t("nav.skip")}
      </a>
      <header className={`page ${styles.header}`}>
        <Link to={`/${locale}`} className={`display tap-link ${styles.brand}`}>
          {locales[locale].brand}
        </Link>
        <nav className={styles.nav}>
          <Link to={destinationsPath(locale)} className={`link tap-link ${styles.navLink}`}>
            {i18n.t("nav.destinations")}
          </Link>
          <Link
            to={savedPath(locale)}
            aria-label={i18n.t("nav.saved", { count: saved.length })}
            className={`tap-link ${styles.saved}`}
            data-filled={saved.length > 0 || undefined}
          >
            <HeartIcon aria-hidden className={styles.heart} />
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
