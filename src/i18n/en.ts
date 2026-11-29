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
};

function c(title: string, blurb: string, extra: Partial<CalcCopy> = {}): CalcCopy {
  return { ...baseCalc, title, blurb, ...extra };
}

export const en: Dict = {
  meta: {
    siteName: "DevStudioIT",
    tagline: "Free online calculators: loan, VAT, salary, BMI, fuel, currency. No signup.",
    homeTitle: "Free Online Calculators: Loan, VAT, Salary, BMI, Fuel",
    homeDescription:
      "Free online calculators for mortgage/loan payments, VAT, net salary estimates, percentages, compound interest, BMI, calories, fuel cost and currency. Instant results in your browser. No account.",
    keywords:
      "free loan calculator, mortgage payment calculator, VAT calculator, salary calculator net, percent calculator, compound interest, BMI calculator, fuel cost calculator, tip calculator, currency converter, ROI calculator",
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
    badge: "16 free calculators · Instant · Private",
    titleA: "Free calculators.",
    titleB: "Fast, clear, online.",
    subtitle: "Loan, VAT, salary, BMI, fuel, currency and more. Results update as you type. Nothing is uploaded.",
    answer:
      "DevStudioIT Calc is a free online calculator hub for loan payments, VAT, salary estimates, percentages, compound interest, discounts, tips, hourly rate, ROI, BMI, calories, fuel cost, age, bill split, unit conversion and currency.",
    catsTitle: "Choose a calculator",
    cats: { money: "Money", work: "Work & business", health: "Health", everyday: "Everyday" },
    whyTitle: "Why these calculators",
    why: [
      { t: "Built for search intents", d: "Loan payment, VAT from net/gross, BMI, fuel trip cost and more in one place." },
      { t: "Live results", d: "The answer panel updates while you type. Copy the result in one click." },
      { t: "Private", d: "No account. Loan and salary numbers stay in your browser." },
      { t: "Sticky result card", d: "On desktop the result stays visible while you scroll inputs." },
    ],
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "Are these calculators free?",
        a: "Yes. All 16 calculators are free, with no signup and no usage limit. The site is funded by advertising.",
      },
      {
        q: "Is the loan calculator a mortgage calculator?",
        a: "Yes. Enter amount, annual interest rate and term in months to get monthly payment, total interest and the first year of the schedule.",
      },
      {
        q: "Is the salary calculator exact for my country?",
        a: "No. It is a transparent estimate from gross, tax % and social %. Use it for planning, not as payroll software.",
      },
      {
        q: "Do you store my numbers?",
        a: "No server storage. Values live in the page. Currency may fetch public exchange rates in the browser.",
      },
    ],
    ctaTitle: "Need invoices or CV too?",
    ctaText: "DevStudioIT also has a document generator, CV builder, hardware tests and 85 browser tools.",
    ctaButton: "Open DevStudioIT Tools",
    stepsTitle: "How it works",
    steps: [
      { t: "Pick a calculator", d: "Loan, VAT, salary, BMI, fuel or another tool." },
      { t: "Enter numbers", d: "Results update instantly on the right." },
      { t: "Copy or compare", d: "Copy the main result or tweak inputs to compare scenarios." },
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
    bmiCat: { under: "Underweight", normal: "Normal", over: "Overweight", obese: "Obesity" },
    calcs: {
      loan: c("Loan / mortgage calculator", "Monthly payment, total cost and interest from amount, rate and term."),
      vat: c("VAT calculator", "Add or extract VAT. Switch net to gross or gross to net."),
      percent: c("Percent calculator", "What percent is X of Y, and percent change from A to B."),
      compound: c("Compound interest", "Future value of savings with annual rate and compounding frequency."),
      discount: c("Discount calculator", "Final price and amount saved from a percent off."),
      tip: c("Tip calculator", "Tip amount and split per person."),
      salary: c("Salary calculator (estimate)", "Gross to net using tax % and social %. Not official payroll."),
      hourly: c("Hourly rate calculator", "Turn annual salary into an hourly rate."),
      roi: c("ROI calculator", "Return on investment from cost and return."),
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
