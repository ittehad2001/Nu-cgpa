import { describe, expect, it } from "vitest";
import { GRADES, bandFor, calcOverall, calcYear, emptyYear, marksToGrade, percentToGrade, round2, type Grade, type Year } from "./grading";
import { cleanNumber } from "./i18n";

const yearOf = (grades: Grade[], credit = 4): Year => {
  const y = emptyYear();
  y.subjects = grades.map((g, i) => ({ ...y.subjects[0], id: String(i), grade: g, credit }));
  return y;
};

describe("NU grading", () => {
  it("reproduces the official example: 109 ÷ 32 = 3.41", () => {
    const r = calcYear(yearOf(["A-", "B+", "A+", "B+", "A-", "B+", "C+", "A+"]));
    expect(r.points).toBe(109);
    expect(r.credits).toBe(32);
    expect(r.gpa).toBe(3.41);
  });

  it("maps marks to grades by percentage of the paper", () => {
    expect(marksToGrade(80, 4)).toBe("A+");
    expect(marksToGrade(79, 4)).toBe("A");
    expect(marksToGrade(72, 4)).toBe("A-");
    expect(marksToGrade(39, 4)).toBe("F");
    expect(marksToGrade(40, 2)).toBe("A+"); // 50-mark paper: 40/50 = 80%
    expect(marksToGrade(101, 4)).toBeNull();
  });

  it("counts F as zero points but keeps its credits", () => {
    const r = calcYear(yearOf(["A+", "F"]));
    expect(r.gpa).toBe(2);
    expect(r.hasF).toBe(true);
  });

  it("ignores empty rows", () => {
    const y = emptyYear();
    y.subjects[0].grade = "A";
    expect(calcYear(y).gpa).toBe(3.75);
  });

  it("weights CGPA by credits, including quick-entry years", () => {
    const y1 = yearOf(["A+", "A+"]); // 32 pts / 8 cr
    const y2: Year = { ...emptyYear(), quick: true, quickGpa: "3", quickCredits: "24" }; // 72 / 24
    const o = calcOverall([y1, y2, emptyYear(), emptyYear()]);
    expect(o.credits).toBe(32);
    expect(o.cgpa).toBe(3.25);
  });

  it("rounds half-up and bands down", () => {
    expect(round2(3.405)).toBe(3.41);
    expect(bandFor(3.41)).toBe("B+");
    expect(bandFor(4)).toBe("A+");
    expect(bandFor(1.99)).toBe("F");
  });
});

describe("edge cases", () => {
  it("hits every grade boundary from the NU table", () => {
    const cases: [number, string][] = [
      [100, "A+"], [80, "A+"], [79.99, "A"], [75, "A"], [74, "A-"], [70, "A-"], [69, "B+"], [65, "B+"],
      [64, "B"], [60, "B"], [59, "B-"], [55, "B-"], [54, "C+"], [50, "C+"], [49, "C"], [45, "C"],
      [44, "D"], [40, "D"], [39.9, "F"], [0, "F"],
    ];
    for (const [pct, g] of cases) expect(percentToGrade(pct), `${pct}%`).toBe(g);
    expect(GRADES.map((g) => g.gp)).toEqual([4, 3.75, 3.5, 3.25, 3, 2.75, 2.5, 2.25, 2, 0]);
  });

  it("handles mixed 4- and 2-credit papers", () => {
    const y = emptyYear();
    y.subjects = [
      { ...y.subjects[0], grade: "A+", credit: 4 },
      { ...y.subjects[1], grade: "B", credit: 2 },
    ];
    const r = calcYear(y); // (16 + 6) / 6 = 3.666…
    expect(r.points).toBe(22);
    expect(r.credits).toBe(6);
    expect(r.gpa).toBe(3.67);
  });

  it("uses marks out of 25 × credit for custom credits", () => {
    expect(marksToGrade(60, 3)).toBe("A+"); // 60 / 75 = 80%
    expect(marksToGrade(51, 3)).toBe("B+"); // 51 / 75 = 68%
  });

  it("ignores invalid marks and zero-credit rows", () => {
    const y = emptyYear();
    y.subjects = [
      { ...y.subjects[0], mode: "marks", marks: "120" },
      { ...y.subjects[1], grade: "A+", credit: 0 },
      { ...y.subjects[2], mode: "marks", marks: "85" },
    ];
    expect(calcYear(y)).toMatchObject({ gpa: 4, credits: 4, counted: 1 });
  });

  it("rejects out-of-range quick GPA", () => {
    expect(calcYear({ ...emptyYear(), quick: true, quickGpa: "4.5", quickCredits: "32" }).gpa).toBeNull();
    expect(calcYear({ ...emptyYear(), quick: true, quickGpa: "3.5", quickCredits: "0" }).gpa).toBeNull();
  });

  it("returns null CGPA when nothing is entered", () => {
    expect(calcOverall([emptyYear(), emptyYear(), emptyYear(), emptyYear()]).cgpa).toBeNull();
  });

  it("cleans Bangla digits and stray characters from number inputs", () => {
    expect(cleanNumber("৭২")).toBe("72");
    expect(cleanNumber("৩.৫০")).toBe("3.50");
    expect(cleanNumber("7.2.5")).toBe("7.25");
    expect(cleanNumber("abc80")).toBe("80");
  });
});
