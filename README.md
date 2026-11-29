# DevStudioIT (Calc)

Free online calculators: loan, VAT, salary, BMI, fuel, currency and more.

- Site: https://calc.devstudioit.app
- Stack: Next.js static export, React 19, Tailwind 4
- Locales: 18 languages
- Sister apps: Tools, Test, CV, Docs, Lektor

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm start
```

Output goes to `out/` for static hosting.

## Ads

Adsterra is off until `NEXT_PUBLIC_ADSTERRA=1` and zone keys are set in `src/config/site.ts`.
