// National University (Gazipur) honours grading rules.

export type Grade = "A+" | "A" | "A-" | "B+" | "B" | "B-" | "C+" | "C" | "D" | "F";

export interface GradeRow {
  grade: Grade;
  gp: number;
  /** Lowest percentage (inclusive) that earns this grade. */
  min: number;
  /** Upper bound (exclusive); null for the top band. */
  max: number | null;
}

export const GRADES: GradeRow[] = [
  { grade: "A+", gp: 4.0, min: 80, max: null },
  { grade: "A", gp: 3.75, min: 75, max: 80 },
  { grade: "A-", gp: 3.5, min: 70, max: 75 },
  { grade: "B+", gp: 3.25, min: 65, max: 70 },
  { grade: "B", gp: 3.0, min: 60, max: 65 },
  { grade: "B-", gp: 2.75, min: 55, max: 60 },
  { grade: "C+", gp: 2.5, min: 50, max: 55 },
  { grade: "C", gp: 2.25, min: 45, max: 50 },
  { grade: "D", gp: 2.0, min: 40, max: 45 },
  { grade: "F", gp: 0, min: 0, max: 40 },
];

const GP: Record<Grade, number> = Object.fromEntries(GRADES.map((g) => [g.grade, g.gp])) as Record<Grade, number>;

export const gradePoint = (g: Grade) => GP[g];

/** Marks are a percentage of the paper's full marks. */
export function percentToGrade(percent: number): Grade {
  for (const row of GRADES) if (percent >= row.min) return row.grade;
  return "F";
}

/** 100-mark paper = 4 credits, 50-mark paper = 2 credits. */
export const fullMarksFor = (credit: number) => credit * 25;

export function marksToGrade(marks: number, credit: number): Grade | null {
  const full = fullMarksFor(credit);
  if (!Number.isFinite(marks) || marks < 0 || full <= 0 || marks > full) return null;
  return percentToGrade((marks / full) * 100);
}

/** Two decimals, rounded half-up (3.40625 → 3.41). */
export function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

/** Highest grade whose point is ≤ value (3.41 → B+). */
export function bandFor(value: number): Grade {
  for (const row of GRADES) if (value + 1e-9 >= row.gp) return row.grade;
  return "F";
}

// ---------- model ----------

export type InputMode = "grade" | "marks";

export interface Subject {
  id: string;
  name: string;
  mode: InputMode;
  grade: Grade | "";
  marks: string;
  credit: number;
  customCredit: boolean;
}

export interface Year {
  quick: boolean;
  quickGpa: string;
  quickCredits: string;
  subjects: Subject[];
}

export interface YearResult {
  points: number;
  credits: number;
  gpa: number | null;
  hasF: boolean;
  /** Rows with a usable grade. */
  counted: number;
}

export function subjectGrade(s: Subject): Grade | null {
  if (s.mode === "grade") return s.grade || null;
  if (s.marks.trim() === "") return null;
  return marksToGrade(Number(s.marks), s.credit);
}

export function calcYear(y: Year): YearResult {
  if (y.quick) {
    const gpa = Number(y.quickGpa);
    const credits = Number(y.quickCredits);
    const valid =
      y.quickGpa.trim() !== "" && y.quickCredits.trim() !== "" && gpa >= 0 && gpa <= 4 && credits > 0;
    if (!valid) return { points: 0, credits: 0, gpa: null, hasF: false, counted: 0 };
    return { points: gpa * credits, credits, gpa: round2(gpa), hasF: false, counted: 0 };
  }
  let points = 0;
  let credits = 0;
  let hasF = false;
  let counted = 0;
  for (const s of y.subjects) {
    const g = subjectGrade(s);
    if (!g || !(s.credit > 0)) continue;
    points += gradePoint(g) * s.credit;
    credits += s.credit;
    counted++;
    if (g === "F") hasF = true;
  }
  return { points, credits, gpa: credits > 0 ? round2(points / credits) : null, hasF, counted };
}

export interface Overall {
  years: YearResult[];
  points: number;
  credits: number;
  cgpa: number | null;
  hasF: boolean;
}

export function calcOverall(years: Year[]): Overall {
  const results = years.map(calcYear);
  const points = results.reduce((a, r) => a + r.points, 0);
  const credits = results.reduce((a, r) => a + r.credits, 0);
  return {
    years: results,
    points,
    credits,
    cgpa: credits > 0 ? round2(points / credits) : null,
    hasF: results.some((r) => r.hasF),
  };
}

let seq = 0;
export const newId = () => `${Date.now().toString(36)}${(seq++).toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export const emptySubject = (): Subject => ({
  id: newId(),
  name: "",
  mode: "grade",
  grade: "",
  marks: "",
  credit: 4,
  customCredit: false,
});

export const emptyYear = (): Year => ({
  quick: false,
  quickGpa: "",
  quickCredits: "",
  subjects: Array.from({ length: 8 }, emptySubject),
});

/** Strip float noise for display of point totals (109, 13.5). */
export const tidy = (n: number) => String(round2(n));
