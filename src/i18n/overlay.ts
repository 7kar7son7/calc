import type { CalcId } from "@/config/calcs";
import { en, type CalcCopy, type Dict } from "./en";

export function overlay(parts: {
  meta?: Partial<Dict["meta"]>;
  nav?: Partial<Dict["nav"]>;
  home?: Partial<Omit<Dict["home"], "cats">> & { cats?: Partial<Dict["home"]["cats"]> };
  builder?: Partial<Omit<Dict["builder"], "calcs" | "bmiCat">> & {
    bmiCat?: Partial<Dict["builder"]["bmiCat"]>;
    calcs?: Partial<Record<CalcId, Partial<CalcCopy>>>;
  };
  ads?: Partial<Dict["ads"]>;
  network?: Partial<Dict["network"]>;
}): Dict {
  const calcs = { ...en.builder.calcs };
  if (parts.builder?.calcs) {
    for (const [k, v] of Object.entries(parts.builder.calcs)) {
      const id = k as CalcId;
      calcs[id] = { ...calcs[id], ...v };
    }
  }
  return {
    meta: { ...en.meta, ...parts.meta },
    nav: { ...en.nav, ...parts.nav },
    home: {
      ...en.home,
      ...parts.home,
      cats: { ...en.home.cats, ...parts.home?.cats },
    },
    builder: {
      ...en.builder,
      ...parts.builder,
      bmiCat: { ...en.builder.bmiCat, ...parts.builder?.bmiCat },
      calcs,
    },
    ads: { ...en.ads, ...parts.ads },
    network: { ...en.network, ...parts.network },
  };
}
