import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ads/AdSlot";
import { CalcWorkspace } from "@/components/calc/CalcWorkspace";
import { CrossPromo } from "@/components/site/CrossPromo";
import { Faq } from "@/components/site/Faq";
import { JsonLd } from "@/components/site/JsonLd";
import { ALL_CALCS, CALC_CROSS, CALC_KEYWORDS, RELATED_CALCS, isCalcId } from "@/config/calcs";
import { getUi } from "@/i18n";
import { isLocale, locales } from "@/i18n/locales";
import { breadcrumbLd, faqLd, howToLd, pageMetadata, speakableLd, webApplicationLd } from "@/lib/seo";

export function generateStaticParams() {
  return locales.flatMap((lang) => ALL_CALCS.map((calc) => ({ lang, calc })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; calc: string }>;
}): Promise<Metadata> {
  const { lang, calc } = await params;
  if (!isLocale(lang) || !isCalcId(calc)) return {};
  const t = getUi(lang);
  const c = t.builder.calcs[calc];
  return pageMetadata({
    locale: lang,
    title: c.title,
    description: c.blurb,
    keywords: CALC_KEYWORDS[calc],
    path: `/${lang}/${calc}/`,
  });
}

export default async function CalcPage({ params }: { params: Promise<{ lang: string; calc: string }> }) {
  const { lang, calc } = await params;
  if (!isLocale(lang) || !isCalcId(calc)) notFound();
  const t = getUi(lang);
  const c = t.builder.calcs[calc];
  const path = `/${lang}/${calc}/`;
  const related = RELATED_CALCS[calc];
  const faq = [
    { q: c.title, a: c.blurb },
    ...t.home.faq.slice(0, 3),
  ];

  const ld = [
    webApplicationLd({
      locale: lang,
      name: c.title,
      description: c.blurb,
      path,
      featureList: [c.title, t.builder.result, t.builder.copy],
    }),
    speakableLd({ path, cssSelectors: [".seo-answer"] }),
    howToLd({
      locale: lang,
      name: c.title,
      description: c.blurb,
      path,
      steps: t.home.steps,
    }),
    faqLd(faq),
    breadcrumbLd([
      { name: t.meta.siteName, path: `/${lang}/` },
      { name: c.title, path },
    ]),
  ];

  return (
    <>
      <JsonLd data={ld} />
      <div className="container-x pt-8 pb-4">
        <nav className="mb-6 text-sm muted">
          <Link href={`/${lang}/`} className="hover:text-brand-600 dark:hover:text-brand-300">
            {t.nav.builder}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[var(--fg)]">{c.title}</span>
        </nav>
        <p className="seo-answer sr-only">{c.blurb}</p>
        <AdSlot placement="top" label={t.ads.label} className="mb-8 print:hidden" />
        <CalcWorkspace id={calc} labels={t.builder} />
        <AdSlot placement="midContent" label={t.ads.label} className="my-12 print:hidden" />

        {CALC_CROSS[calc] ? (
          <aside className="mb-12 rounded-2xl border border-brand-500/20 bg-brand-500/5 px-5 py-4 text-sm print:hidden">
            <p className="font-semibold">{lang === "pl" ? CALC_CROSS[calc]!.pl : CALC_CROSS[calc]!.en}</p>
            <a href={CALC_CROSS[calc]!.href} className="mt-2 inline-flex items-center gap-1 font-bold text-brand-600 dark:text-brand-300" target="_blank" rel="noopener noreferrer">
              {CALC_CROSS[calc]!.app === "docs" ? "Docs" : CALC_CROSS[calc]!.app === "cv" ? "CV" : "Tools"}
              <ArrowRight className="size-3.5" />
            </a>
          </aside>
        ) : null}

        <section className="mb-16">
          <h2 className="mb-4 text-xl font-black tracking-tight">{t.home.catsTitle}</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {related.map((id) => (
              <Link key={id} href={`/${lang}/${id}/`} className="card rounded-2xl p-4 transition hover:-translate-y-0.5">
                <h3 className="font-bold">{t.builder.calcs[id].title}</h3>
                <p className="mt-1 text-sm muted">{t.builder.calcs[id].blurb}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-300">
                  {t.builder.open}
                  <ArrowRight className="size-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <div id="faq" className="scroll-mt-24 print:hidden">
          <Faq items={faq} title={t.home.faqTitle} />
        </div>
        <div className="mt-16 print:hidden">
          <CrossPromo locale={lang} current="calc" />
        </div>
      </div>
    </>
  );
}
