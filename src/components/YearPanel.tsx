import { Plus, RotateCcw } from "lucide-react";
import type { Dispatch } from "react";
import { tidy, type Year, type YearResult } from "../lib/grading";
import { cleanNumber, fmt, type Lang, type Strings } from "../lib/i18n";
import type { Action } from "../lib/store";
import { SubjectRow } from "./SubjectRow";
import { useTween } from "./useTween";

interface Props {
  index: number;
  year: Year;
  result: YearResult;
  t: Strings;
  lang: Lang;
  dispatch: Dispatch<Action>;
}

export function YearPanel({ index, year, result, t, lang, dispatch }: Props) {
  const gpa = useTween(result.gpa);
  const quickGpaNum = Number(year.quickGpa);
  const quickGpaInvalid = year.quickGpa.trim() !== "" && !(quickGpaNum >= 0 && quickGpaNum <= 4);
  const quickCreditsInvalid = year.quickCredits.trim() !== "" && !(Number(year.quickCredits) > 0);

  return (
    <section
      className="panel"
      role="tabpanel"
      id={`panel-${index}`}
      aria-labelledby={`tab-${index}`}
    >
      <header className="panel__head">
        <h2 className="panel__title">{t.year(index + 1)}</h2>
        <div className="panel__tools">
          <div className="seg" role="radiogroup" aria-label={t.year(index + 1)}>
            <button
              type="button"
              role="radio"
              aria-checked={!year.quick}
              className="seg__opt"
              onClick={() => dispatch({ type: "patchYear", year: index, patch: { quick: false } })}
            >
              {t.subjects}
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={year.quick}
              className="seg__opt"
              onClick={() => dispatch({ type: "patchYear", year: index, patch: { quick: true } })}
            >
              {t.knownGpa}
            </button>
          </div>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => {
              if (window.confirm(t.confirmResetYear)) dispatch({ type: "resetYear", year: index });
            }}
          >
            <RotateCcw size={15} aria-hidden="true" />
            <span>{t.resetYear}</span>
          </button>
        </div>
      </header>

      {year.quick ? (
        <div className="quick">
          <p className="quick__hint">{t.quickHint}</p>
          <div className="quick__fields">
            <label className="field">
              <span className="field__label">{t.yearGpa}</span>
              <input
                className="input input--lg"
                inputMode="decimal"
                name={`y${index}-gpa`}
                autoComplete="off"
                placeholder={t.gpaPh}
                value={year.quickGpa}
                aria-invalid={quickGpaInvalid}
                onChange={(e) =>
                  dispatch({
                    type: "patchYear",
                    year: index,
                    patch: { quickGpa: cleanNumber(e.target.value) },
                  })
                }
              />
              {quickGpaInvalid && <span className="field__error">{t.invalidGpa}</span>}
            </label>
            <label className="field">
              <span className="field__label">{t.totalCredits}</span>
              <input
                className="input input--lg"
                inputMode="decimal"
                name={`y${index}-credits`}
                autoComplete="off"
                placeholder={t.creditsPh}
                value={year.quickCredits}
                aria-invalid={quickCreditsInvalid}
                onChange={(e) =>
                  dispatch({
                    type: "patchYear",
                    year: index,
                    patch: { quickCredits: cleanNumber(e.target.value) },
                  })
                }
              />
              {quickCreditsInvalid && <span className="field__error">{t.invalidCredits}</span>}
            </label>
          </div>
        </div>
      ) : (
        <>
          <div className="rows-bar">
            <span className="rows-bar__label" id={`mode-${index}`}>
              {t.enterBy}
            </span>
            <div className="seg seg--sm" role="radiogroup" aria-labelledby={`mode-${index}`}>
              {(["grade", "marks"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  role="radio"
                  aria-checked={(year.subjects[0]?.mode ?? "grade") === m}
                  className="seg__opt seg__opt--text"
                  onClick={() => dispatch({ type: "setYearMode", year: index, mode: m })}
                >
                  {m === "grade" ? t.grade : t.marks}
                </button>
              ))}
            </div>
            <p className="rule">{t.rule}</p>
          </div>
          <div className="rows-head" aria-hidden="true">
            <span>#</span>
            <span>{t.subject}</span>
            <span>{t.grade}</span>
            <span>{t.credit}</span>
            <span className="rows-head__pts">GP×Cr</span>
            <span />
          </div>
          <ol className="rows">
            {year.subjects.map((s, i) => (
              <SubjectRow
                key={s.id}
                index={i}
                subject={s}
                t={t}
                lang={lang}
                canRemove={year.subjects.length > 1}
                onChange={(patch) => dispatch({ type: "patchSubject", year: index, id: s.id, patch })}
                onRemove={() => dispatch({ type: "removeSubject", year: index, id: s.id })}
              />
            ))}
          </ol>
          <div className="panel__foot">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => dispatch({ type: "addSubject", year: index })}
            >
              <Plus size={16} aria-hidden="true" />
              <span>{t.addSubject}</span>
            </button>
          </div>
        </>
      )}

      <div className="equation" aria-live="polite">
        <span className="equation__label">{t.yearGpa}</span>
        {result.gpa === null ? (
          <span className="equation__empty">{year.quick ? t.noDataQuick : t.noData}</span>
        ) : (
          <span className="equation__math">
            <span className="equation__term">{fmt(Number(tidy(result.points)), lang)}</span>
            <span className="equation__op">÷</span>
            <span className="equation__term">{fmt(Number(tidy(result.credits)), lang)}</span>
            <span className="equation__op">=</span>
            <strong className="equation__result">{fmt(gpa ?? result.gpa, lang, 2)}</strong>
          </span>
        )}
      </div>
    </section>
  );
}
