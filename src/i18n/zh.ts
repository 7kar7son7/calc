import type { Dict } from "./en";
import { overlay } from "./overlay";

export const zh: Dict = overlay({
  nav: { builder: "计算器" },
  home: { cats: { money: "金钱", work: "工作", health: "健康", everyday: "日常" } },
  builder: {
    result: "结果",
    copy: "复制",
    calcs: {
      loan: { title: "贷款 / 房贷计算器" },
      vat: { title: "增值税计算器" },
      percent: { title: "百分比计算器" },
      compound: { title: "复利计算器" },
      discount: { title: "折扣计算器" },
      tip: { title: "小费计算器" },
      salary: { title: "工资计算器（估算）" },
      hourly: { title: "时薪计算器" },
      roi: { title: "ROI 计算器" },
      bmi: { title: "BMI 计算器" },
      calories: { title: "卡路里计算器" },
      fuel: { title: "油费计算器" },
      age: { title: "年龄计算器" },
      split: { title: "分账计算器" },
      unit: { title: "单位换算" },
      currency: { title: "汇率换算" },
    },
  },
  ads: { label: "广告" },
});
