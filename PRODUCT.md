# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript, plain CSS (no Tailwind). Static build deployed to Netlify (`netlify.toml`). No backend, no accounts.

## Users

Honours students of National University (NU), Gazipur, Bangladesh, mostly on phones, often right after results are published, checking a year's GPA or their running CGPA. Many read Bangla first; results sheets list letter grades per subject.

## Product Purpose

Calculate per-year GPA and overall CGPA exactly as NU's official grading rules define them, and show the working so students can trust and verify the number.

## Positioning

Implements NU's published rule literally: GP × credit summed, divided by total credits; CGPA is all four years' points over all credits. Shows the same working the official example shows (109 ÷ 32 = 3.41).

## Capabilities and Constraints

- Grading table: 80+ A+ 4.00 · 75–79 A 3.75 · 70–74 A- 3.50 · 65–69 B+ 3.25 · 60–64 B 3.00 · 55–59 B- 2.75 · 50–54 C+ 2.50 · 45–49 C 2.25 · 40–44 D 2.00 · <40 F 0.00.
- Credits: 100-mark paper = 4, 50-mark paper = 2, custom allowed.
- Input per subject: letter grade (default) or marks → grade.
- Four years as tabs; each year can instead take a known GPA + total credits.
- F counts as 0 × credit (per formula) and triggers a "result withheld" warning.
- Results rounded to two decimals, half-up. CGPA also shown as letter-grade band (floor).
- EN / বাংলা language switch; entries persist in localStorage; reset action.
- Extras: grading-table reference panel, GPA trend across years. Print/share deferred.

## Brand Commitments

Black-and-white monochrome only, light and dark themes (follows system by default). Red reserved solely for the F warning.

## Evidence on Hand

Official NU grading table and the worked example (8 subjects × 4 credits, 109 points, 32 credits, GPA 3.41). No testimonials, usage numbers, or affiliation with NU; the app must not claim to be official.

## Product Principles

1. The number must match NU's rule exactly; show the working.
2. Phone-first: entering eight grades should take seconds.
3. Nothing lost on refresh; nothing sent anywhere.
4. Bangla is a first-class language, not a translation afterthought.

## Accessibility & Inclusion

Bangla script rendering must be legible at small sizes; full keyboard operation; WCAG AA contrast in both themes.
