import { useTranslation } from "react-i18next";
import { useFetcher, useLocation, useParams, useRouteLoaderData } from "react-router";
import type { loader as layoutLoader } from "~/routes/locale-layout";
import HeartIcon from "./heart.svg?react";
import styles from "./save-button.module.css";
import type { SaveButtonProps } from "./save-button.types";

export function SaveButton({ place, name, className = "" }: SaveButtonProps) {
  const { t } = useTranslation();
  const { locale } = useParams();
  const { pathname, search } = useLocation();
  const layout = useRouteLoaderData<typeof layoutLoader>("routes/locale-layout");
  const fetcher = useFetcher();
  // Meteen laten zien wat je koos, ook als het netwerk onderweg traag is.
  const pending = fetcher.formData?.get("save");
  const saved = pending ? pending === "yes" : (layout?.saved.includes(place) ?? false);
  const action = `/${locale}/save`;

  return (
    <form
      method="post"
      action={action}
      className={className}
      onSubmit={(event) => {
        event.preventDefault();
        fetcher.submit({ place, save: saved ? "no" : "yes" }, { method: "post", action });
      }}
    >
      <input type="hidden" name="place" value={place} />
      <input type="hidden" name="save" value={saved ? "no" : "yes"} />
      <input type="hidden" name="returnTo" value={`${pathname}${search}`} />
      <button
        aria-pressed={saved}
        aria-label={t("saved.button", { place: name })}
        className={`button button-light ${styles.button}`}
      >
        <HeartIcon aria-hidden className={styles.heart} />
        {t(saved ? "saved.done" : "saved.save")}
      </button>
    </form>
  );
}
