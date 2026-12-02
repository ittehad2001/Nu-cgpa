import { MoreHorizontal, X } from "lucide-react";
import { GRADES, fullMarksFor, gradePoint, subjectGrade, tidy, type Grade, type Subject } from "../lib/grading";
import { cleanNumber, fmt, type Lang, type Strings } from "../lib/i18n";

interface Props {
  index: number;
  subject: Subject;
  t: Strings;
  lang: Lang;
  canRemove: boolean;
  onChange: (patch: Partial<Subject>) => void;
  onRemove: () => void;
}

export function SubjectRow({ index, subject: s, t, lang, canRemove, onChange, onRemove }: Props) {
  const grade = subjectGrade(s);
  const full = fullMarksFor(s.credit);
  const marksInvalid = s.mode === "marks" && s.marks.trim() !== "" && grade === null;
  const points = grade && s.credit > 0 ? gradePoint(grade) * s.credit : null;
  const n = index + 1;
  const fieldId = `s-${s.id}`;

  return (
    <li className={`row${grade === "F" ? " row--fail" : ""}`}>
      <span className="row__num" aria-hidden="true">
        {fmt(n, lang)}
      </span>

      <input
        name={`${fieldId}-name`}
        autoComplete="off"
        className="input row__name"
        value={s.name}
        placeholder={t.subjectPh(n)}
        aria-label={`${t.subject} ${n}`}
        onChange={(e) => onChange({ name: e.target.value })}
      />

      <div className="row__grade">
        {s.mode === "grade" ? (
          <select
            id={fieldId}
            name={`${fieldId}-grade`}
            className={`input select${s.grade ? "" : " is-empty"}`}
            value={s.grade}
            aria-label={`${t.grade}, ${t.subjectPh(n)}`}
            onChange={(e) => onChange({ grade: e.target.value as Grade | "" })}
          >
            <option value="">{t.pick}</option>
            {GRADES.map((g) => (
              <option key={g.grade} value={g.grade}>
                {g.grade} · {g.gp.toFixed(2)}
              </option>
            ))}
          </select>
        ) : (
          <label className={`marks${marksInvalid ? " is-invalid" : ""}`}>
            <input
              id={fieldId}
              name={`${fieldId}-marks`}
              autoComplete="off"
              className="marks__input"
              inputMode="decimal"
              value={s.marks}
              placeholder={t.marks}
              aria-label={`${t.marks}, ${t.subjectPh(n)}`}
              aria-invalid={marksInvalid}
              onChange={(e) => onChange({ marks: cleanNumber(e.target.value) })}
            />
            <span className="marks__out">{t.outOf(full)}</span>
            <span className={`marks__grade${grade === "F" ? " is-fail" : ""}`} aria-live="polite">
              {marksInvalid ? t.invalidMarks(full) : grade ?? ""}
            </span>
          </label>
        )}
      </div>

      <div className="row__credit">
        <div className="seg seg--sm" role="radiogroup" aria-label={`${t.credit}, ${t.subjectPh(n)}`}>
          {[4, 2].map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={!s.customCredit && s.credit === c}
              title={c === 4 ? t.marks100 : t.marks50}
              className="seg__opt"
              onClick={() => onChange({ credit: c, customCredit: false })}
            >
              {fmt(c, lang)}
            </button>
          ))}
          <button
            type="button"
            role="radio"
            aria-checked={s.customCredit}
            title={t.custom}
            className="seg__opt"
            onClick={() => onChange({ customCredit: true })}
          >
            <MoreHorizontal size={14} aria-hidden="true" />
          </button>
        </div>
        {s.customCredit && (
          <input
            name={`${fieldId}-credit`}
            className="input credit-custom"
            type="number"
            min={0}
            max={20}
            step={0.5}
            value={s.credit > 0 ? s.credit : ""}
            aria-label={`${t.credit} (${t.custom})`}
            onChange={(e) => {
              const v = e.target.valueAsNumber;
              onChange({ credit: Number.isFinite(v) ? Math.min(Math.max(v, 0), 20) : 0 });
            }}
          />
        )}
      </div>

      <span className={`row__pts${points === null ? " is-empty" : ""}`}>
        {points === null ? "—" : fmt(Number(tidy(points)), lang)}
      </span>

      <button
        type="button"
        className="icon-btn row__remove"
        aria-label={`${t.remove} ${n}`}
        title={t.remove}
        disabled={!canRemove}
        onClick={onRemove}
      >
        <X size={16} />
      </button>
    </li>
  );
}
