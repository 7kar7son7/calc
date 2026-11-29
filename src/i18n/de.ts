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
    badge: "16 kostenlose Rechner · Sofort · Privat",
    titleA: "Kostenlose Rechner.",
    titleB: "Schnell und klar.",
    catsTitle: "Rechner wahlen",
    cats: { money: "Geld", work: "Arbeit & Business", health: "Gesundheit", everyday: "Alltag" },
  },
  builder: {
    result: "Ergebnis",
    copy: "Kopieren",
    copied: "Kopiert",
    calcs: {
      loan: { title: "Kredit- / Hypothekenrechner" },
      vat: { title: "MwSt-Rechner" },
      percent: { title: "Prozentrechner" },
      compound: { title: "Zinseszins" },
      discount: { title: "Rabattrechner" },
      tip: { title: "Trinkgeldrechner" },
      salary: { title: "Gehaltsrechner (Schatzung)" },
      hourly: { title: "Stundenlohnrechner" },
      roi: { title: "ROI-Rechner" },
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
