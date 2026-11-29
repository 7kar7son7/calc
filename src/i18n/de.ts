import type { Dict } from "./en";
import { overlay } from "./overlay";

export const de: Dict = overlay({
  meta: {
    homeTitle: "Kostenlose Online-Rechner: Kredit, MwSt, Gehalt, BMI, Sprit",
    homeDescription:
      "Kostenlose Rechner fur Kreditrate, MwSt, Nettogehalt, Prozent, Zinseszins, BMI, Kalorien, Spritkosten und Wahrungen. Sofort im Browser. Ohne Konto.",
    keywords: "kreditrechner, hypothekenrechner, mwst rechner, gehaltsrechner netto, prozentrechner, bmi rechner, spritkosten",
  },
  nav: { builder: "Rechner" },
  home: {
    badge: "20 kostenlose Rechner · Vergleichen · Teilen",
    titleA: "Kostenlose Rechner.",
    titleB: "Schnell und klar.",
    catsTitle: "Rechner wahlen",
    cats: { money: "Geld", work: "Arbeit & Business", health: "Gesundheit", everyday: "Alltag" },
  },
  builder: {
    result: "Ergebnis",
    copy: "Kopieren",
    copied: "Kopiert",
    share: "Link teilen",
    shared: "Link kopiert",
    compare: "Szenarien vergleichen",
    scenarioA: "Szenario A",
    scenarioB: "Szenario B",
    diff: "Differenz",
    calcs: {
      loan: { title: "Kredit- / Hypothekenrechner" },
      leasing: { title: "Leasing- / Autokreditrechner" },
      vat: { title: "MwSt-Rechner" },
      percent: { title: "Prozentrechner" },
      compound: { title: "Zinseszins" },
      savings: { title: "Sparziel-Rechner" },
      discount: { title: "Rabattrechner" },
      tip: { title: "Trinkgeldrechner" },
      salary: { title: "Gehaltsrechner (Schatzung)" },
      employer: { title: "Arbeitgeberkosten-Rechner" },
      hourly: { title: "Stundenlohnrechner" },
      roi: { title: "ROI-Rechner" },
      breakeven: { title: "Break-even-Rechner" },
      bmi: { title: "BMI-Rechner" },
      calories: { title: "Kalorienrechner" },
      fuel: { title: "Spritkostenrechner" },
      age: { title: "Altersrechner" },
      split: { title: "Rechnung teilen" },
      unit: { title: "Einheitenumrechner" },
      currency: { title: "Wahrungsrechner" },
    },
  },
  ads: { label: "Anzeige" },
});
