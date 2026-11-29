export type CalcCategory = "money" | "work" | "health" | "everyday";

export type CalcId =
  | "loan"
  | "leasing"
  | "vat"
  | "percent"
  | "compound"
  | "savings"
  | "discount"
  | "tip"
  | "salary"
  | "employer"
  | "hourly"
  | "roi"
  | "breakeven"
  | "bmi"
  | "calories"
  | "fuel"
  | "age"
  | "split"
  | "unit"
  | "currency";

export const CALC_CATEGORIES: { id: CalcCategory; calcs: CalcId[] }[] = [
  { id: "money", calcs: ["loan", "leasing", "vat", "percent", "compound", "savings", "discount", "tip", "currency"] },
  { id: "work", calcs: ["salary", "employer", "hourly", "roi", "breakeven"] },
  { id: "health", calcs: ["bmi", "calories"] },
  { id: "everyday", calcs: ["fuel", "age", "split", "unit"] },
];

export const ALL_CALCS: CalcId[] = CALC_CATEGORIES.flatMap((g) => g.calcs);

export function isCalcId(v: string): v is CalcId {
  return (ALL_CALCS as string[]).includes(v);
}

/** Calculators that support side-by-side scenario A/B. */
export const COMPARE_CALCS: CalcId[] = ["loan", "leasing", "salary", "employer", "savings"];

export const RELATED_CALCS: Record<CalcId, CalcId[]> = {
  loan: ["leasing", "savings", "salary"],
  leasing: ["loan", "savings", "breakeven"],
  vat: ["percent", "discount", "salary"],
  percent: ["discount", "vat", "roi"],
  compound: ["savings", "loan", "roi"],
  savings: ["compound", "loan", "percent"],
  discount: ["percent", "vat", "tip"],
  tip: ["split", "percent", "discount"],
  salary: ["employer", "hourly", "loan"],
  employer: ["salary", "hourly", "breakeven"],
  hourly: ["salary", "employer", "roi"],
  roi: ["breakeven", "compound", "percent"],
  breakeven: ["roi", "employer", "percent"],
  bmi: ["calories", "age", "unit"],
  calories: ["bmi", "age", "fuel"],
  fuel: ["split", "currency", "percent"],
  age: ["bmi", "calories", "unit"],
  split: ["tip", "percent", "discount"],
  unit: ["currency", "fuel", "bmi"],
  currency: ["percent", "vat", "unit"],
};

export const CALC_KEYWORDS: Record<CalcId, string> = {
  loan: "loan calculator, mortgage payment calculator, monthly payment, amortization schedule",
  leasing: "leasing calculator, car lease payment, auto finance estimate",
  vat: "VAT calculator, add VAT, extract VAT, net to gross",
  percent: "percent calculator, percentage of, percent change",
  compound: "compound interest calculator, future value, savings calculator",
  savings: "savings goal calculator, monthly savings needed, how much to save",
  discount: "discount calculator, sale price, percent off",
  tip: "tip calculator, gratuity, split bill tip",
  salary: "salary calculator, gross to net, take home pay estimate",
  employer: "employer cost calculator, cost of employee, payroll cost",
  hourly: "hourly rate calculator, salary to hourly",
  roi: "ROI calculator, return on investment",
  breakeven: "break even calculator, break-even point, contribution margin",
  bmi: "BMI calculator, body mass index",
  calories: "calorie calculator, TDEE, BMR, Mifflin St Jeor",
  fuel: "fuel cost calculator, trip cost, L per 100 km",
  age: "age calculator, exact age, date of birth",
  split: "bill split calculator, split the check",
  unit: "unit converter, km to miles, kg to lb, celsius to fahrenheit",
  currency: "currency converter, exchange rate, EUR to PLN",
};

export const CALC_CROSS: Partial<Record<CalcId, { app: "docs" | "cv" | "tools"; href: string; en: string; pl: string }>> = {
  loan: { app: "docs", href: "https://docs.devstudioit.app", en: "Need an invoice or contract after the loan math?", pl: "Po wyliczeniu kredytu potrzebujesz faktury albo umowy?" },
  salary: { app: "cv", href: "https://cv.devstudioit.app", en: "Updating your CV for a new salary band?", pl: "Aktualizujesz CV pod nowa pensje?" },
  hourly: { app: "cv", href: "https://cv.devstudioit.app", en: "Build a free CV for freelancing rates.", pl: "Zrob darmowe CV pod stawki freelancerskie." },
  employer: { app: "docs", href: "https://docs.devstudioit.app", en: "Create a free employment contract draft.", pl: "Zrob darmowy szkic umowy o prace." },
  fuel: { app: "tools", href: "https://tools.devstudioit.app", en: "More free browser tools for everyday tasks.", pl: "Wiecej darmowych narzedzi w przegladarce." },
  currency: { app: "tools", href: "https://tools.devstudioit.app", en: "More free converters and PDF tools.", pl: "Wiecej darmowych konwerterow i narzedzi PDF." },
};
