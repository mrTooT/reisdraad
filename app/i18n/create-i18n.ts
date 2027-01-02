import { createInstance, type i18n } from "i18next";
import { initReactI18next } from "react-i18next";
import { defaultLocale, locales } from "./config";
import en from "./locales/en.json";
import nl from "./locales/nl.json";
import type { Locale } from "./config.types";

export const resources = {
  nl: { translation: nl },
  en: { translation: en },
} satisfies Record<Locale, { translation: typeof nl }>;

/** Eigen instantie per render, zodat gebruikers op de server nooit elkaars taal krijgen. */
export function createI18n(locale: Locale): i18n {
  const instance = createInstance();
  instance.use(initReactI18next).init({
    lng: locale,
    fallbackLng: defaultLocale,
    resources,
    initAsync: false,
    interpolation: {
      escapeValue: false, // React escapet zelf al
      defaultVariables: { brand: locales[locale].brand },
    },
  });
  return instance;
}
