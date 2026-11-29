"use client";

import { Copy, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { CalcId } from "@/config/calcs";
import type { Dict } from "@/i18n";
import {
  ageFrom,
  bmi,
  changePct,
  compound,
  convertUnit,
  discountPrice,
  FX_FALLBACK,
  fuelCost,
  fxConvert,
  hourlyFromSalary,
  loanSchedule,
  netFromGross,
  percentOf,
  round,
  roi,
  tdee,
  tipSplit,
  vatFromGross,
  vatFromNet,
} from "@/lib/formulas";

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

export function CalcWorkspace({ id, labels }: { id: CalcId; labels: Dict["builder"] }) {
  const L = labels.calcs[id];
  const [copied, setCopied] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);

  const [amount, setAmount] = useState(() => {
    if (id === "loan") return 300000;
    if (id === "salary" || id === "hourly") return 12000;
    if (id === "tip" || id === "split") return 180;
    if (id === "discount") return 249;
    if (id === "compound") return 10000;
    if (id === "currency") return 100;
    if (id === "unit") return 10;
    if (id === "vat") return 1000;
    return 1000;
  });
  const [rate, setRate] = useState(() => {
    if (id === "tip" || id === "split") return 10;
    if (id === "discount") return 20;
    if (id === "compound") return 5;
    return 7.2;
  });
  const [months, setMonths] = useState(300);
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
  const [price, setPrice] = useState(6.2);
  const [born, setBorn] = useState("1994-05-12");
  const [kind, setKind] = useState<"length" | "weight" | "temp">("length");
  const [uFrom, setUFrom] = useState("km");
  const [uTo, setUTo] = useState("mi");
  const [fxFrom, setFxFrom] = useState("EUR");
  const [fxTo, setFxTo] = useState("PLN");
  const [fxRates, setFxRates] = useState(FX_FALLBACK);
  const [cur, setCur] = useState("PLN");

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

  const result = useMemo(() => {
    switch (id) {
      case "loan": {
        const s = loanSchedule(amount, rate, months);
        return {
          lines: [
            [L.payment, money(s.payment, cur)],
            [L.totalPaid, money(s.totalPaid, cur)],
            [L.totalInterest, money(s.totalInterest, cur)],
          ],
          extra: s.rows,
          copy: `${L.payment}: ${money(s.payment, cur)}`,
        };
      }
      case "vat": {
        const v = mode === "net" ? vatFromNet(amount, vatRate) : vatFromGross(amount, vatRate);
        return {
          lines: [
            [L.net, money(v.net, cur)],
            [L.vat, money(v.vat, cur)],
            [L.gross, money(v.gross, cur)],
          ],
          copy: `${L.gross}: ${money(v.gross, cur)}`,
        };
      }
      case "percent":
        return {
          lines: [
            [L.percentOf, `${round(percentOf(part, whole), 2)}%`],
            [L.change, `${round(changePct(from, to), 2)}%`],
          ],
          copy: `${round(percentOf(part, whole), 2)}%`,
        };
      case "compound": {
        const c = compound(amount, rate, years, freq);
        return {
          lines: [
            [L.future, money(c.fv, cur)],
            [L.interest, money(c.interest, cur)],
          ],
          copy: money(c.fv, cur),
        };
      }
      case "discount": {
        const d = discountPrice(amount, rate);
        return {
          lines: [
            [L.save, money(d.save, cur)],
            [L.final, money(d.final, cur)],
          ],
          copy: money(d.final, cur),
        };
      }
      case "tip": {
        const t = tipSplit(amount, rate, people);
        return {
          lines: [
            [L.tip, money(t.tip, cur)],
            [L.total, money(t.total, cur)],
            [L.each, money(t.perPerson, cur)],
          ],
          copy: money(t.perPerson, cur),
        };
      }
      case "salary": {
        const s = netFromGross(amount, tax, social);
        return {
          lines: [
            [L.net, money(s.net, cur)],
            [L.tax, money(s.tax, cur)],
            [L.social, money(s.social, cur)],
            [L.effective, `${round(s.effective, 1)}%`],
          ],
          note: labels.estimateNote,
          copy: money(s.net, cur),
        };
      }
      case "hourly": {
        const h = hourlyFromSalary(amount, hours, weeks);
        return {
          lines: [
            [L.hourly, money(h.hourly, cur)],
            [L.hours, String(round(h.hours, 0))],
          ],
          copy: money(h.hourly, cur),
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
        };
      }
      case "split": {
        const t = tipSplit(amount, rate, people);
        return {
          lines: [
            [L.each, money(t.perPerson, cur)],
            [L.tip, money(t.tip, cur)],
            [L.total, money(t.total, cur)],
          ],
          copy: money(t.perPerson, cur),
        };
      }
      case "unit": {
        const v = convertUnit(kind, amount, uFrom, uTo);
        return { lines: [[`${uFrom} → ${uTo}`, String(round(v, 4))]], copy: String(round(v, 4)) };
      }
      case "currency": {
        const v = fxConvert(amount, fxFrom, fxTo, fxRates);
        return { lines: [[`${fxFrom} → ${fxTo}`, money(v, fxTo)]], copy: money(v, fxTo) };
      }
    }
  }, [id, amount, rate, months, vatRate, mode, part, whole, from, to, years, freq, people, tax, social, hours, weeks, gain, cost, kg, cm, age, sex, act, km, l100, price, born, kind, uFrom, uTo, fxFrom, fxTo, fxRates, cur, L, labels]);

  function reset() {
    setCopied(false);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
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
        <div className="card rounded-3xl p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold tracking-widest uppercase muted">{labels.result}</h3>
            <div className="flex gap-1">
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
              <button type="button" className="btn-ghost h-9 px-3 text-xs" onClick={reset}>
                <RotateCcw className="size-3.5" />
              </button>
            </div>
          </div>
          <div className="grid gap-3">
            {result.lines.map(([k, v]) => (
              <div key={k} className="flex items-end justify-between gap-3 border-b border-soft pb-3 last:border-0">
                <span className="text-sm muted">{k}</span>
                <span className="text-xl font-black tracking-tight">{v}</span>
              </div>
            ))}
          </div>
          {"note" in result && result.note ? <p className="mt-4 text-xs muted">{result.note}</p> : null}
          {id === "loan" && "extra" in result && result.extra ? (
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
          {recent.length > 0 ? (
            <div className="mt-5 border-t border-soft pt-4">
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
      </div>
    </div>
  );
}
