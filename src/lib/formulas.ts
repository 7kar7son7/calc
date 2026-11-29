export function round(n: number, d = 2) {
  if (!Number.isFinite(n)) return 0;
  const p = 10 ** d;
  return Math.round(n * p) / p;
}

export function pmt(principal: number, annualRatePct: number, months: number) {
  if (principal <= 0 || months <= 0) return 0;
  const r = annualRatePct / 100 / 12;
  if (r === 0) return principal / months;
  return (principal * r) / (1 - Math.pow(1 + r, -months));
}

export function loanSchedule(principal: number, annualRatePct: number, months: number, take = 12) {
  const payment = pmt(principal, annualRatePct, months);
  const r = annualRatePct / 100 / 12;
  let balance = principal;
  const rows: { n: number; interest: number; principal: number; balance: number }[] = [];
  for (let i = 1; i <= months && i <= take; i++) {
    const interest = balance * r;
    const prin = Math.min(payment - interest, balance);
    balance = Math.max(0, balance - prin);
    rows.push({ n: i, interest, principal: prin, balance });
  }
  const totalPaid = payment * months;
  return { payment, totalPaid, totalInterest: totalPaid - principal, rows };
}

export function vatFromNet(net: number, rate: number) {
  const vat = net * (rate / 100);
  return { net, vat, gross: net + vat };
}

export function vatFromGross(gross: number, rate: number) {
  const net = gross / (1 + rate / 100);
  return { net, vat: gross - net, gross };
}

export function percentOf(part: number, whole: number) {
  if (whole === 0) return 0;
  return (part / whole) * 100;
}

export function changePct(from: number, to: number) {
  if (from === 0) return 0;
  return ((to - from) / from) * 100;
}

export function compound(principal: number, ratePct: number, years: number, perYear: number) {
  const n = Math.max(1, perYear);
  const fv = principal * Math.pow(1 + ratePct / 100 / n, n * years);
  return { fv, interest: fv - principal };
}

export function discountPrice(price: number, offPct: number) {
  const save = price * (offPct / 100);
  return { save, final: price - save };
}

export function tipSplit(bill: number, tipPct: number, people: number) {
  const tip = bill * (tipPct / 100);
  const total = bill + tip;
  const n = Math.max(1, people);
  return { tip, total, perPerson: total / n };
}

export function netFromGross(gross: number, taxPct: number, socialPct: number) {
  const social = gross * (socialPct / 100);
  const taxable = gross - social;
  const tax = taxable * (taxPct / 100);
  const net = gross - social - tax;
  return { social, tax, net, effective: gross === 0 ? 0 : ((gross - net) / gross) * 100 };
}

export function hourlyFromSalary(annual: number, hoursWeek: number, weeks: number) {
  const hours = Math.max(1, hoursWeek) * Math.max(1, weeks);
  return { hourly: annual / hours, hours };
}

export function roi(gain: number, cost: number) {
  if (cost === 0) return { profit: gain - cost, pct: 0 };
  const profit = gain - cost;
  return { profit, pct: (profit / cost) * 100 };
}

export function bmi(kg: number, cm: number) {
  const m = cm / 100;
  if (m <= 0) return { value: 0, cat: "under" as const };
  const value = kg / (m * m);
  const cat = value < 18.5 ? "under" : value < 25 ? "normal" : value < 30 ? "over" : "obese";
  return { value, cat: cat as "under" | "normal" | "over" | "obese" };
}

export function tdee(kg: number, cm: number, age: number, sex: "m" | "f", activity: number) {
  const bmr = sex === "m" ? 10 * kg + 6.25 * cm - 5 * age + 5 : 10 * kg + 6.25 * cm - 5 * age - 161;
  return { bmr, tdee: bmr * activity };
}

export function fuelCost(distance: number, lPer100: number, price: number) {
  const liters = (distance / 100) * lPer100;
  return { liters, cost: liters * price };
}

export function ageFrom(iso: string, now = new Date()) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return { years: 0, months: 0, days: 0 };
  let years = now.getFullYear() - d.getFullYear();
  let months = now.getMonth() - d.getMonth();
  let days = now.getDate() - d.getDate();
  if (days < 0) {
    months -= 1;
    days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months, days };
}

export function splitBill(total: number, people: number, tipPct: number) {
  return tipSplit(total, tipPct, people);
}

const LENGTH: Record<string, number> = { m: 1, km: 1000, cm: 0.01, mm: 0.001, ft: 0.3048, in: 0.0254, mi: 1609.344 };
const WEIGHT: Record<string, number> = { kg: 1, g: 0.001, lb: 0.453592, oz: 0.0283495 };
const TEMP = ["c", "f", "k"] as const;

export function convertUnit(kind: "length" | "weight" | "temp", value: number, from: string, to: string) {
  if (kind === "temp") {
    let c = value;
    if (from === "f") c = ((value - 32) * 5) / 9;
    if (from === "k") c = value - 273.15;
    if (to === "c") return c;
    if (to === "f") return (c * 9) / 5 + 32;
    return c + 273.15;
  }
  const table = kind === "length" ? LENGTH : WEIGHT;
  const a = table[from];
  const b = table[to];
  if (!a || !b) return 0;
  return (value * a) / b;
}

export { LENGTH, WEIGHT, TEMP };

export const FX_FALLBACK: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  PLN: 4.0,
  GBP: 0.79,
  CHF: 0.88,
  CZK: 23.2,
  UAH: 41.5,
  JPY: 149,
};

export function fxConvert(amount: number, from: string, to: string, rates: Record<string, number>) {
  const a = rates[from] || 0;
  const b = rates[to] || 0;
  if (!a || !b) return 0;
  return (amount / a) * b;
}

/** Simple lease / car finance estimate: payment on (price - down - residual). */
export function leasePayment(price: number, down: number, residual: number, annualRatePct: number, months: number) {
  const financed = Math.max(0, price - down - residual);
  const payment = pmt(financed, annualRatePct, months);
  const total = payment * months + down + residual;
  return { financed, payment, total, interest: Math.max(0, payment * months - financed) };
}

/** Employer total cost from gross pay + employer contribution %. */
export function employerCost(gross: number, employerPct: number) {
  const contrib = gross * (employerPct / 100);
  const total = gross + contrib;
  return { contrib, total, annual: total * 12 };
}

/** Break-even units from fixed costs and contribution margin. */
export function breakEven(fixed: number, price: number, variable: number) {
  const margin = price - variable;
  if (margin <= 0) return { units: 0, revenue: 0, margin: 0 };
  const units = fixed / margin;
  return { units, revenue: units * price, margin };
}

/** Monthly deposit needed to reach a savings goal. */
export function savingsMonthly(goal: number, current: number, months: number, annualRatePct: number) {
  const n = Math.max(1, Math.floor(months));
  const r = annualRatePct / 100 / 12;
  const grown = current * Math.pow(1 + r, n);
  const need = goal - grown;
  if (need <= 0) return { monthly: 0, total: 0, grown };
  if (r === 0) return { monthly: need / n, total: need, grown };
  const monthly = (need * r) / (Math.pow(1 + r, n) - 1);
  return { monthly, total: monthly * n, grown };
}
