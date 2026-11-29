import type { Dict } from "./en";
import { overlay } from "./overlay";

export const uk: Dict = overlay({
  nav: { builder: "Калькулятори" },
  home: { cats: { money: "Гроші", work: "Робота", health: "Здоров'я", everyday: "Щодня" } },
  builder: {
    result: "Результат",
    calcs: {
      loan: { title: "Калькулятор кредиту / іпотеки" },
      vat: { title: "Калькулятор ПДВ" },
      percent: { title: "Калькулятор відсотків" },
      compound: { title: "Складний відсоток" },
      discount: { title: "Калькулятор знижки" },
      tip: { title: "Калькулятор чайових" },
      salary: { title: "Калькулятор зарплати (оцінка)" },
      hourly: { title: "Погодинна ставка" },
      roi: { title: "Калькулятор ROI" },
      bmi: { title: "Калькулятор ІМТ" },
      calories: { title: "Калькулятор калорій" },
      fuel: { title: "Вартість пального" },
      age: { title: "Калькулятор віку" },
      split: { title: "Поділ рахунку" },
      unit: { title: "Конвертер одиниць" },
      currency: { title: "Конвертер валют" },
    },
  },
  ads: { label: "Реклама" },
});
