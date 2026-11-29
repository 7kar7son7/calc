import type { Dict } from "./en";
import { overlay } from "./overlay";

export const ar: Dict = overlay({
  nav: { builder: "حاسبات" },
  home: { cats: { money: "مال", work: "عمل", health: "صحة", everyday: "يومي" } },
  builder: {
    result: "النتيجة",
    copy: "نسخ",
    calcs: {
      loan: { title: "حاسبة القرض / الرهن" },
      vat: { title: "حاسبة الضريبة" },
      percent: { title: "حاسبة النسبة" },
      compound: { title: "الفائدة المركبة" },
      discount: { title: "حاسبة الخصم" },
      tip: { title: "حاسبة الإكرامية" },
      salary: { title: "حاسبة الراتب (تقدير)" },
      hourly: { title: "الأجر بالساعة" },
      roi: { title: "حاسبة العائد" },
      bmi: { title: "حاسبة مؤشر كتلة الجسم" },
      calories: { title: "حاسبة السعرات" },
      fuel: { title: "تكلفة الوقود" },
      age: { title: "حاسبة العمر" },
      split: { title: "تقسيم الفاتورة" },
      unit: { title: "محول الوحدات" },
      currency: { title: "محول العملات" },
    },
  },
  ads: { label: "إعلان" },
});
