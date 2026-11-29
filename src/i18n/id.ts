import type { Dict } from "./en";
import { overlay } from "./overlay";

export const id: Dict = overlay({
  nav: { builder: "Kalkulator" },
  home: { cats: { money: "Uang", work: "Kerja", health: "Kesehatan", everyday: "Sehari-hari" } },
  builder: {
    result: "Hasil",
    calcs: {
      loan: { title: "Kalkulator pinjaman / KPR" },
      vat: { title: "Kalkulator PPN" },
      percent: { title: "Kalkulator persen" },
      compound: { title: "Bunga majemuk" },
      discount: { title: "Kalkulator diskon" },
      tip: { title: "Kalkulator tip" },
      salary: { title: "Kalkulator gaji (perkiraan)" },
      hourly: { title: "Tarif per jam" },
      roi: { title: "Kalkulator ROI" },
      bmi: { title: "Kalkulator BMI" },
      calories: { title: "Kalkulator kalori" },
      fuel: { title: "Biaya BBM" },
      age: { title: "Kalkulator usia" },
      split: { title: "Bagi tagihan" },
      unit: { title: "Konversi satuan" },
      currency: { title: "Konversi mata uang" },
    },
  },
  ads: { label: "Iklan" },
});
