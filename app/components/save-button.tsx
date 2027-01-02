import { useTranslation } from "react-i18next";
import { useFetcher, useLocation, useParams, useRouteLoaderData } from "react-router";
import type { loader as layoutLoader } from "~/routes/locale-layout";

export function HeartIcon({ filled, className }: { filled: boolean; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 28 26"
      className={className}
      fill={filled ? "#e2603f" : "none"}
      stroke="currentColor"
      strokeWidth="2.75"
      strokeLinejoin="round"
    >
      <path d="M14 23C4 16 2 11.5 2 8.3A6.3 6.3 0 0 1 14 6a6.3 6.3 0 0 1 12 2.3C26 11.5 24 16 14 23z" />
    </svg>
  );
}

export function SaveButton({
  place,
  name,
  className = "",
}: {
  place: string;
  name: string;
  className?: string;
}) {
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
        className={`button button-light w-full gap-2 px-4 ${saved ? "is-saved" : ""}`}
      >
        <HeartIcon filled={saved} className="w-6 flex-none" />
        {t(saved ? "saved.done" : "saved.save")}
      </button>
    </form>
  );
}
