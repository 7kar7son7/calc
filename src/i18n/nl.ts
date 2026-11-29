import type { Dict } from "./en";
import { overlay } from "./overlay";

export const nl: Dict = overlay({
  nav: { builder: "Rekenmachines" },
  home: { cats: { money: "Geld", work: "Werk", health: "Gezondheid", everyday: "Dagelijks" } },
  builder: {
    result: "Resultaat",
    calcs: {
      loan: { title: "Lening- / hypotheekcalculator" },
      leasing: { title: "Leasing- / autocacalculator" },
      vat: { title: "Btw-calculator" },
      percent: { title: "Procentcalculator" },
      compound: { title: "Samengestelde rente" },
      savings: { title: "Spaardoel-calculator" },
      discount: { title: "Kortingscalculator" },
      tip: { title: "Fooicalculator" },
      salary: { title: "Salariscalculator (schatting)" },
      employer: { title: "Werkgeverskosten" },
      hourly: { title: "Uurtarief" },
      roi: { title: "ROI-calculator" },
      breakeven: { title: "Break-even-calculator" },
      bmi: { title: "BMI-calculator" },
      calories: { title: "Caloriecalculator" },
      fuel: { title: "Brandstofkosten" },
      age: { title: "Leeftijdcalculator" },
      split: { title: "Rekening splitsen" },
      unit: { title: "Eenhedenconverter" },
      currency: { title: "Valutacalculator" },
    },
  },
  ads: { label: "Advertentie" },
});
