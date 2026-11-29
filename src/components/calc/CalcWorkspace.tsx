"use client";

import { Copy, GitCompareArrows, Link2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { COMPARE_CALCS, type CalcId } from "@/config/calcs";
import type { Dict } from "@/i18n";
import {
  ageFrom,
  bmi,
  breakEven,
  changePct,
  compound,
  convertUnit,
  discountPrice,
  employerCost,
  FX_FALLBACK,
  fuelCost,
  fxConvert,
  hourlyFromSalary,
  leasePayment,
  loanSchedule,
  netFromGross,
  percentOf,
  round,
  roi,
  savingsMonthly,
  tdee,
  tipSplit,
  vatFromGross,
  vatFromNet,
} from "@/lib/formulas";
import { numFromSearch, shareUrlNow, strFromSearch, writeSearch } from "@/lib/shareParams";

const inputClass =
  "w-full rounded-xl border border-soft bg-[var(--input)] px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-1.5 text-sm">
      <span className="font-semibold">{label}</span>
      {children}
    </label>
  );
}

function Currency({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  return (
    <Field label={label}>
      <input className={inputClass} value={value} onChange={(e) => onChange(e.target.value.toUpperCase())} maxLength={6} />
    </Field>
  );
}

function Num({ value, onChange, step = "any", min }: { value: number; onChange: (n: number) => void; step?: string; min?: number }) {
  return (
    <input
      className={inputClass}
      type="number"
      step={step}
      min={min}
      value={Number.isFinite(value) ? value : 0}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  );
}

function money(n: number, cur = "") {
  const s = round(n, 2).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return cur ? `${s} ${cur}` : s;
}

function copyText(text: string) {
  void navigator.clipboard?.writeText(text);
}

type Line = [string, string];
type Result = { lines: Line[]; copy: string; note?: string; extra?: { n: number; interest: number; principal: number; balance: number }[]; primary?: number };

function defaultAmount(id: CalcId) {
  if (id === "loan" || id === "leasing") return 300000;
  if (id === "salary" || id === "employer" || id === "hourly") return 12000;
  if (id === "tip" || id === "split") return 180;
  if (id === "discount") return 249;
  if (id === "compound" || id === "savings") return 10000;
  if (id === "currency") return 100;
  if (id === "unit") return 10;
  if (id === "vat") return 1000;
  if (id === "breakeven") return 50000;
  return 1000;
}

function defaultRate(id: CalcId) {
  if (id === "tip" || id === "split") return 10;
  if (id === "discount") return 20;
  if (id === "compound" || id === "savings") return 5;
  if (id === "leasing") return 8;
  if (id === "employer") return 20.48;
  return 7.2;
}

export function CalcWorkspace({ id, labels }: { id: CalcId; labels: Dict["builder"] }) {
  const L = labels.calcs[id];
  const canCompare = COMPARE_CALCS.includes(id);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);
  const [compare, setCompare] = useState(false);
  const hydrated = useRef(false);

  const [amount, setAmount] = useState(() => defaultAmount(id));
  const [rate, setRate] = useState(() => defaultRate(id));
  const [months, setMonths] = useState(() => (id === "leasing" ? 36 : id === "savings" ? 60 : 300));
  const [vatRate, setVatRate] = useState(23);
  const [mode, setMode] = useState<"net" | "gross">("net");
  const [part, setPart] = useState(25);
  const [whole, setWhole] = useState(200);
  const [from, setFrom] = useState(80);
  const [to, setTo] = useState(100);
  const [years, setYears] = useState(10);
  const [freq, setFreq] = useState(12);
  const [people, setPeople] = useState(3);
  const [tax, setTax] = useState(12);
  const [social, setSocial] = useState(13.71);
  const [hours, setHours] = useState(40);
  const [weeks, setWeeks] = useState(52);
  const [gain, setGain] = useState(15000);
  const [cost, setCost] = useState(10000);
  const [kg, setKg] = useState(78);
  const [cm, setCm] = useState(178);
  const [age, setAge] = useState(32);
  const [sex, setSex] = useState<"m" | "f">("m");
  const [act, setAct] = useState(1.55);
  const [km, setKm] = useState(450);
  const [l100, setL100] = useState(6.4);
  const [price, setPrice] = useState(() => (id === "leasing" ? 120000 : 6.2));
  const [born, setBorn] = useState("1994-05-12");
  const [kind, setKind] = useState<"length" | "weight" | "temp">("length");
  const [uFrom, setUFrom] = useState("km");
  const [uTo, setUTo] = useState("mi");
  const [fxFrom, setFxFrom] = useState("EUR");
  const [fxTo, setFxTo] = useState("PLN");
  const [fxRates, setFxRates] = useState(FX_FALLBACK);
  const [cur, setCur] = useState("PLN");
  const [down, setDown] = useState(30000);
  const [residual, setResidual] = useState(90000);
  const [goal, setGoal] = useState(100000);
  const [current, setCurrent] = useState(5000);
  const [fixed, setFixed] = useState(20000);
  const [unitPrice, setUnitPrice] = useState(80);
  const [variable, setVariable] = useState(35);

  const [amountB, setAmountB] = useState(() => defaultAmount(id) * 0.85);
  const [rateB, setRateB] = useState(() => defaultRate(id) - 0.5);
  const [monthsB, setMonthsB] = useState(() => (id === "leasing" ? 48 : id === "savings" ? 84 : 360));
  const [taxB, setTaxB] = useState(12);
  const [socialB, setSocialB] = useState(13.71);
  const [downB, setDownB] = useState(40000);
  const [residualB, setResidualB] = useState(70000);
  const [goalB, setGoalB] = useState(120000);
  const [currentB, setCurrentB] = useState(8000);
  const [employerB, setEmployerB] = useState(22);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    setAmount(numFromSearch(sp, "amount", defaultAmount(id)));
    setRate(numFromSearch(sp, "rate", defaultRate(id)));
    setMonths(numFromSearch(sp, "months", id === "leasing" ? 36 : id === "savings" ? 60 : 300));
    setVatRate(numFromSearch(sp, "vat", 23));
    setMode(strFromSearch(sp, "mode", "net") === "gross" ? "gross" : "net");
    setPart(numFromSearch(sp, "part", 25));
    setWhole(numFromSearch(sp, "whole", 200));
    setFrom(numFromSearch(sp, "fromN", 80));
    setTo(numFromSearch(sp, "toN", 100));
    setYears(numFromSearch(sp, "years", 10));
    setFreq(numFromSearch(sp, "freq", 12));
    setPeople(numFromSearch(sp, "people", 3));
    setTax(numFromSearch(sp, "tax", 12));
    setSocial(numFromSearch(sp, "social", 13.71));
    setHours(numFromSearch(sp, "hours", 40));
    setWeeks(numFromSearch(sp, "weeks", 52));
    setGain(numFromSearch(sp, "gain", 15000));
    setCost(numFromSearch(sp, "cost", 10000));
    setKg(numFromSearch(sp, "kg", 78));
    setCm(numFromSearch(sp, "cm", 178));
    setAge(numFromSearch(sp, "age", 32));
    setSex(strFromSearch(sp, "sex", "m") === "f" ? "f" : "m");
    setAct(numFromSearch(sp, "act", 1.55));
    setKm(numFromSearch(sp, "km", 450));
    setL100(numFromSearch(sp, "l100", 6.4));
    setPrice(numFromSearch(sp, "price", id === "leasing" ? 120000 : 6.2));
    setBorn(strFromSearch(sp, "born", "1994-05-12"));
    setKind((strFromSearch(sp, "kind", "length") as typeof kind) || "length");
    setUFrom(strFromSearch(sp, "uFrom", "km"));
    setUTo(strFromSearch(sp, "uTo", "mi"));
    setFxFrom(strFromSearch(sp, "fxFrom", "EUR"));
    setFxTo(strFromSearch(sp, "fxTo", "PLN"));
    setCur(strFromSearch(sp, "cur", "PLN"));
    setDown(numFromSearch(sp, "down", 30000));
    setResidual(numFromSearch(sp, "residual", 90000));
    setGoal(numFromSearch(sp, "goal", 100000));
    setCurrent(numFromSearch(sp, "current", 5000));
    setFixed(numFromSearch(sp, "fixed", 20000));
    setUnitPrice(numFromSearch(sp, "unitPrice", 80));
    setVariable(numFromSearch(sp, "variable", 35));
    setCompare(canCompare && sp.get("compare") === "1");
    setAmountB(numFromSearch(sp, "amountB", defaultAmount(id) * 0.85));
    setRateB(numFromSearch(sp, "rateB", defaultRate(id) - 0.5));
    setMonthsB(numFromSearch(sp, "monthsB", id === "leasing" ? 48 : id === "savings" ? 84 : 360));
    setTaxB(numFromSearch(sp, "taxB", 12));
    setSocialB(numFromSearch(sp, "socialB", 13.71));
    setDownB(numFromSearch(sp, "downB", 40000));
    setResidualB(numFromSearch(sp, "residualB", 70000));
    setGoalB(numFromSearch(sp, "goalB", 120000));
    setCurrentB(numFromSearch(sp, "currentB", 8000));
    setEmployerB(numFromSearch(sp, "employerB", 22));
    if (id === "leasing" && !sp.has("price")) setPrice(120000);
    if (id === "employer" && !sp.has("rate")) setRate(20.48);
    hydrated.current = true;
  }, [id, canCompare]);

  useEffect(() => {
    if (id !== "currency") return;
    let live = true;
    fetch("https://api.frankfurter.app/latest?from=USD")
      .then((r) => r.json())
      .then((j) => {
        if (!live || !j?.rates) return;
        setFxRates({ USD: 1, ...(j.rates as Record<string, number>) });
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [id]);

  useEffect(() => {
    if (!hydrated.current) return;
    writeSearch({
      amount,
      rate,
      months,
      vat: vatRate,
      mode,
      part,
      whole,
      fromN: from,
      toN: to,
      years,
      freq,
      people,
      tax,
      social,
      hours,
      weeks,
      gain,
      cost,
      kg,
      cm,
      age,
      sex,
      act,
      km,
      l100,
      price,
      born,
      kind,
      uFrom,
      uTo,
      fxFrom,
      fxTo,
      cur,
      down,
      residual,
      goal,
      current,
      fixed,
      unitPrice,
      variable,
      compare: compare || undefined,
      amountB: compare ? amountB : undefined,
      rateB: compare ? rateB : undefined,
      monthsB: compare ? monthsB : undefined,
      taxB: compare ? taxB : undefined,
      socialB: compare ? socialB : undefined,
      downB: compare ? downB : undefined,
      residualB: compare ? residualB : undefined,
      goalB: compare ? goalB : undefined,
      currentB: compare ? currentB : undefined,
      employerB: compare ? employerB : undefined,
    });
  }, [
    id,
    amount,
    rate,
    months,
    vatRate,
    mode,
    part,
    whole,
    from,
    to,
    years,
    freq,
    people,
    tax,
    social,
    hours,
    weeks,
    gain,
    cost,
    kg,
    cm,
    age,
    sex,
    act,
    km,
    l100,
    price,
    born,
    kind,
    uFrom,
    uTo,
    fxFrom,
    fxTo,
    cur,
    down,
    residual,
    goal,
    current,
    fixed,
    unitPrice,
    variable,
    compare,
    amountB,
    rateB,
    monthsB,
    taxB,
    socialB,
    downB,
    residualB,
    goalB,
    currentB,
    employerB,
  ]);

  function compute(opts: {
    amount: number;
    rate: number;
    months: number;
    tax: number;
    social: number;
    down: number;
    residual: number;
    goal: number;
    current: number;
    price: number;
  }): Result {
    switch (id) {
      case "loan": {
        const s = loanSchedule(opts.amount, opts.rate, opts.months);
        return {
          lines: [
            [L.payment, money(s.payment, cur)],
            [L.totalPaid, money(s.totalPaid, cur)],
            [L.totalInterest, money(s.totalInterest, cur)],
          ],
          extra: s.rows,
          copy: `${L.payment}: ${money(s.payment, cur)}`,
          primary: s.payment,
        };
      }
      case "leasing": {
        const s = leasePayment(opts.price, opts.down, opts.residual, opts.rate, opts.months);
        return {
          lines: [
            [L.payment, money(s.payment, cur)],
            [L.financed, money(s.financed, cur)],
            [L.totalPaid, money(s.total, cur)],
            [L.totalInterest, money(s.interest, cur)],
          ],
          copy: `${L.payment}: ${money(s.payment, cur)}`,
          primary: s.payment,
        };
      }
      case "vat": {
        const v = mode === "net" ? vatFromNet(opts.amount, vatRate) : vatFromGross(opts.amount, vatRate);
        return {
          lines: [
            [L.net, money(v.net, cur)],
            [L.vat, money(v.vat, cur)],
            [L.gross, money(v.gross, cur)],
          ],
          copy: `${L.gross}: ${money(v.gross, cur)}`,
          primary: v.gross,
        };
      }
      case "percent":
        return {
          lines: [
            [L.percentOf, `${round(percentOf(part, whole), 2)}%`],
            [L.change, `${round(changePct(from, to), 2)}%`],
          ],
          copy: `${round(percentOf(part, whole), 2)}%`,
          primary: percentOf(part, whole),
        };
      case "compound": {
        const c = compound(opts.amount, opts.rate, years, freq);
        return {
          lines: [
            [L.future, money(c.fv, cur)],
            [L.interest, money(c.interest, cur)],
          ],
          copy: money(c.fv, cur),
          primary: c.fv,
        };
      }
      case "savings": {
        const s = savingsMonthly(opts.goal, opts.current, opts.months, opts.rate);
        return {
          lines: [
            [L.monthlySave, money(s.monthly, cur)],
            [L.total, money(s.total, cur)],
            [L.future, money(opts.goal, cur)],
          ],
          copy: money(s.monthly, cur),
          primary: s.monthly,
        };
      }
      case "discount": {
        const d = discountPrice(opts.amount, opts.rate);
        return {
          lines: [
            [L.save, money(d.save, cur)],
            [L.final, money(d.final, cur)],
          ],
          copy: money(d.final, cur),
          primary: d.final,
        };
      }
      case "tip": {
        const t = tipSplit(opts.amount, opts.rate, people);
        return {
          lines: [
            [L.tip, money(t.tip, cur)],
            [L.total, money(t.total, cur)],
            [L.each, money(t.perPerson, cur)],
          ],
          copy: money(t.perPerson, cur),
          primary: t.perPerson,
        };
      }
      case "salary": {
        const s = netFromGross(opts.amount, opts.tax, opts.social);
        return {
          lines: [
            [L.net, money(s.net, cur)],
            [L.tax, money(s.tax, cur)],
            [L.social, money(s.social, cur)],
            [L.effective, `${round(s.effective, 1)}%`],
          ],
          note: labels.estimateNote,
          copy: money(s.net, cur),
          primary: s.net,
        };
      }
      case "employer": {
        const e = employerCost(opts.amount, opts.rate);
        return {
          lines: [
            [L.employerCost, money(e.total, cur)],
            [L.social, money(e.contrib, cur)],
            [L.annual, money(e.annual, cur)],
          ],
          note: labels.estimateNote,
          copy: money(e.total, cur),
          primary: e.total,
        };
      }
      case "hourly": {
        const h = hourlyFromSalary(opts.amount, hours, weeks);
        return {
          lines: [
            [L.hourly, money(h.hourly, cur)],
            [L.hours, String(round(h.hours, 0))],
          ],
          copy: money(h.hourly, cur),
          primary: h.hourly,
        };
      }
      case "roi": {
        const r = roi(gain, cost);
        return {
          lines: [
            [L.profit, money(r.profit, cur)],
            [L.roi, `${round(r.pct, 2)}%`],
          ],
          copy: `${round(r.pct, 2)}%`,
          primary: r.pct,
        };
      }
      case "breakeven": {
        const b = breakEven(fixed, unitPrice, variable);
        return {
          lines: [
            [L.units, round(b.units, 2).toLocaleString()],
            [L.revenue, money(b.revenue, cur)],
            [L.margin, money(b.margin, cur)],
          ],
          copy: `${round(b.units, 2)} units`,
          primary: b.units,
        };
      }
      case "bmi": {
        const b = bmi(kg, cm);
        return {
          lines: [
            [L.value, String(round(b.value, 1))],
            [L.category, labels.bmiCat[b.cat]],
          ],
          copy: `${round(b.value, 1)} (${labels.bmiCat[b.cat]})`,
          primary: b.value,
        };
      }
      case "calories": {
        const t = tdee(kg, cm, age, sex, act);
        return {
          lines: [
            [L.bmr, `${round(t.bmr, 0)} kcal`],
            [L.tdee, `${round(t.tdee, 0)} kcal`],
          ],
          copy: `${round(t.tdee, 0)} kcal`,
          primary: t.tdee,
        };
      }
      case "fuel": {
        const f = fuelCost(km, l100, price);
        return {
          lines: [
            [L.liters, `${round(f.liters, 2)} L`],
            [L.cost, money(f.cost, cur)],
          ],
          copy: money(f.cost, cur),
          primary: f.cost,
        };
      }
      case "age": {
        const a = ageFrom(born);
        return {
          lines: [
            [L.years, String(a.years)],
            [L.months, String(a.months)],
            [L.days, String(a.days)],
          ],
          copy: `${a.years}y ${a.months}m ${a.days}d`,
          primary: a.years,
        };
      }
      case "split": {
        const t = tipSplit(opts.amount, opts.rate, people);
        return {
          lines: [
            [L.each, money(t.perPerson, cur)],
            [L.tip, money(t.tip, cur)],
            [L.total, money(t.total, cur)],
          ],
          copy: money(t.perPerson, cur),
          primary: t.perPerson,
        };
      }
      case "unit": {
        const v = convertUnit(kind, opts.amount, uFrom, uTo);
        return { lines: [[`${uFrom} → ${uTo}`, String(round(v, 4))]], copy: String(round(v, 4)), primary: v };
      }
      case "currency": {
        const v = fxConvert(opts.amount, fxFrom, fxTo, fxRates);
        return { lines: [[`${fxFrom} → ${fxTo}`, money(v, fxTo)]], copy: money(v, fxTo), primary: v };
      }
    }
  }

  const resultA = useMemo(
    () =>
      compute({
        amount,
        rate,
        months,
        tax,
        social,
        down,
        residual,
        goal,
        current,
        price: id === "leasing" ? price : amount,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [id, amount, rate, months, vatRate, mode, part, whole, from, to, years, freq, people, tax, social, hours, weeks, gain, cost, kg, cm, age, sex, act, km, l100, price, born, kind, uFrom, uTo, fxFrom, fxTo, fxRates, cur, down, residual, goal, current, fixed, unitPrice, variable, L, labels],
  );

  const resultB = useMemo(() => {
    if (!compare || !canCompare) return null;
    return compute({
      amount: amountB,
      rate: id === "employer" ? employerB : rateB,
      months: monthsB,
      tax: taxB,
      social: socialB,
      down: downB,
      residual: residualB,
      goal: goalB,
      current: currentB,
      price: id === "leasing" ? amountB : amountB,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [compare, canCompare, amountB, rateB, monthsB, taxB, socialB, downB, residualB, goalB, currentB, employerB, id, cur, L, labels, vatRate, mode]);

  function ResultCard({ title, result }: { title?: string; result: Result }) {
    return (
      <div className="card rounded-3xl p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold tracking-widest uppercase muted">{title || labels.result}</h3>
          <div className="flex flex-wrap gap-1">
            <button
              type="button"
              className="btn-ghost h-9 px-3 text-xs"
              onClick={() => {
                copyText(result.copy);
                setCopied(true);
                setRecent((h) => [result.copy, ...h.filter((x) => x !== result.copy)].slice(0, 6));
                setTimeout(() => setCopied(false), 1500);
              }}
            >
              <Copy className="size-3.5" />
              {copied ? labels.copied : labels.copy}
            </button>
            <button
              type="button"
              className="btn-ghost h-9 px-3 text-xs"
              onClick={() => {
                copyText(shareUrlNow());
                setShared(true);
                setTimeout(() => setShared(false), 1500);
              }}
            >
              <Link2 className="size-3.5" />
              {shared ? labels.shared : labels.share}
            </button>
          </div>
        </div>
        <div className="grid gap-3">
          {result.lines.map(([k, v]) => (
            <div key={`${title}-${k}`} className="flex items-end justify-between gap-3 border-b border-soft pb-3 last:border-0">
              <span className="text-sm muted">{k}</span>
              <span className="text-xl font-black tracking-tight">{v}</span>
            </div>
          ))}
        </div>
        {result.note ? <p className="mt-4 text-xs muted">{result.note}</p> : null}
        {id === "loan" && result.extra ? (
          <div className="mt-5 overflow-auto">
            <table className="w-full text-left text-xs">
              <thead className="muted">
                <tr>
                  <th className="py-1">#</th>
                  <th>{L.interest}</th>
                  <th>{L.principal}</th>
                  <th>{L.balance}</th>
                </tr>
              </thead>
              <tbody>
                {result.extra.map((row) => (
                  <tr key={row.n} className="border-t border-soft">
                    <td className="py-1">{row.n}</td>
                    <td>{money(row.interest)}</td>
                    <td>{money(row.principal)}</td>
                    <td>{money(row.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-[11px] muted">{L.firstMonths}</p>
          </div>
        ) : null}
      </div>
    );
  }

  function ScenarioFields({ side }: { side: "a" | "b" }) {
    const isB = side === "b";
    const a = isB ? amountB : amount;
    const setA = isB ? setAmountB : setAmount;
    const r = isB ? rateB : rate;
    const setR = isB ? setRateB : setRate;
    const m = isB ? monthsB : months;
    const setMonthsSide = isB ? setMonthsB : setMonths;
    const t = isB ? taxB : tax;
    const setT = isB ? setTaxB : setTax;
    const s = isB ? socialB : social;
    const setS = isB ? setSocialB : setSocial;
    const d = isB ? downB : down;
    const setD = isB ? setDownB : setDown;
    const res = isB ? residualB : residual;
    const setRes = isB ? setResidualB : setResidual;
    const g = isB ? goalB : goal;
    const setG = isB ? setGoalB : setGoal;
    const curSav = isB ? currentB : current;
    const setCurSav = isB ? setCurrentB : setCurrent;
    const emp = isB ? employerB : rate;
    const setEmp = isB ? setEmployerB : setRate;

    if (id === "loan") {
      return (
        <>
          <Field label={L.principal}>
            <Num value={a} onChange={setA} min={0} />
          </Field>
          <Field label={L.rate}>
            <Num value={r} onChange={setR} min={0} />
          </Field>
          <Field label={L.months}>
            <Num value={m} onChange={setMonthsSide} step="1" min={1} />
          </Field>
        </>
      );
    }
    if (id === "leasing") {
      return (
        <>
          <Field label={L.price}>
            <Num value={isB ? amountB : price} onChange={isB ? setAmountB : setPrice} min={0} />
          </Field>
          <Field label={L.down}>
            <Num value={d} onChange={setD} min={0} />
          </Field>
          <Field label={L.residual}>
            <Num value={res} onChange={setRes} min={0} />
          </Field>
          <Field label={L.rate}>
            <Num value={r} onChange={setR} min={0} />
          </Field>
          <Field label={L.months}>
            <Num value={m} onChange={setMonthsSide} step="1" min={1} />
          </Field>
        </>
      );
    }
    if (id === "salary") {
      return (
        <>
          <Field label={L.gross}>
            <Num value={a} onChange={setA} min={0} />
          </Field>
          <Field label={L.taxRate}>
            <Num value={t} onChange={setT} min={0} />
          </Field>
          <Field label={L.socialRate}>
            <Num value={s} onChange={setS} min={0} />
          </Field>
        </>
      );
    }
    if (id === "employer") {
      return (
        <>
          <Field label={L.gross}>
            <Num value={a} onChange={setA} min={0} />
          </Field>
          <Field label={L.employerRate}>
            <Num value={emp} onChange={setEmp} min={0} />
          </Field>
        </>
      );
    }
    if (id === "savings") {
      return (
        <>
          <Field label={L.goal}>
            <Num value={g} onChange={setG} min={0} />
          </Field>
          <Field label={L.current}>
            <Num value={curSav} onChange={setCurSav} min={0} />
          </Field>
          <Field label={L.months}>
            <Num value={m} onChange={setMonthsSide} step="1" min={1} />
          </Field>
          <Field label={L.rate}>
            <Num value={r} onChange={setR} min={0} />
          </Field>
        </>
      );
    }
    return null;
  }

  const diffLine =
    compare && resultB && resultA.primary != null && resultB.primary != null
      ? money(resultB.primary - resultA.primary, ["loan", "leasing", "salary", "employer", "savings"].includes(id) ? cur : "")
      : null;

  return (
    <div className="grid gap-6">
      {canCompare ? (
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold ${compare ? "border-brand-500 bg-brand-500/10" : "border-soft"}`}
            onClick={() => setCompare((v) => !v)}
          >
            <GitCompareArrows className="size-4" />
            {labels.compare}
          </button>
        </div>
      ) : null}

      <div className={`grid gap-6 ${compare ? "lg:grid-cols-2" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]"}`}>
        {!compare ? (
          <>
            <div className="card rounded-3xl p-4 sm:p-6">
              <div className="mb-5">
                <h2 className="text-xl font-black tracking-tight">{L.title}</h2>
                <p className="mt-1 text-sm muted">{L.blurb}</p>
              </div>
              <div className="grid gap-4">
                {id === "loan" && (
                  <>
                    <Field label={L.principal}>
                      <Num value={amount} onChange={setAmount} min={0} />
                    </Field>
                    <Field label={L.rate}>
                      <Num value={rate} onChange={setRate} min={0} />
                    </Field>
                    <Field label={L.months}>
                      <Num value={months} onChange={setMonths} step="1" min={1} />
                    </Field>
                    <Currency value={cur} onChange={setCur} label={labels.currency} />
                  </>
                )}
                {id === "leasing" && (
                  <>
                    <Field label={L.price}>
                      <Num value={price} onChange={setPrice} min={0} />
                    </Field>
                    <Field label={L.down}>
                      <Num value={down} onChange={setDown} min={0} />
                    </Field>
                    <Field label={L.residual}>
                      <Num value={residual} onChange={setResidual} min={0} />
                    </Field>
                    <Field label={L.rate}>
                      <Num value={rate} onChange={setRate} min={0} />
                    </Field>
                    <Field label={L.months}>
                      <Num value={months} onChange={setMonths} step="1" min={1} />
                    </Field>
                    <Currency value={cur} onChange={setCur} label={labels.currency} />
                  </>
                )}
                {id === "vat" && (
                  <>
                    <div className="flex gap-2">
                      {(["net", "gross"] as const).map((m) => (
                        <button
                          key={m}
                          type="button"
                          className={`flex-1 rounded-xl border px-3 py-2 text-sm font-semibold ${mode === m ? "border-brand-500 bg-brand-500/10" : "border-soft"}`}
                          onClick={() => setMode(m)}
                        >
                          {m === "net" ? L.fromNet : L.fromGross}
                        </button>
                      ))}
                    </div>
                    <Field label={mode === "net" ? L.net : L.gross}>
                      <Num value={amount} onChange={setAmount} min={0} />
                    </Field>
                    <Field label={L.vatRate}>
                      <Num value={vatRate} onChange={setVatRate} min={0} />
                    </Field>
                    <Currency value={cur} onChange={setCur} label={labels.currency} />
                  </>
                )}
                {id === "percent" && (
                  <>
                    <Field label={L.part}>
                      <Num value={part} onChange={setPart} />
                    </Field>
                    <Field label={L.whole}>
                      <Num value={whole} onChange={setWhole} />
                    </Field>
                    <Field label={L.from}>
                      <Num value={from} onChange={setFrom} />
                    </Field>
                    <Field label={L.to}>
                      <Num value={to} onChange={setTo} />
                    </Field>
                  </>
                )}
                {(id === "compound" || id === "discount" || id === "tip" || id === "split") && (
                  <>
                    <Field label={id === "discount" ? L.price : id === "compound" ? L.principal : L.bill}>
                      <Num value={amount} onChange={setAmount} min={0} />
                    </Field>
                    <Field label={id === "discount" ? L.off : L.rate}>
                      <Num value={rate} onChange={setRate} min={0} />
                    </Field>
                    {id === "compound" && (
                      <>
                        <Field label={L.years}>
                          <Num value={years} onChange={setYears} step="1" min={1} />
                        </Field>
                        <Field label={L.freq}>
                          <Num value={freq} onChange={setFreq} step="1" min={1} />
                        </Field>
                      </>
                    )}
                    {(id === "tip" || id === "split") && (
                      <Field label={L.people}>
                        <Num value={people} onChange={setPeople} step="1" min={1} />
                      </Field>
                    )}
                    <Currency value={cur} onChange={setCur} label={labels.currency} />
                  </>
                )}
                {id === "savings" && (
                  <>
                    <Field label={L.goal}>
                      <Num value={goal} onChange={setGoal} min={0} />
                    </Field>
                    <Field label={L.current}>
                      <Num value={current} onChange={setCurrent} min={0} />
                    </Field>
                    <Field label={L.months}>
                      <Num value={months} onChange={setMonths} step="1" min={1} />
                    </Field>
                    <Field label={L.rate}>
                      <Num value={rate} onChange={setRate} min={0} />
                    </Field>
                    <Currency value={cur} onChange={setCur} label={labels.currency} />
                  </>
                )}
                {id === "salary" && (
                  <>
                    <Field label={L.gross}>
                      <Num value={amount} onChange={setAmount} min={0} />
                    </Field>
                    <Field label={L.taxRate}>
                      <Num value={tax} onChange={setTax} min={0} />
                    </Field>
                    <Field label={L.socialRate}>
                      <Num value={social} onChange={setSocial} min={0} />
                    </Field>
                    <Currency value={cur} onChange={setCur} label={labels.currency} />
                  </>
                )}
                {id === "employer" && (
                  <>
                    <Field label={L.gross}>
                      <Num value={amount} onChange={setAmount} min={0} />
                    </Field>
                    <Field label={L.employerRate}>
                      <Num value={rate} onChange={setRate} min={0} />
                    </Field>
                    <Currency value={cur} onChange={setCur} label={labels.currency} />
                  </>
                )}
                {id === "hourly" && (
                  <>
                    <Field label={L.annual}>
                      <Num value={amount} onChange={setAmount} min={0} />
                    </Field>
                    <Field label={L.hoursWeek}>
                      <Num value={hours} onChange={setHours} min={1} />
                    </Field>
                    <Field label={L.weeks}>
                      <Num value={weeks} onChange={setWeeks} min={1} />
                    </Field>
                    <Currency value={cur} onChange={setCur} label={labels.currency} />
                  </>
                )}
                {id === "roi" && (
                  <>
                    <Field label={L.gain}>
                      <Num value={gain} onChange={setGain} />
                    </Field>
                    <Field label={L.cost}>
                      <Num value={cost} onChange={setCost} />
                    </Field>
                    <Currency value={cur} onChange={setCur} label={labels.currency} />
                  </>
                )}
                {id === "breakeven" && (
                  <>
                    <Field label={L.fixed}>
                      <Num value={fixed} onChange={setFixed} min={0} />
                    </Field>
                    <Field label={L.unitPrice}>
                      <Num value={unitPrice} onChange={setUnitPrice} min={0} />
                    </Field>
                    <Field label={L.variable}>
                      <Num value={variable} onChange={setVariable} min={0} />
                    </Field>
                    <Currency value={cur} onChange={setCur} label={labels.currency} />
                  </>
                )}
                {(id === "bmi" || id === "calories") && (
                  <>
                    <Field label={L.weight}>
                      <Num value={kg} onChange={setKg} min={1} />
                    </Field>
                    <Field label={L.height}>
                      <Num value={cm} onChange={setCm} min={1} />
                    </Field>
                    {id === "calories" && (
                      <>
                        <Field label={L.age}>
                          <Num value={age} onChange={setAge} step="1" min={1} />
                        </Field>
                        <Field label={L.sex}>
                          <select className={inputClass} value={sex} onChange={(e) => setSex(e.target.value as "m" | "f")}>
                            <option value="m">{L.male}</option>
                            <option value="f">{L.female}</option>
                          </select>
                        </Field>
                        <Field label={L.activity}>
                          <select className={inputClass} value={act} onChange={(e) => setAct(Number(e.target.value))}>
                            <option value={1.2}>{L.act1}</option>
                            <option value={1.375}>{L.act2}</option>
                            <option value={1.55}>{L.act3}</option>
                            <option value={1.725}>{L.act4}</option>
                          </select>
                        </Field>
                      </>
                    )}
                  </>
                )}
                {id === "fuel" && (
                  <>
                    <Field label={L.distance}>
                      <Num value={km} onChange={setKm} min={0} />
                    </Field>
                    <Field label={L.consumption}>
                      <Num value={l100} onChange={setL100} min={0} />
                    </Field>
                    <Field label={L.fuelPrice}>
                      <Num value={price} onChange={setPrice} min={0} />
                    </Field>
                    <Currency value={cur} onChange={setCur} label={labels.currency} />
                  </>
                )}
                {id === "age" && (
                  <Field label={L.birth}>
                    <input className={inputClass} type="date" value={born} onChange={(e) => setBorn(e.target.value)} />
                  </Field>
                )}
                {id === "unit" && (
                  <>
                    <Field label={L.kind}>
                      <select
                        className={inputClass}
                        value={kind}
                        onChange={(e) => {
                          const k = e.target.value as typeof kind;
                          setKind(k);
                          if (k === "length") {
                            setUFrom("km");
                            setUTo("mi");
                          } else if (k === "weight") {
                            setUFrom("kg");
                            setUTo("lb");
                          } else {
                            setUFrom("c");
                            setUTo("f");
                          }
                        }}
                      >
                        <option value="length">{L.length}</option>
                        <option value="weight">{L.weightKind}</option>
                        <option value="temp">{L.temp}</option>
                      </select>
                    </Field>
                    <Field label={L.input}>
                      <Num value={amount} onChange={setAmount} />
                    </Field>
                    <div className="grid grid-cols-2 gap-3">
                      <Field label={L.from}>
                        <input className={inputClass} value={uFrom} onChange={(e) => setUFrom(e.target.value)} />
                      </Field>
                      <Field label={L.to}>
                        <input className={inputClass} value={uTo} onChange={(e) => setUTo(e.target.value)} />
                      </Field>
                    </div>
                  </>
                )}
                {id === "currency" && (
                  <>
                    <Field label={L.amount}>
                      <Num value={amount} onChange={setAmount} min={0} />
                    </Field>
                    <div className="grid grid-cols-2 gap-3">
                      <Field label={L.from}>
                        <input className={inputClass} value={fxFrom} onChange={(e) => setFxFrom(e.target.value.toUpperCase())} />
                      </Field>
                      <Field label={L.to}>
                        <input className={inputClass} value={fxTo} onChange={(e) => setFxTo(e.target.value.toUpperCase())} />
                      </Field>
                    </div>
                    <p className="text-xs muted">{L.fxNote}</p>
                  </>
                )}
              </div>
            </div>
            <div className="lg:sticky lg:top-20 lg:self-start">
              <ResultCard result={resultA} />
              {recent.length > 0 ? (
                <div className="card mt-4 rounded-3xl p-4">
                  <p className="mb-2 text-[11px] font-bold tracking-widest uppercase muted">{labels.recent}</p>
                  <ul className="grid gap-1">
                    {recent.map((item) => (
                      <li key={item} className="truncate text-xs muted">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </>
        ) : (
          <>
            <div className="card rounded-3xl p-4 sm:p-6">
              <h2 className="mb-4 text-lg font-black tracking-tight">{labels.scenarioA}</h2>
              <div className="grid gap-4">
                <ScenarioFields side="a" />
                <Currency value={cur} onChange={setCur} label={labels.currency} />
              </div>
              <div className="mt-6">
                <ResultCard title={labels.scenarioA} result={resultA} />
              </div>
            </div>
            <div className="card rounded-3xl p-4 sm:p-6">
              <h2 className="mb-4 text-lg font-black tracking-tight">{labels.scenarioB}</h2>
              <div className="grid gap-4">
                <ScenarioFields side="b" />
              </div>
              <div className="mt-6">
                {resultB ? <ResultCard title={labels.scenarioB} result={resultB} /> : null}
              </div>
              {diffLine ? (
                <p className="mt-4 text-sm">
                  <span className="muted">{labels.diff}: </span>
                  <span className="font-black">{diffLine}</span>
                </p>
              ) : null}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
