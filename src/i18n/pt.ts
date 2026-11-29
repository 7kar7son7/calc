import type { Dict } from "./en";
import { overlay } from "./overlay";

export const pt: Dict = overlay({
  meta: {
    homeTitle: "Calculadoras online gratis: emprestimo, IVA, salario, IMC, combustivel",
    homeDescription:
      "Calculadoras gratis de parcela, IVA, salario liquido, porcentagens, juros compostos, IMC, calorias, combustivel e moedas. Instantaneo no navegador. Sem conta.",
  },
  nav: { builder: "Calculadoras" },
  home: {
    cats: { money: "Dinheiro", work: "Trabalho", health: "Saude", everyday: "Dia a dia" },
  },
  builder: {
    result: "Resultado",
    copy: "Copiar",
    calcs: {
      loan: { title: "Calculadora de emprestimo / hipoteca" },
      leasing: { title: "Calculadora de leasing / auto" },
      vat: { title: "Calculadora de IVA" },
      percent: { title: "Calculadora de porcentagem" },
      compound: { title: "Juros compostos" },
      savings: { title: "Meta de poupanca" },
      discount: { title: "Calculadora de desconto" },
      tip: { title: "Calculadora de gorjeta" },
      salary: { title: "Calculadora de salario (estimativa)" },
      employer: { title: "Custo do empregador" },
      hourly: { title: "Valor hora" },
      roi: { title: "Calculadora ROI" },
      breakeven: { title: "Ponto de equilibrio" },
      bmi: { title: "Calculadora IMC" },
      calories: { title: "Calculadora de calorias" },
      fuel: { title: "Custo de combustivel" },
      age: { title: "Calculadora de idade" },
      split: { title: "Dividir conta" },
      unit: { title: "Conversor de unidades" },
      currency: { title: "Conversor de moedas" },
    },
  },
  ads: { label: "Anuncio" },
});
