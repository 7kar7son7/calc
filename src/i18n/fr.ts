import type { Dict } from "./en";
import { overlay } from "./overlay";

export const fr: Dict = overlay({
  meta: {
    homeTitle: "Calculateurs gratuits en ligne: pret, TVA, salaire, IMC, carburant",
    homeDescription:
      "Calculateurs gratuits: mensualite, TVA, salaire net, pourcentages, interets composes, IMC, calories, carburant et devises. Instantane dans le navigateur. Sans compte.",
  },
  nav: { builder: "Calculateurs" },
  home: {
    cats: { money: "Argent", work: "Travail", health: "Sante", everyday: "Quotidien" },
  },
  builder: {
    result: "Resultat",
    copy: "Copier",
    calcs: {
      loan: { title: "Calculateur de pret / hypotheque" },
      leasing: { title: "Calculateur de leasing / auto" },
      vat: { title: "Calculateur de TVA" },
      percent: { title: "Calculateur de pourcentages" },
      compound: { title: "Interets composes" },
      savings: { title: "Objectif d epargne" },
      discount: { title: "Calculateur de remise" },
      tip: { title: "Calculateur de pourboire" },
      salary: { title: "Calculateur de salaire (estimation)" },
      employer: { title: "Cout employeur" },
      hourly: { title: "Taux horaire" },
      roi: { title: "Calculateur ROI" },
      breakeven: { title: "Seuil de rentabilite" },
      bmi: { title: "Calculateur IMC" },
      calories: { title: "Calculateur de calories" },
      fuel: { title: "Cout du carburant" },
      age: { title: "Calculateur d age" },
      split: { title: "Partage d addition" },
      unit: { title: "Convertisseur d unites" },
      currency: { title: "Convertisseur de devises" },
    },
  },
  ads: { label: "Pub" },
});
