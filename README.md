# NU CGPA Calculator

GPA / CGPA calculator for National University (Bangladesh) honours students, following the official grading table.

- GPA = Σ(grade point × credit) ÷ Σ credits · CGPA = all years' points ÷ all credits
- 100-mark paper = 4 credits, 50-mark paper = 2 credits (custom allowed)
- Enter letter grades or marks, or a known year GPA + credits
- English / বাংলা, light / dark, saved in the browser

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # grading-rule tests (incl. official 109 ÷ 32 = 3.41 example)
npm run build    # outputs dist/
```

## Deploy to Netlify

`netlify.toml` is included (build `npm run build`, publish `dist`, Node 20).
Push the repo to GitHub and "Import from Git" in Netlify, or drag the `dist/` folder into Netlify Drop.
