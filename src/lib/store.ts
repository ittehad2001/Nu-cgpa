import { useEffect, useReducer } from "react";
import { emptySubject, emptyYear, type InputMode, type Subject, type Year } from "./grading";
import type { Lang } from "./i18n";

export type Theme = "light" | "dark" | "system";

export interface State {
  years: Year[];
  active: number;
  lang: Lang;
  theme: Theme;
}

export type Action =
  | { type: "setActive"; index: number }
  | { type: "setLang"; lang: Lang }
  | { type: "setTheme"; theme: Theme }
  | { type: "patchYear"; year: number; patch: Partial<Omit<Year, "subjects">> }
  | { type: "patchSubject"; year: number; id: string; patch: Partial<Subject> }
  | { type: "addSubject"; year: number }
  | { type: "setYearMode"; year: number; mode: InputMode }
  | { type: "removeSubject"; year: number; id: string }
  | { type: "resetYear"; year: number }
  | { type: "resetAll" };

const KEY = "nu-cgpa:v1";

const initial = (): State => ({
  years: [emptyYear(), emptyYear(), emptyYear(), emptyYear()],
  active: 0,
  lang: "en",
  theme: "system",
});

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return initial();
    const s = JSON.parse(raw) as State;
    if (!Array.isArray(s.years) || s.years.length !== 4) return initial();
    return { ...initial(), ...s };
  } catch {
    return initial();
  }
}

function mapYear(state: State, i: number, fn: (y: Year) => Year): State {
  return { ...state, years: state.years.map((y, j) => (j === i ? fn(y) : y)) };
}

function reducer(state: State, a: Action): State {
  switch (a.type) {
    case "setActive":
      return { ...state, active: a.index };
    case "setLang":
      return { ...state, lang: a.lang };
    case "setTheme":
      return { ...state, theme: a.theme };
    case "patchYear":
      return mapYear(state, a.year, (y) => ({ ...y, ...a.patch }));
    case "patchSubject":
      return mapYear(state, a.year, (y) => ({
        ...y,
        subjects: y.subjects.map((s) => (s.id === a.id ? { ...s, ...a.patch } : s)),
      }));
    case "addSubject":
      return mapYear(state, a.year, (y) => ({
        ...y,
        subjects: [...y.subjects, { ...emptySubject(), mode: y.subjects[0]?.mode ?? "grade" }],
      }));
    case "setYearMode":
      return mapYear(state, a.year, (y) => ({ ...y, subjects: y.subjects.map((s) => ({ ...s, mode: a.mode })) }));
    case "removeSubject":
      return mapYear(state, a.year, (y) => ({ ...y, subjects: y.subjects.filter((s) => s.id !== a.id) }));
    case "resetYear":
      return mapYear(state, a.year, () => emptyYear());
    case "resetAll":
      return { ...initial(), lang: state.lang, theme: state.theme };
  }
}

export function useStore() {
  const [state, dispatch] = useReducer(reducer, undefined, load);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage unavailable: keep working in memory */
    }
  }, [state]);
  return [state, dispatch] as const;
}
