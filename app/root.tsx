import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";
import type { Route } from "./+types/root";
import styles from "./root.module.css";
import type { LayoutProps } from "./root.types";
import "./styles/app.css";
import { localeFromPath } from "./i18n/config";
import { createI18n } from "./i18n/create-i18n";

export function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();
  return (
    <html lang={localeFromPath(pathname)}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const { pathname } = useLocation();
  const { t } = createI18n(localeFromPath(pathname));
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <main className={`page ${styles.error}`}>
      <h1 className={`display ${styles.title}`}>
        {t(notFound ? "error.notFound" : "error.generic")}
      </h1>
      <a className={styles.home} href="/">
        {t("error.home")}
      </a>
    </main>
  );
}
