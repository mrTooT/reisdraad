import { useTranslation } from "react-i18next";

const stops = [
  { key: "travel", color: "bg-thread-red" },
  { key: "do", color: "bg-thread-yellow" },
  { key: "sleep", color: "bg-thread-blue" },
] as const;

/** Statisch voorbeeld. Wordt in de fase Onderweg vervangen door het echte Vandaag-scherm. */
export function ExampleDay() {
  const { t } = useTranslation();

  return (
    <section aria-label={t("today.label")} className="rounded-3xl bg-surface p-6 sm:p-9">
      <p className="text-muted">{t("today.day", { current: 5, total: 28 })}</p>
      <h2 className="mt-1 text-2xl font-bold tracking-tight">{t("example.place")}</h2>
      <ol className="thread mt-8 grid gap-8">
        {stops.map(({ key, color }) => (
          <li key={key} className="relative pl-10">
            <span aria-hidden className={`knot ${color}`} />
            <h3 className="font-bold">{t(`today.${key}`)}</h3>
            <p className="mt-1 leading-relaxed">{t(`example.${key}`)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
