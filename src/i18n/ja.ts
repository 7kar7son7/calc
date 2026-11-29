import type { Dict } from "./en";
import { overlay } from "./overlay";

export const ja: Dict = overlay({
  nav: { builder: "電卓" },
  home: { cats: { money: "お金", work: "仕事", health: "健康", everyday: "日常" } },
  builder: {
    result: "結果",
    copy: "コピー",
    calcs: {
      loan: { title: "ローン / 住宅ローン計算機" },
      vat: { title: "消費税計算機" },
      percent: { title: "パーセント計算機" },
      compound: { title: "複利計算機" },
      discount: { title: "割引計算機" },
      tip: { title: "チップ計算機" },
      salary: { title: "給与計算機（概算）" },
      hourly: { title: "時給計算機" },
      roi: { title: "ROI計算機" },
      bmi: { title: "BMI計算機" },
      calories: { title: "カロリー計算機" },
      fuel: { title: "燃料費計算機" },
      age: { title: "年齢計算機" },
      split: { title: "割り勘計算機" },
      unit: { title: "単位変換" },
      currency: { title: "通貨換算" },
    },
  },
  ads: { label: "広告" },
});
