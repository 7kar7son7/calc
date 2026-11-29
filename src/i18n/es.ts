import type { Dict } from "./en";
import { overlay } from "./overlay";

export const es: Dict = overlay({
  meta: {
    homeTitle: "Calculadoras online gratis: prestamo, IVA, sueldo, IMC, combustible",
    homeDescription:
      "Calculadoras gratis de cuota de prestamo, IVA, sueldo neto, porcentajes, interes compuesto, IMC, calorias, combustible y divisas. Instantaneo en el navegador. Sin cuenta.",
  },
  nav: { builder: "Calculadoras" },
  home: {
    cats: { money: "Dinero", work: "Trabajo", health: "Salud", everyday: "Dia a dia" },
  },
  builder: {
    result: "Resultado",
    copy: "Copiar",
    calcs: {
      loan: { title: "Calculadora de prestamo / hipoteca" },
      leasing: { title: "Calculadora de leasing / auto" },
      vat: { title: "Calculadora de IVA" },
      percent: { title: "Calculadora de porcentajes" },
      compound: { title: "Interes compuesto" },
      savings: { title: "Meta de ahorro" },
      discount: { title: "Calculadora de descuento" },
      tip: { title: "Calculadora de propina" },
      salary: { title: "Calculadora de sueldo (estimacion)" },
      employer: { title: "Coste del empleador" },
      hourly: { title: "Tarifa por hora" },
      roi: { title: "Calculadora ROI" },
      breakeven: { title: "Punto de equilibrio" },
      bmi: { title: "Calculadora IMC" },
      calories: { title: "Calculadora de calorias" },
      fuel: { title: "Coste de combustible" },
      age: { title: "Calculadora de edad" },
      split: { title: "Dividir cuenta" },
      unit: { title: "Conversor de unidades" },
      currency: { title: "Conversor de divisas" },
    },
  },
  ads: { label: "Anuncio" },
});
