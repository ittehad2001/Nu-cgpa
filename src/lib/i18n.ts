export type Lang = "en" | "bn";

const en = {
  appName: "NU CGPA",
  appSub: "Honours GPA & CGPA · NU grading",
  enterBy: "Enter by",
  cgpaEmpty: "Pick grades in any year to see your CGPA.",
  year: (n: number) => `Year ${n}`,
  yearShort: (n: number) => `Y${n}`,
  subjects: "Subjects",
  knownGpa: "Known GPA",
  subject: "Subject",
  subjectPh: (n: number) => `Subject ${n}`,
  grade: "Grade",
  marks: "Marks",
  credit: "Credit",
  custom: "Custom",
  outOf: (n: number) => `/ ${n}`,
  pick: "Choose grade",
  namePh: "Subject name (optional)",
  remove: "Remove subject",
  addSubject: "Add subject",
  marks100: "100 marks",
  marks50: "50 marks",
  yearGpa: "Year GPA",
  totalCredits: "Total credits",
  quickHint: "Already know this year’s GPA? Enter it with the year’s total credits; CGPA stays credit-weighted.",
  working: "Points ÷ credits",
  noData: "Add a grade to see this year’s GPA.",
  noDataQuick: "Enter the GPA and total credits.",
  gpaPh: "e.g. 3.41",
  creditsPh: "e.g. 32",
  cgpa: "CGPA",
  band: "Grade band",
  totalPoints: "Total points",
  credits: "Credits",
  yearsCounted: "Years counted",
  trend: "GPA by year",
  trendEmpty: "Year GPAs will plot here as you fill them in.",
  gradingTable: "Grading system",
  percent: "Marks %",
  lg: "LG",
  gp: "GP",
  fWarn: "An F is counted as 0.00, but NU withholds the result until the failed paper is cleared.",
  reset: "Reset all",
  resetYear: "Clear year",
  confirmReset: "Clear every year and start over?",
  confirmResetYear: "Clear all subjects in this year?",
  theme: "Toggle theme",
  language: "বাংলা",
  languageLabel: "Switch to Bangla",
  invalidMarks: (max: number) => `0–${max}`,
  invalidGpa: "0.00–4.00",
  invalidCredits: "Must be more than 0",
  footer: "Unofficial tool. Follows the National University grading table; verify with your official result.",
  saved: "Saved on this device",
  rule: "Credit: 100-mark paper = 4, 50-mark paper = 2.",
  creditsUnit: (n: string) => `${n} cr`,
};

export type Strings = typeof en;

const BN_ORD = ["১ম", "২য়", "৩য়", "৪র্থ"];

const bn: Strings = {
  appName: "NU CGPA",
  appSub: "অনার্স জিপিএ ও সিজিপিএ · জাতীয় বিশ্ববিদ্যালয়",
  enterBy: "লিখুন",
  cgpaEmpty: "যেকোনো বর্ষে গ্রেড দিলে সিজিপিএ দেখা যাবে।",
  year: (n) => `${BN_ORD[n - 1]} বর্ষ`,
  yearShort: (n) => BN_ORD[n - 1],
  subjects: "বিষয়ভিত্তিক",
  knownGpa: "জানা জিপিএ",
  subject: "বিষয়",
  subjectPh: (n) => `বিষয় ${toBnDigits(String(n))}`,
  grade: "গ্রেড",
  marks: "নম্বর",
  credit: "ক্রেডিট",
  custom: "অন্যান্য",
  outOf: (n) => `/ ${toBnDigits(String(n))}`,
  pick: "গ্রেড বাছুন",
  namePh: "বিষয়ের নাম (ঐচ্ছিক)",
  remove: "বিষয় মুছুন",
  addSubject: "বিষয় যোগ করুন",
  marks100: "১০০ নম্বর",
  marks50: "৫০ নম্বর",
  yearGpa: "বর্ষের জিপিএ",
  totalCredits: "মোট ক্রেডিট",
  quickHint: "এই বর্ষের জিপিএ জানা থাকলে মোট ক্রেডিটসহ লিখুন; সিজিপিএ ক্রেডিট অনুযায়ী হিসাব হবে।",
  working: "পয়েন্ট ÷ ক্রেডিট",
  noData: "জিপিএ দেখতে একটি গ্রেড দিন।",
  noDataQuick: "জিপিএ ও মোট ক্রেডিট লিখুন।",
  gpaPh: "যেমন ৩.৪১",
  creditsPh: "যেমন ৩২",
  cgpa: "সিজিপিএ",
  band: "গ্রেড",
  totalPoints: "মোট পয়েন্ট",
  credits: "ক্রেডিট",
  yearsCounted: "গণনাকৃত বর্ষ",
  trend: "বর্ষভিত্তিক জিপিএ",
  trendEmpty: "বর্ষের জিপিএ দিলে এখানে দেখা যাবে।",
  gradingTable: "গ্রেডিং সিস্টেম",
  percent: "নম্বর %",
  lg: "লেটার গ্রেড",
  gp: "জিপি",
  fWarn: "F গ্রেড ০.০০ ধরা হয়েছে, তবে ফেল করা বিষয়ে পাস না করা পর্যন্ত জাতীয় বিশ্ববিদ্যালয় ফলাফল স্থগিত রাখে।",
  reset: "সব মুছুন",
  resetYear: "বর্ষ মুছুন",
  confirmReset: "সব বর্ষের তথ্য মুছে নতুন করে শুরু করবেন?",
  confirmResetYear: "এই বর্ষের সব বিষয় মুছবেন?",
  theme: "থিম পরিবর্তন",
  language: "EN",
  languageLabel: "Switch to English",
  invalidMarks: (max) => `০–${toBnDigits(String(max))}`,
  invalidGpa: "০.০০–৪.০০",
  invalidCredits: "০-এর বেশি হতে হবে",
  footer: "অনানুষ্ঠানিক টুল। জাতীয় বিশ্ববিদ্যালয়ের গ্রেডিং টেবিল অনুসারে; অফিসিয়াল ফলাফলের সাথে মিলিয়ে নিন।",
  saved: "এই ডিভাইসে সংরক্ষিত",
  rule: "ক্রেডিট: ১০০ নম্বর = ৪, ৫০ নম্বর = ২।",
  creditsUnit: (n) => `${toBnDigits(n)} ক্রে.`,
};

export const STRINGS: Record<Lang, Strings> = { en, bn };

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
export function toBnDigits(s: string): string {
  return s.replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]);
}

export function fmt(n: number, lang: Lang, decimals?: number): string {
  const s = decimals === undefined ? String(n) : n.toFixed(decimals);
  return lang === "bn" ? toBnDigits(s) : s;
}

/** Accept Bangla or Latin digits (and "।"/"," typed as a decimal point); keep one decimal point. */
export function cleanNumber(raw: string): string {
  const latin = raw
    .replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)))
    .replace(/[,।]/g, ".")
    .replace(/[^0-9.]/g, "");
  const i = latin.indexOf(".");
  return i === -1 ? latin : latin.slice(0, i + 1) + latin.slice(i + 1).replace(/\./g, "");
}
