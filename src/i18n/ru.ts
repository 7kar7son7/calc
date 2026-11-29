import type { Dict } from "./en";
import { overlay } from "./overlay";

export const ru: Dict = overlay({
  nav: { builder: "Калькуляторы" },
  home: { cats: { money: "Деньги", work: "Работа", health: "Здоровье", everyday: "Каждый день" } },
  builder: {
    result: "Результат",
    copy: "Копировать",
    calcs: {
      loan: { title: "Калькулятор кредита / ипотеки" },
      vat: { title: "Калькулятор НДС" },
      percent: { title: "Калькулятор процентов" },
      compound: { title: "Сложный процент" },
      discount: { title: "Калькулятор скидки" },
      tip: { title: "Калькулятор чаевых" },
      salary: { title: "Калькулятор зарплаты (оценка)" },
      hourly: { title: "Почасовая ставка" },
      roi: { title: "Калькулятор ROI" },
      bmi: { title: "Калькулятор ИМТ" },
      calories: { title: "Калькулятор калорий" },
      fuel: { title: "Стоимость топлива" },
      age: { title: "Калькулятор возраста" },
      split: { title: "Разделить счёт" },
      unit: { title: "Конвертер единиц" },
      currency: { title: "Конвертер валют" },
    },
  },
  ads: { label: "Реклама" },
});
