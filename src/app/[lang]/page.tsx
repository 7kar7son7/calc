import { ArrowRight, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ads/AdSlot";
import { CrossPromo } from "@/components/site/CrossPromo";
import { Faq } from "@/components/site/Faq";
import { JsonLd } from "@/components/site/JsonLd";
import { ALL_CALCS, CALC_CATEGORIES } from "@/config/calcs";
import { getUi } from "@/i18n";
import { isLocale, locales } from "@/i18n/locales";
import {
  breadcrumbLd,
  faqLd,
  howToLd,
  itemListLd,
  pageMetadata,
  speakableLd,
  webApplicationLd,
} from "@/lib/seo";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getUi(lang);
  return pageMetadata({
    locale: lang,
    title: t.meta.homeTitle,
    description: t.meta.homeDescription,
    keywords: t.meta.keywords,
    path: `/${lang}/`,
    absoluteTitle: true,
  });
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getUi(lang);
  const path = `/${lang}/`;

  const ld = [
    webApplicationLd({
      locale: lang,
      name: t.meta.homeTitle,
      description: t.meta.homeDescription,
      path,
      featureList: ALL_CALCS.map((id) => t.builder.calcs[id].title),
    }),
    speakableLd({
      path,
      cssSelectors: [".seo-answer", ".seo-calcs", "#faq"],
    }),
    itemListLd({
      name: t.home.catsTitle,
      description: t.meta.homeDescription,
      path,
      items: ALL_CALCS.map((id) => ({
        name: t.builder.calcs[id].title,
        path: `/${lang}/${id}/`,
      })),
    }),
    howToLd({
      locale: lang,
      name: t.home.stepsTitle,
      description: t.meta.homeDescription,
      path,
      steps: t.home.steps,
    }),
    faqLd(t.home.faq),
    breadcrumbLd([{ name: t.meta.siteName, path }]),
  ];

  return (
    <>
      <JsonLd data={ld} />
      <section className="relative isolate overflow-hidden print:hidden">
        <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-60" />
        <div className="container-x flex flex-col items-center pt-14 pb-10 text-center sm:pt-20 sm:pb-14">
          <span className="chip border-brand-500/20 bg-brand-500/10 text-brand-700 dark:text-brand-200">
            <Sparkles className="size-3.5" />
            {t.home.badge}
          </span>
          <h1 className="mt-6 max-w-4xl text-4xl leading-[1.05] font-black tracking-tight text-balance sm:text-6xl">
            {t.home.titleA} <span className="text-gradient">{t.home.titleB}</span>
          </h1>
          <p className="seo-answer mt-6 max-w-3xl text-base leading-relaxed muted sm:text-lg">{t.home.subtitle}</p>
          <p className="seo-answer sr-only">{t.home.answer}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`/${lang}/#calcs`} className="btn-primary px-5 py-3">
              {t.nav.builder}
              <ArrowRight className="size-4" />
            </a>
            <Link href={`/${lang}/loan/`} className="btn-secondary px-5 py-3">
              {t.builder.calcs.loan.title}
            </Link>
          </div>
        </div>
      </section>

      <div className="container-x">
        <AdSlot placement="top" label={t.ads.label} className="mb-10 print:hidden" />

        <section id="calcs" className="seo-calcs mb-16 scroll-mt-24">
          <h2 className="mb-8 text-2xl font-black tracking-tight sm:text-3xl">{t.home.catsTitle}</h2>
          <div className="grid gap-10">
            {CALC_CATEGORIES.map((group) => (
              <div key={group.id}>
                <h3 className="mb-4 text-xs font-bold tracking-widest uppercase muted">{t.home.cats[group.id]}</h3>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {group.calcs.map((id) => {
                    const c = t.builder.calcs[id];
                    return (
                      <Link key={id} href={`/${lang}/${id}/`} className="card group rounded-2xl p-5 transition hover:-translate-y-0.5">
                        <h4 className="text-base font-bold group-hover:text-brand-600 dark:group-hover:text-brand-300">{c.title}</h4>
                        <p className="mt-2 text-sm leading-relaxed muted">{c.blurb}</p>
                        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-300">
                          {t.builder.open}
                          <ArrowRight className="size-3.5" />
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        <AdSlot placement="midContent" label={t.ads.label} className="mb-16 print:hidden" />

        <section id="how" className="mb-16 scroll-mt-24 print:hidden">
          <h2 className="mb-6 text-2xl font-black tracking-tight sm:text-3xl">{t.home.stepsTitle}</h2>
          <ol className="grid gap-3 sm:grid-cols-3">
            {t.home.steps.map((s, i) => (
              <li key={s.t} className="card rounded-2xl p-5">
                <div className="text-xs font-bold tracking-widest text-brand-600 uppercase dark:text-brand-300">{i + 1}</div>
                <h3 className="mt-2 text-base font-bold">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed muted">{s.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-16 print:hidden">
          <h2 className="mb-6 text-2xl font-black tracking-tight sm:text-3xl">{t.home.whyTitle}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {t.home.why.map((item) => (
              <article key={item.t} className="card rounded-2xl p-5">
                <h3 className="text-base font-bold">{item.t}</h3>
                <p className="mt-2 text-sm leading-relaxed muted">{item.d}</p>
              </article>
            ))}
          </div>
        </section>

        <div id="faq" className="scroll-mt-24 print:hidden">
          <Faq items={t.home.faq} title={t.home.faqTitle} />
        </div>

        <div className="mt-16 print:hidden">
          <CrossPromo locale={lang} current="calc" />
        </div>

        <section className="relative isolate mb-16 overflow-hidden rounded-[2rem] bg-brand-gradient px-6 py-14 text-center text-white shadow-2xl shadow-brand-600/30 sm:px-12 print:hidden">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">{t.home.ctaTitle}</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">{t.home.ctaText}</p>
          <a href="https://tools.devstudioit.app" className="btn mt-8 bg-white px-6 py-3 text-base text-brand-700 shadow-xl hover:-translate-y-0.5">
            {t.home.ctaButton}
            <ArrowRight className="size-5" />
          </a>
        </section>
      </div>
    </>
  );
}
