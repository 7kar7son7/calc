import type { Dict } from "./en";
import { overlay } from "./overlay";

export const hi: Dict = overlay({
  nav: { builder: "कैलकुलेटर" },
  home: { cats: { money: "पैसा", work: "काम", health: "स्वास्थ्य", everyday: "रोजमर्रा" } },
  builder: {
    result: "परिणाम",
    calcs: {
      loan: { title: "लोन / मॉर्गेज कैलकुलेटर" },
      vat: { title: "VAT कैलकुलेटर" },
      percent: { title: "प्रतिशत कैलकुलेटर" },
      compound: { title: "चक्रवृद्धि ब्याज" },
      discount: { title: "छूट कैलकुलेटर" },
      tip: { title: "टिप कैलकुलेटर" },
      salary: { title: "सैलरी कैलकुलेटर (अनुमान)" },
      hourly: { title: "प्रति घंटा दर" },
      roi: { title: "ROI कैलकुलेटर" },
      bmi: { title: "BMI कैलकुलेटर" },
      calories: { title: "कैलोरी कैलकुलेटर" },
      fuel: { title: "ईंधन लागत" },
      age: { title: "आयु कैलकुलेटर" },
      split: { title: "बिल बाँटना" },
      unit: { title: "इकाई कनवर्टर" },
      currency: { title: "मुद्रा कनवर्टर" },
    },
  },
  ads: { label: "विज्ञापन" },
});
