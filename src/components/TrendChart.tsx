import { useState } from "react";
import type { YearResult } from "../lib/grading";
import { fmt, type Lang, type Strings } from "../lib/i18n";

interface Props {
  years: YearResult[];
  t: Strings;
  lang: Lang;
}

const W = 320;
const H = 168;
const PAD = { top: 22, right: 4, bottom: 26, left: 28 };
const TICKS = [0, 1, 2, 3, 4];

export function TrendChart({ years, t, lang }: Props) {
  const [hover, setHover] = useState<number | null>(null);
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;
  const slot = plotW / 4;
  const barW = Math.min(36, slot * 0.5);
  const y = (v: number) => PAD.top + plotH - (v / 4) * plotH;
  const any = years.some((r) => r.gpa !== null);

  return (
    <figure className="chart">
      <figcaption className="aside__label">{t.trend}</figcaption>
      {!any && <p className="chart__empty">{t.trendEmpty}</p>}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart__svg"
        role="img"
        aria-label={`${t.trend}: ${years
          .map((r, i) => `${t.year(i + 1)} ${r.gpa === null ? "—" : r.gpa.toFixed(2)}`)
          .join(", ")}`}
        onMouseLeave={() => setHover(null)}
      >
        {TICKS.map((v) => (
          <g key={v}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(v)} y2={y(v)} className={v === 0 ? "chart__base" : "chart__grid"} />
            <text x={PAD.left - 8} y={y(v)} className="chart__tick" textAnchor="end" dominantBaseline="middle">
              {fmt(v, lang)}
            </text>
          </g>
        ))}
        {years.map((r, i) => {
          const cx = PAD.left + slot * i + slot / 2;
          const has = r.gpa !== null;
          const top = has ? y(r.gpa!) : y(0);
          const h = y(0) - top;
          const r4 = Math.min(4, h);
          const x = cx - barW / 2;
          const path = has
            ? `M${x},${y(0)} V${top + r4} Q${x},${top} ${x + r4},${top} H${x + barW - r4} Q${x + barW},${top} ${x + barW},${top + r4} V${y(0)} Z`
            : "";
          const dim = hover !== null && hover !== i;
          return (
            <g key={i}>
              <rect
                x={PAD.left + slot * i}
                y={PAD.top - 16}
                width={slot}
                height={plotH + 16}
                fill="transparent"
                onMouseEnter={() => setHover(i)}
              />
              {has && <path d={path} className={`chart__bar${dim ? " is-dim" : ""}`} pointerEvents="none" />}
              {has && (
                <text x={cx} y={top - 7} textAnchor="middle" className={`chart__val${hover === i ? " is-on" : ""}`}>
                  {fmt(r.gpa!, lang, 2)}
                </text>
              )}
              <text x={cx} y={H - 8} textAnchor="middle" className="chart__cat">
                {t.yearShort(i + 1)}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
