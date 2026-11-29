import type { Dict } from "./en";
import { overlay } from "./overlay";

export const ko: Dict = overlay({
  nav: { builder: "계산기" },
  home: { cats: { money: "돈", work: "업무", health: "건강", everyday: "일상" } },
  builder: {
    result: "결과",
    copy: "복사",
    calcs: {
      loan: { title: "대출 / 주택담보 계산기" },
      vat: { title: "부가세 계산기" },
      percent: { title: "퍼센트 계산기" },
      compound: { title: "복리 계산기" },
      discount: { title: "할인 계산기" },
      tip: { title: "팁 계산기" },
      salary: { title: "급여 계산기 (추정)" },
      hourly: { title: "시급 계산기" },
      roi: { title: "ROI 계산기" },
      bmi: { title: "BMI 계산기" },
      calories: { title: "칼로리 계산기" },
      fuel: { title: "연료비 계산기" },
      age: { title: "나이 계산기" },
      split: { title: "더치페이 계산기" },
      unit: { title: "단위 변환" },
      currency: { title: "환율 계산기" },
    },
  },
  ads: { label: "광고" },
});
