import type { Dict } from "./en";
import { overlay } from "./overlay";

export const tr: Dict = overlay({
  nav: { builder: "Hesap makineleri" },
  home: { cats: { money: "Para", work: "Is", health: "Saglik", everyday: "Gunluk" } },
  builder: {
    result: "Sonuc",
    calcs: {
      loan: { title: "Kredi / mortgage hesaplayici" },
      vat: { title: "KDV hesaplayici" },
      percent: { title: "Yuzde hesaplayici" },
      compound: { title: "Bilesik faiz" },
      discount: { title: "Indirim hesaplayici" },
      tip: { title: "Bahsis hesaplayici" },
      salary: { title: "Maas hesaplayici (tahmini)" },
      hourly: { title: "Saatlik ucret" },
      roi: { title: "ROI hesaplayici" },
      bmi: { title: "BMI hesaplayici" },
      calories: { title: "Kalori hesaplayici" },
      fuel: { title: "Yakit maliyeti" },
      age: { title: "Yas hesaplayici" },
      split: { title: "Hesap bolme" },
      unit: { title: "Birim cevirici" },
      currency: { title: "Doviz cevirici" },
    },
  },
  ads: { label: "Reklam" },
});
