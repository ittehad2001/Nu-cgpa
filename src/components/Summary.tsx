import { TriangleAlert } from "lucide-react";
import { bandFor, tidy, type Overall } from "../lib/grading";
import { fmt, type Lang, type Strings } from "../lib/i18n";
import { useTween } from "./useTween";

interface Props {
  overall: Overall;
  t: Strings;
  lang: Lang;
  active: number;
  onPick: (i: number) => void;
}

export function Summary({ overall, t, lang, active, onPick }: Props) {
  const cgpa = useTween(overall.cgpa);
  const counted = overall.years.filter((r) => r.gpa !== null).length;

  return (
    <section className="summary" aria-labelledby="cgpa-label">
      <div className="summary__top">
        <h2 id="cgpa-label" className="aside__label">
          {t.cgpa}
        </h2>
        {overall.cgpa !== null && (
          <span className="band" title={t.band}>
            {bandFor(overall.cgpa)}
          </span>
        )}
      </div>

      {overall.cgpa === null ? (
        <p className="cgpa-empty">{t.cgpaEmpty}</p>
      ) : (
        <p className="cgpa" aria-live="polite">
          {fmt(cgpa ?? overall.cgpa, lang, 2)}
        </p>
      )}

      <p className={`summary__math${overall.cgpa === null ? " is-hidden" : ""}`}>
        <span>{fmt(Number(tidy(overall.points)), lang)}</span>
        <span className="muted"> {t.totalPoints.toLowerCase()} ÷ </span>
        <span>{fmt(Number(tidy(overall.credits)), lang)}</span>
        <span className="muted"> {t.credits.toLowerCase()}</span>
      </p>

      {overall.hasF && (
        <p className="warn" role="alert">
          <TriangleAlert size={16} aria-hidden="true" />
          <span>{t.fWarn}</span>
        </p>
      )}

      <ul className="years-list" aria-label={`${t.yearsCounted}: ${fmt(counted, lang)}/${fmt(4, lang)}`}>
        {overall.years.map((r, i) => (
          <li key={i}>
            <button
              type="button"
              className={`years-list__item${i === active ? " is-active" : ""}`}
              onClick={() => onPick(i)}
            >
              <span className="years-list__name">{t.year(i + 1)}</span>
              <span className="years-list__cr">
                {r.credits > 0 ? t.creditsUnit(tidy(r.credits)) : ""}
              </span>
              <span className={`years-list__gpa${r.gpa === null ? " is-empty" : ""}`}>
                {r.gpa === null ? "—" : fmt(r.gpa, lang, 2)}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
