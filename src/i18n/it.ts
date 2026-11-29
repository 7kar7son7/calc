import type { Dict } from "./en";
import { overlay } from "./overlay";

export const it: Dict = overlay({
  meta: {
    homeTitle: "Calcolatori online gratis: prestito, IVA, stipendio, BMI, carburante",
    homeDescription:
      "Calcolatori gratis per rata, IVA, stipendio netto, percentuali, interesse composto, BMI, calorie, carburante e valute. Istantaneo nel browser. Senza account.",
  },
  nav: { builder: "Calcolatori" },
  home: {
    cats: { money: "Soldi", work: "Lavoro", health: "Salute", everyday: "Quotidiano" },
  },
  builder: {
    result: "Risultato",
    copy: "Copia",
    calcs: {
      loan: { title: "Calcolatore prestito / mutuo" },
      leasing: { title: "Calcolatore leasing / auto" },
      vat: { title: "Calcolatore IVA" },
      percent: { title: "Calcolatore percentuali" },
      compound: { title: "Interesse composto" },
      savings: { title: "Obiettivo di risparmio" },
      discount: { title: "Calcolatore sconto" },
      tip: { title: "Calcolatore mancia" },
      salary: { title: "Calcolatore stipendio (stima)" },
      employer: { title: "Costo datore di lavoro" },
      hourly: { title: "Tariffa oraria" },
      roi: { title: "Calcolatore ROI" },
      breakeven: { title: "Punto di pareggio" },
      bmi: { title: "Calcolatore BMI" },
      calories: { title: "Calcolatore calorie" },
      fuel: { title: "Costo carburante" },
      age: { title: "Calcolatore eta" },
      split: { title: "Dividi conto" },
      unit: { title: "Convertitore unita" },
      currency: { title: "Convertitore valute" },
    },
  },
  ads: { label: "Annuncio" },
});
