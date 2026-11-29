import type { Dict } from "./en";
import { overlay } from "./overlay";

export const vi: Dict = overlay({
  nav: { builder: "May tinh" },
  home: { cats: { money: "Tien", work: "Cong viec", health: "Suc khoe", everyday: "Hang ngay" } },
  builder: {
    result: "Ket qua",
    calcs: {
      loan: { title: "May tinh khoan vay / the chap" },
      vat: { title: "May tinh VAT" },
      percent: { title: "May tinh phan tram" },
      compound: { title: "Lai kep" },
      discount: { title: "May tinh giam gia" },
      tip: { title: "May tinh tip" },
      salary: { title: "May tinh luong (uoc tinh)" },
      hourly: { title: "Muc luong gio" },
      roi: { title: "May tinh ROI" },
      bmi: { title: "May tinh BMI" },
      calories: { title: "May tinh calo" },
      fuel: { title: "Chi phi nhien lieu" },
      age: { title: "May tinh tuoi" },
      split: { title: "Chia hoa don" },
      unit: { title: "Doi don vi" },
      currency: { title: "Doi tien te" },
    },
  },
  ads: { label: "Quang cao" },
});
