import { Moon, RotateCcw, Sun } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { GradeTable } from "./components/GradeTable";
import { Summary } from "./components/Summary";
import { TrendChart } from "./components/TrendChart";
import { YearPanel } from "./components/YearPanel";
import { bandFor, calcOverall } from "./lib/grading";
import { STRINGS, fmt } from "./lib/i18n";
import { useStore } from "./lib/store";

function useSystemDark() {
  const q = "(prefers-color-scheme: dark)";
  const [dark, setDark] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setDark(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return dark;
}

export default function App() {
  const [state, dispatch] = useStore();
  const { years, active, lang, theme } = state;
  const t = STRINGS[lang];
  const overall = useMemo(() => calcOverall(years), [years]);
  const systemDark = useSystemDark();
  const isDark = theme === "system" ? systemDark : theme === "dark";
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const summaryRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", theme);
    root.lang = lang;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", isDark ? "#0a0a0a" : "#ffffff");
  }, [theme, lang, isDark]);

  const pick = (i: number) => dispatch({ type: "setActive", index: i });

  const onTabKey = (e: KeyboardEvent) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + 4) % 4;
    pick(next);
    tabs.current[next]?.focus();
  };

  const activeGpa = overall.years[active].gpa;

  return (
    <div className="app">
      <header className="top">
        <div className="top__inner">
          <div className="brand">
            <svg className="brand__mark" viewBox="0 0 32 32" aria-hidden="true">
              <rect width="32" height="32" rx="7" />
              <path d="M9 21.5h14M11 17l5-7 5 7" />
            </svg>
            <div>
              <h1 className="brand__name">{t.appName}</h1>
              <p className="brand__sub">{t.appSub}</p>
            </div>
          </div>
          <div className="top__actions">
            <button
              type="button"
              className="btn btn--ghost btn--lang"
              lang={lang === "en" ? "bn" : "en"}
              title={t.languageLabel}
              onClick={() => dispatch({ type: "setLang", lang: lang === "en" ? "bn" : "en" })}
            >
              {t.language}
            </button>
            <button
              type="button"
              className="icon-btn icon-btn--lg"
              aria-label={t.theme}
              title={t.theme}
              onClick={() => dispatch({ type: "setTheme", theme: isDark ? "light" : "dark" })}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main className="layout">
        <div className="work">
          <div className="tabs" role="tablist" aria-label={t.cgpa} onKeyDown={onTabKey}>
            {years.map((_, i) => {
              const r = overall.years[i];
              return (
                <button
                  key={i}
                  ref={(el) => (tabs.current[i] = el)}
                  id={`tab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-controls={`panel-${i}`}
                  tabIndex={i === active ? 0 : -1}
                  className="tab"
                  onClick={() => pick(i)}
                >
                  <span className="tab__name">{t.year(i + 1)}</span>
                  <span className={`tab__gpa${r.gpa === null ? " is-empty" : ""}`}>
                    {r.gpa === null ? "—" : fmt(r.gpa, lang, 2)}
                  </span>
                </button>
              );
            })}
          </div>

          <YearPanel
            key={active}
            index={active}
            year={years[active]}
            result={overall.years[active]}
            t={t}
            lang={lang}
            dispatch={dispatch}
          />
        </div>

        <aside className="aside" ref={summaryRef}>
          <Summary overall={overall} t={t} lang={lang} active={active} onPick={pick} />
          <TrendChart years={overall.years} t={t} lang={lang} />
          <GradeTable t={t} lang={lang} highlight={overall.cgpa === null ? null : bandFor(overall.cgpa)} />
          <button
            type="button"
            className="btn btn--danger-ghost"
            onClick={() => {
              if (window.confirm(t.confirmReset)) dispatch({ type: "resetAll" });
            }}
          >
            <RotateCcw size={15} aria-hidden="true" />
            <span>{t.reset}</span>
          </button>
        </aside>
      </main>

      <footer className="foot">
        <p>{t.footer}</p>
        <p className="muted">{t.saved}</p>
      </footer>

      <button
        type="button"
        className="dock"
        onClick={() => summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
      >
        <span className="dock__cell">
          <span className="dock__label">{t.year(active + 1)}</span>
          <span className="dock__val">{activeGpa === null ? "—" : fmt(activeGpa, lang, 2)}</span>
        </span>
        <span className="dock__cell dock__cell--main">
          <span className="dock__label">{t.cgpa}</span>
          <span className="dock__val dock__val--lg">
            {overall.cgpa === null ? "—" : fmt(overall.cgpa, lang, 2)}
            {overall.cgpa !== null && <span className="band band--inv">{bandFor(overall.cgpa)}</span>}
          </span>
        </span>
      </button>
    </div>
  );
}
