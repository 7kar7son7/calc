import type { CalcCategory, CalcId } from "@/config/calcs";

export type CalcCopy = {
  title: string;
  blurb: string;
  principal: string;
  rate: string;
  months: string;
  payment: string;
  totalPaid: string;
  totalInterest: string;
  interest: string;
  balance: string;
  firstMonths: string;
  net: string;
  vat: string;
  gross: string;
  vatRate: string;
  fromNet: string;
  fromGross: string;
  percentOf: string;
  change: string;
  part: string;
  whole: string;
  from: string;
  to: string;
  future: string;
  years: string;
  freq: string;
  price: string;
  off: string;
  save: string;
  final: string;
  bill: string;
  tip: string;
  total: string;
  each: string;
  people: string;
  tax: string;
  social: string;
  taxRate: string;
  socialRate: string;
  effective: string;
  hourly: string;
  hours: string;
  annual: string;
  hoursWeek: string;
  weeks: string;
  gain: string;
  cost: string;
  profit: string;
  roi: string;
  value: string;
  category: string;
  weight: string;
  height: string;
  age: string;
  sex: string;
  male: string;
  female: string;
  activity: string;
  act1: string;
  act2: string;
  act3: string;
  act4: string;
  bmr: string;
  tdee: string;
  distance: string;
  consumption: string;
  fuelPrice: string;
  liters: string;
  birth: string;
  days: string;
  monthsAge: string;
  kind: string;
  length: string;
  weightKind: string;
  temp: string;
  amount: string;
  input: string;
  fxNote: string;
  down: string;
  residual: string;
  financed: string;
  employerRate: string;
  employerCost: string;
  fixed: string;
  unitPrice: string;
  variable: string;
  units: string;
  margin: string;
  revenue: string;
  goal: string;
  current: string;
  monthlySave: string;
};

export type Dict = {
  meta: { siteName: string; tagline: string; homeTitle: string; homeDescription: string; keywords: string };
  nav: { builder: string; language: string; theme: string; menu: string; close: string; network: string };
  home: {
    badge: string;
    titleA: string;
    titleB: string;
    subtitle: string;
    answer: string;
    catsTitle: string;
    cats: Record<CalcCategory, string>;
    whyTitle: string;
    why: { t: string; d: string }[];
    faqTitle: string;
    faq: { q: string; a: string }[];
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
    stepsTitle: string;
    steps: { t: string; d: string }[];
  };
  builder: {
    result: string;
    copy: string;
    copied: string;
    currency: string;
    estimateNote: string;
    open: string;
    recent: string;
    share: string;
    shared: string;
    compare: string;
    scenarioA: string;
    scenarioB: string;
    diff: string;
    bmiCat: { under: string; normal: string; over: string; obese: string };
    calcs: Record<CalcId, CalcCopy>;
  };
  ads: { label: string };
  network: { title: string; subtitle: string };
};

const baseCalc: Omit<CalcCopy, "title" | "blurb"> = {
  principal: "Amount",
  rate: "Rate %",
  months: "Months",
  payment: "Monthly payment",
  totalPaid: "Total paid",
  totalInterest: "Total interest",
  interest: "Interest",
  balance: "Balance",
  firstMonths: "First 12 months of the schedule",
  net: "Net",
  vat: "VAT",
  gross: "Gross",
  vatRate: "VAT %",
  fromNet: "From net",
  fromGross: "From gross",
  percentOf: "Part of whole",
  change: "Change",
  part: "Part",
  whole: "Whole",
  from: "From",
  to: "To",
  future: "Future value",
  years: "Years",
  freq: "Compounds per year",
  price: "Price",
  off: "Discount %",
  save: "You save",
  final: "Final price",
  bill: "Bill",
  tip: "Tip",
  total: "Total",
  each: "Per person",
  people: "People",
  tax: "Income tax",
  social: "Social / other",
  taxRate: "Tax %",
  socialRate: "Social %",
  effective: "Effective rate",
  hourly: "Hourly rate",
  hours: "Hours / year",
  annual: "Annual salary",
  hoursWeek: "Hours / week",
  weeks: "Paid weeks / year",
  gain: "Return / revenue",
  cost: "Cost / investment",
  profit: "Profit",
  roi: "ROI",
  value: "BMI",
  category: "Category",
  weight: "Weight (kg)",
  height: "Height (cm)",
  age: "Age",
  sex: "Sex",
  male: "Male",
  female: "Female",
  activity: "Activity",
  act1: "Sedentary",
  act2: "Light",
  act3: "Moderate",
  act4: "Active",
  bmr: "BMR",
  tdee: "Daily calories (TDEE)",
  distance: "Distance (km)",
  consumption: "L / 100 km",
  fuelPrice: "Fuel price / L",
  liters: "Fuel used",
  birth: "Date of birth",
  days: "Days",
  monthsAge: "Months",
  kind: "Type",
  length: "Length",
  weightKind: "Weight",
  temp: "Temperature",
  amount: "Amount",
  input: "Value",
  fxNote: "Live USD rates from Frankfurter when available. Fallback rates are estimates.",
  down: "Down payment",
  residual: "Residual / balloon",
  financed: "Financed amount",
  employerRate: "Employer contrib. %",
  employerCost: "Employer cost",
  fixed: "Fixed costs",
  unitPrice: "Price / unit",
  variable: "Variable cost / unit",
  units: "Break-even units",
  margin: "Margin / unit",
  revenue: "Break-even revenue",
  goal: "Savings goal",
  current: "Current savings",
  monthlySave: "Monthly deposit needed",
};

function c(title: string, blurb: string, extra: Partial<CalcCopy> = {}): CalcCopy {
  return { ...baseCalc, title, blurb, ...extra };
}

