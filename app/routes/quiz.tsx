import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Form, Link } from "react-router";
import { destinations } from "~/destinations/index.server";
import { defaultLocale, isLocale, localeFromPath } from "~/i18n/config";
import { createI18n } from "~/i18n/create-i18n";
import { formatMonth } from "~/i18n/format";
import { Landscape } from "~/quiz/landscape";
import {
  any,
  answerEntries,
  answersUntil,
  currentStep,
  questions,
  readAnswers,
} from "~/quiz/questions";
import { Results, toResult } from "~/quiz/results";
import { findMatches } from "~/quiz/score";
import "~/quiz/quiz.css";
import type { Route } from "./+types/quiz";

export function loader({ params, request }: Route.LoaderArgs) {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const { searchParams } = new URL(request.url);
  const answers = readAnswers(searchParams);
  const step = currentStep(answers);
  const results =
    step === questions.length
      ? findMatches(destinations, answers).map((match) => toResult(match, locale))
      : null;
  // Op "Verder" getikt zonder iets te kiezen: dan blijft de vraag staan, met uitleg.
  const nothingChosen =
    questions[step]?.multiple === true && searchParams.get("next") === questions[step].id;
  return { locale, answers, step, results, nothingChosen };
}

export function meta({ location }: Route.MetaArgs) {
  const { t } = createI18n(localeFromPath(location.pathname));
  return [
    { title: t("quiz.metaTitle") },
    { name: "description", content: t("quiz.metaDescription") },
  ];
}

export default function Quiz({ loaderData }: Route.ComponentProps) {
  const { locale, answers, step, results, nothingChosen } = loaderData;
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
    question?.id === "month"
      ? formatMonth(Number(value), locale)
      : t(`quiz.${question?.id}.${value}`);

  return (
    <div className="quiz" data-results={results !== null || undefined}>
      <Landscape answers={answers} done={results !== null} />
      <div className="quiz-panel">
        <div key={step} className="quiz-step">
          {question ? (
            <>
              <ol aria-hidden className="trail">
                {questions.map(({ id }, index) => (
                  <li
                    key={id}
                    data-state={index < step ? "done" : index === step ? "now" : "next"}
                  />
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
                {answerEntries(answers).map(([name, value]) => (
                  <input key={`${name}-${value}`} type="hidden" name={name} value={value} />
                ))}
                {question.multiple ? (
                  <fieldset aria-describedby="focus-hint">
                    <legend className="sr-only">{t(`quiz.${question.id}.question`)}</legend>
                    <p id="focus-hint" role={nothingChosen ? "alert" : undefined} className="mb-3">
                      {nothingChosen ? (
                        <strong>{t("quiz.focus.none")}</strong>
                      ) : (
                        t("quiz.focus.hint")
                      )}
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {question.options.map((value) => (
                        <label key={value} className="quiz-option quiz-check">
                          <input type="checkbox" name={question.id} value={value} />
                          {optionLabel(value)}
                        </label>
                      ))}
                    </div>
                    <button name="next" value={question.id} className="button mt-4 w-full">
                      {t("quiz.focus.next")}
                    </button>
                  </fieldset>
                ) : (
                  <div
                    className={
                      question.id === "month"
                        ? "grid grid-cols-2 gap-3 sm:grid-cols-3"
                        : "grid gap-3"
                    }
                  >
                    {question.options.map((value) => (
                      <button key={value} name={question.id} value={value} className="quiz-option">
                        {optionLabel(value)}
                      </button>
                    ))}
                  </div>
                )}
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
