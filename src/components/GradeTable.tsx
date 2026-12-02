import { GRADES } from "../lib/grading";
import { fmt, type Lang, type Strings } from "../lib/i18n";

export function GradeTable({ t, lang, highlight }: { t: Strings; lang: Lang; highlight: string | null }) {
  return (
    <details className="gtable">
      <summary className="aside__label gtable__summary">{t.gradingTable}</summary>
      <table>
        <thead>
          <tr>
            <th scope="col">{t.percent}</th>
            <th scope="col">{t.lg}</th>
            <th scope="col" className="num">
              {t.gp}
            </th>
          </tr>
        </thead>
        <tbody>
          {GRADES.map((g) => (
            <tr key={g.grade} className={highlight === g.grade ? "is-on" : undefined}>
              <td>
                {g.max === null
                  ? `${fmt(g.min, lang)}+`
                  : g.min === 0
                    ? `< ${fmt(g.max, lang)}`
                    : `${fmt(g.min, lang)}–${fmt(g.max - 1, lang)}`}
              </td>
              <td className="gtable__lg">{g.grade}</td>
              <td className="num">{fmt(g.gp, lang, 2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}