export const en: Dict = {
  meta: {
    siteName: "DevStudioIT",
    tagline: "Free online calculators: loan, leasing, salary, savings, BMI, fuel. No signup.",
    homeTitle: "Free Online Calculators: Loan, Leasing, Salary, Savings, BMI",
    homeDescription:
      "Free online calculators for mortgage/loan payments, car leasing, VAT, net salary, employer cost, savings goals, break-even, BMI, fuel and currency. Compare scenarios and share links. No account.",
    keywords:
      "free loan calculator, leasing calculator, mortgage payment, VAT calculator, salary calculator net, employer cost, savings goal calculator, break even calculator, BMI calculator, fuel cost, currency converter",
  },
  nav: {
    builder: "Calculators",
    language: "Language",
    theme: "Toggle theme",
    menu: "Menu",
    close: "Close",
    network: "More DevStudioIT apps",
  },
  home: {
    badge: "20 free calculators · Compare · Share",
    titleA: "Free calculators.",
    titleB: "Fast, clear, online.",
    subtitle: "Loan, leasing, salary, savings, BMI, fuel and more. Live results, scenario compare and shareable links. Nothing is uploaded.",
    answer:
      "DevStudioIT Calc is a free online calculator hub for loan payments, car leasing, VAT, salary estimates, employer cost, savings goals, break-even, percentages, compound interest, ROI, BMI, calories, fuel cost, age, bill split, units and currency. Compare two scenarios and share a URL with your numbers.",
    catsTitle: "Choose a calculator",
    cats: { money: "Money", work: "Work & business", health: "Health", everyday: "Everyday" },
    whyTitle: "Why these calculators",
    why: [
      { t: "Built for search intents", d: "Loan, leasing, savings goal, employer cost, break-even and BMI in one place." },
      { t: "Compare scenarios", d: "Side-by-side A/B for loan, leasing, salary, employer cost and savings." },
      { t: "Shareable links", d: "Copy a URL with your inputs so someone else sees the same numbers." },
      { t: "Private", d: "No account. Values stay in the browser (currency may fetch public rates)." },
    ],
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "Are these calculators free?",
        a: "Yes. All 20 calculators are free, with no signup and no usage limit. The site is funded by advertising.",
      },
      {
        q: "Can I compare two loan or salary scenarios?",
        a: "Yes. On loan, leasing, salary, employer cost and savings pages, turn on Compare to see scenario A and B side by side.",
      },
      {
        q: "Can I share my calculation?",
        a: "Yes. Use Share link. The URL keeps your inputs so the other person opens the same scenario.",
      },
      {
        q: "Is the salary or employer calculator exact for my country?",
        a: "No. They are transparent estimates from percentages you enter. Use them for planning, not as payroll software.",
      },
    ],
    ctaTitle: "Need invoices or CV too?",
    ctaText: "DevStudioIT also has a document generator, CV builder, hardware tests and 85 browser tools.",
    ctaButton: "Open DevStudioIT Tools",
    stepsTitle: "How it works",
    steps: [
      { t: "Pick a calculator", d: "Loan, leasing, salary, savings, BMI or another tool." },
      { t: "Enter numbers", d: "Results update instantly. Optionally compare A vs B." },
      { t: "Copy or share", d: "Copy the result or share a link with your inputs." },
    ],
  },
  builder: {
    result: "Result",
    copy: "Copy",
    copied: "Copied",
    currency: "Currency",
    estimateNote: "Estimate only. Tax rules differ by country and contract type.",
    open: "Open",
    recent: "Recently copied",
    share: "Share link",
    shared: "Link copied",
    compare: "Compare scenarios",
    scenarioA: "Scenario A",
    scenarioB: "Scenario B",
    diff: "Difference",
    bmiCat: { under: "Underweight", normal: "Normal", over: "Overweight", obese: "Obesity" },
    calcs: {
      loan: c("Loan / mortgage calculator", "Monthly payment, total cost and interest from amount, rate and term."),
      leasing: c("Leasing / car payment calculator", "Estimate monthly lease payment from price, down payment, residual, rate and term."),
      vat: c("VAT calculator", "Add or extract VAT. Switch net to gross or gross to net."),
      percent: c("Percent calculator", "What percent is X of Y, and percent change from A to B."),
      compound: c("Compound interest", "Future value of savings with annual rate and compounding frequency."),
      savings: c("Savings goal calculator", "How much to save monthly to reach a goal in a set time."),
      discount: c("Discount calculator", "Final price and amount saved from a percent off."),
      tip: c("Tip calculator", "Tip amount and split per person."),
      salary: c("Salary calculator (estimate)", "Gross to net using tax % and social %. Not official payroll."),
      employer: c("Employer cost calculator", "Total cost of an employee from gross and employer contribution %."),
      hourly: c("Hourly rate calculator", "Turn annual salary into an hourly rate."),
      roi: c("ROI calculator", "Return on investment from cost and return."),
      breakeven: c("Break-even calculator", "Units and revenue needed to cover fixed costs."),
      bmi: c("BMI calculator", "Body mass index from weight and height."),
      calories: c("Calorie calculator", "BMR and TDEE from Mifflin-St Jeor."),
      fuel: c("Fuel cost calculator", "Trip cost from distance, L/100 km and price."),
      age: c("Age calculator", "Exact age in years, months and days."),
      split: c("Bill split calculator", "Split a bill with optional tip."),
      unit: c("Unit converter", "Length, weight and temperature."),
      currency: c("Currency converter", "Convert between currencies with live USD rates when available."),
    },
  },
  ads: { label: "Ad" },
  network: {
    title: "More from DevStudioIT",
    subtitle: "Free apps that work together.",
  },
};
