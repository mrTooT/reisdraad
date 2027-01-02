import { useTranslation } from "react-i18next";

/** Elke reden moet waar zijn in de app van vandaag. Verandert de werking, pas dan ook de tekst aan. */
const reasons = {
  answers: <path d="M5 9l4 4 7-8M5 22l4 4 7-8M21 11h8M21 24h8" />,
  downsides: <path d="M17 4v26M9 30h16M4 9h26M4 9L0 20h8zM30 9l-4 11h8z" />,
  sources: <path d="M14 4a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM21 21l10 10M10 14l3 3 6-6" />,
  places: (
    <path d="M17 32C8 22 6 18 6 13a11 11 0 0 1 22 0c0 5-2 9-11 19zM17 9a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
  ),
} as const;

export function WhyUs() {
  const { t } = useTranslation();
  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="mt-8 scroll-mt-4 rounded-lg border-[2.5px] border-ink bg-deep p-6 text-surface"
    >
      <h2 id="why-title" className="display text-4xl text-balance">
        {t("quiz.result.why.title")}
      </h2>
      <ul className="mt-5 grid gap-5">
        {(Object.keys(reasons) as (keyof typeof reasons)[]).map((key) => (
          <li key={key} className="grid grid-cols-[2.5rem_1fr] gap-x-4">
            <svg
              aria-hidden
              viewBox="-2 0 38 36"
              className="mt-0.5 w-10 fill-none stroke-sun"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {reasons[key]}
            </svg>
            <div>
              <h3 className="display text-2xl">{t(`quiz.result.why.${key}.title`)}</h3>
              <p className="mt-1">{t(`quiz.result.why.${key}.text`)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
