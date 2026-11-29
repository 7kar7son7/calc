export type CalcCategory = "money" | "work" | "health" | "everyday";

export type CalcId =
  | "loan"
  | "vat"
  | "percent"
  | "compound"
  | "discount"
  | "tip"
  | "salary"
  | "hourly"
  | "roi"
  | "bmi"
  | "calories"
  | "fuel"
  | "age"
  | "split"
  | "unit"
  | "currency";

export const CALC_CATEGORIES: { id: CalcCategory; calcs: CalcId[] }[] = [
  { id: "money", calcs: ["loan", "vat", "percent", "compound", "discount", "tip", "currency"] },
  { id: "work", calcs: ["salary", "hourly", "roi"] },
  { id: "health", calcs: ["bmi", "calories"] },
  { id: "everyday", calcs: ["fuel", "age", "split", "unit"] },
];

export const ALL_CALCS: CalcId[] = CALC_CATEGORIES.flatMap((g) => g.calcs);

export function isCalcId(v: string): v is CalcId {
  return (ALL_CALCS as string[]).includes(v);
}

export const RELATED_CALCS: Record<CalcId, CalcId[]> = {
  loan: ["compound", "percent", "salary"],
  vat: ["percent", "discount", "salary"],
  percent: ["discount", "vat", "roi"],
  compound: ["loan", "roi", "percent"],
  discount: ["percent", "vat", "tip"],
  tip: ["split", "percent", "discount"],
  salary: ["hourly", "loan", "vat"],
  hourly: ["salary", "roi", "percent"],
  roi: ["compound", "percent", "hourly"],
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
  vat: "VAT calculator, add VAT, extract VAT, net to gross",
  percent: "percent calculator, percentage of, percent change",
  compound: "compound interest calculator, future value, savings calculator",
  discount: "discount calculator, sale price, percent off",
  tip: "tip calculator, gratuity, split bill tip",
  salary: "salary calculator, gross to net, take home pay estimate",
  hourly: "hourly rate calculator, salary to hourly",
  roi: "ROI calculator, return on investment",
  bmi: "BMI calculator, body mass index",
  calories: "calorie calculator, TDEE, BMR, Mifflin St Jeor",
  fuel: "fuel cost calculator, trip cost, L per 100 km",
  age: "age calculator, exact age, date of birth",
  split: "bill split calculator, split the check",
  unit: "unit converter, km to miles, kg to lb, celsius to fahrenheit",
  currency: "currency converter, exchange rate, EUR to PLN",
};
