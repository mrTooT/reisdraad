import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Form, Link } from "react-router";
import { destinations } from "~/destinations/index.server";
import { defaultLocale, isLocale, localeFromPath } from "~/i18n/config";
import { createI18n } from "~/i18n/create-i18n";
import { formatMonth } from "~/i18n/format";
import { Landscape } from "~/quiz/landscape";
import { any, answersUntil, currentStep, questions, readAnswers } from "~/quiz/questions";
import { Results, toResult } from "~/quiz/results";
import { findMatches } from "~/quiz/score";
import "~/quiz/quiz.css";
import type { Route } from "./+types/quiz";

export function loader({ params, request }: Route.LoaderArgs) {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const answers = readAnswers(new URL(request.url).searchParams);
  const step = currentStep(answers);
  const results =
    step === questions.length
      ? findMatches(destinations, answers).map((match) => toResult(match, locale))
      : null;
  return { locale, answers, step, results };
}

export function meta({ location }: Route.MetaArgs) {
  const { t } = createI18n(localeFromPath(location.pathname));
  return [
    { title: t("quiz.metaTitle") },
    { name: "description", content: t("quiz.metaDescription") },
  ];
}

export default function Quiz({ loaderData }: Route.ComponentProps) {
  const { locale, answers, step, results } = loaderData;
  const { t } = useTranslation();
  const heading = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef(step);

  // Na een antwoord verdwijnt de knop. Zet de focus op de nieuwe vraag, zodat die wordt voorgelezen.
  useEffect(() => {
    if (previousStep.current !== step) heading.current?.focus();
    previousStep.current = step;
  }, [step]);

  const question = questions[step];
  const optionLabel = (value: string) =>
    question?.id === "month" ? formatMonth(Number(value), locale) : t(`quiz.${question?.id}.${value}`);

  return (
    <div className="quiz" data-results={results !== null || undefined}>
      <Landscape answers={answers} done={results !== null} />
      <div className="quiz-panel">
        <div key={step} className="quiz-step">
          {question ? (
            <>
              <ol aria-hidden className="trail">
                {questions.map(({ id }, index) => (
                  <li key={id} data-state={index < step ? "done" : index === step ? "now" : "next"} />
                ))}
              </ol>
              <p className="mt-3 text-muted">
                {t("quiz.progress", { current: step + 1, total: questions.length })}
              </p>
              <h1
                ref={heading}
                tabIndex={-1}
                className="display mt-1 text-5xl text-balance outline-none sm:text-6xl"
              >
                {t(`quiz.${question.id}.question`)}
              </h1>
              <Form method="get" preventScrollReset className="mt-5">
                {Object.entries(answers).map(([name, value]) => (
                  <input key={name} type="hidden" name={name} value={value} />
                ))}
                <div
                  className={
                    question.id === "month" ? "grid grid-cols-2 gap-3 sm:grid-cols-3" : "grid gap-3"
                  }
                >
                  {question.options.map((value) => (
                    <button key={value} name={question.id} value={value} className="quiz-option">
                      {optionLabel(value)}
                    </button>
                  ))}
                </div>
                <button
                  name={question.id}
                  value={any}
                  className="mt-4 min-h-11 cursor-pointer px-1 underline underline-offset-4"
                >
                  {t("quiz.any")}
                </button>
              </Form>
            </>
          ) : (
            <Results ref={heading} results={results ?? []} />
          )}
          {step > 0 && (
            <p className="mt-6 flex flex-wrap gap-x-6">
              <Link
                to={`/${locale}/quiz${answersUntil(answers, step - 1)}`}
                preventScrollReset
                className="inline-flex min-h-11 items-center px-1 underline underline-offset-4"
              >
                {t("quiz.back")}
              </Link>
              {results && (
                <Link
                  to={`/${locale}/quiz`}
                  className="inline-flex min-h-11 items-center px-1 underline underline-offset-4"
                >
                  {t("quiz.restart")}
                </Link>
              )}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
