import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from '@/components/site/LocaleLink';
import { ORGANIZATION_REF, WEBSITE_REF, absoluteUrl, breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { getDir, type Locale } from '@/lib/i18n';
import { getServiceBySlug } from '@/lib/services-data';
import { servicesAr } from '@/lib/services-data-ar';
import { getWorkBySlug, work } from '@/lib/work-data';

export const dynamicParams = false;

export function generateStaticParams() {
  return work.map((item) => ({ slug: item.slug }));
}

const UI = {
  en: {
    work: 'Our work',
    visit: 'Visit the live site',
    challenge: 'The challenge',
    built: 'What we built',
    result: 'The result',
    service: 'Related service',
    next: 'Another project',
    ctaTitle: 'Need something like this?',
    ctaBody: 'Tell us how your business works today and we will show you what we would build first.',
    cta: 'Book a Free Consultation',
  },
  ar: {
    work: 'أعمالنا',
    visit: 'زيارة الموقع',
    challenge: 'التحدي',
    built: 'ما بنيناه',
    result: 'النتيجة',
    service: 'الخدمة ذات الصلة',
    next: 'مشروع آخر',
    ctaTitle: 'تحتاج إلى شيء مشابه؟',
    ctaBody: 'أخبرنا كيف تعمل شركتك اليوم، وسنوضح لك ما الذي نبنيه أولًا.',
    cta: 'احجز استشارة مجانية',
  },
} as const;

type Params = { lang: Locale; slug: string };

export function generateMetadata({ params }: { params: Params }): Metadata {
  const item = getWorkBySlug(params.slug);
  if (!item) return {};
  const copy = item[params.lang];
  return pageMetadata({
    title: copy.metaTitle,
    description: copy.metaDescription,
    path: `/work/${item.slug}`,
    lang: params.lang,
  });
}

export default function WorkPage({ params: { lang, slug } }: { params: Params }) {
  const item = getWorkBySlug(slug);
  if (!item) notFound();

  const t = UI[lang];
  const copy = item[lang];
  const path = `/work/${item.slug}`;
  const url = absoluteUrl(path, lang);
  const service = getServiceBySlug(item.service);
  const serviceName = (lang === 'ar' && servicesAr[item.service]?.name) || service?.name;
  const other = work.find((w) => w.slug !== item.slug);

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: copy.title,
      description: copy.metaDescription,
      abstract: copy.summary,
      url,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      image: `https://damasavero.com${item.image}`,
      datePublished: item.updated,
      dateModified: item.updated,
      inLanguage: lang,
      isPartOf: WEBSITE_REF,
      author: ORGANIZATION_REF,
      publisher: ORGANIZATION_REF,
      about: { '@type': 'Organization', name: item.client, url: item.liveUrl },
    },
    breadcrumbSchema(lang, [
      { name: t.work, path: '/work' },
      { name: item.client, path },
    ]),
  ];

  const heading = 'text-display text-[clamp(1.35rem,2.4vw,1.75rem)] leading-snug text-ink';
  const prose = 'text-[1.02rem] leading-[1.8] text-[hsl(var(--ds-ink)/0.86)]';

  return (
    // The id opts the route into the dark token scope in globals.css.
    <article id="articles-page" dir={getDir(lang)} className="bg-paper text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <header className="container-page pb-10 pt-14 sm:pt-16 lg:pt-20">
        <nav aria-label="Breadcrumb" className="text-[0.82rem] text-[hsl(var(--ds-ink)/0.7)]">
          <Link href="/work" className="transition-colors hover:text-brand">{t.work}</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <bdi>{item.client}</bdi>
        </nav>
        <h1 className="text-display mt-5 max-w-4xl text-[clamp(2rem,4.4vw,3.25rem)] leading-tight text-ink">{copy.title}</h1>
        <p className={`mt-6 max-w-3xl ${prose}`}>{copy.summary}</p>
        <a
          href={item.liveUrl}
          target="_blank"
          rel="noopener"
          className="mt-6 inline-flex items-center gap-2 text-[0.95rem] text-brand underline-offset-4 hover:underline"
        >
          {t.visit}
          <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
        </a>
      </header>

      <div className="container-page">
        <Image
          src={item.image}
          alt={copy.imageAlt}
          width={1440}
          height={900}
          priority
          sizes="(min-width: 1280px) 1200px, 100vw"
          className="h-auto w-full rounded-xl border border-line"
        />
      </div>

      <div className="container-page grid gap-12 py-14 lg:grid-cols-12 lg:gap-x-16 lg:py-20">
        <dl className="h-fit border-b border-line lg:sticky lg:top-28 lg:col-span-4">
          {copy.facts.map((fact) => (
            <div key={fact.label} className="border-t border-line py-4">
              <dt className="text-[0.82rem] text-[hsl(var(--ds-ink)/0.7)]">{fact.label}</dt>
              <dd className="mt-1 text-[0.98rem] leading-relaxed text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="space-y-14 lg:col-span-8">
          <section>
            <h2 className={heading}>{t.challenge}</h2>
            {copy.challenge.map((paragraph) => (
              <p key={paragraph} className={`mt-4 ${prose}`}>{paragraph}</p>
            ))}
          </section>

          <section>
            <h2 className={heading}>{t.built}</h2>
            <ul className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {copy.built.map((feature) => (
                <li key={feature.title}>
                  <h3 className="text-[1.02rem] font-semibold text-ink">{feature.title}</h3>
                  <p className="mt-2 text-[0.96rem] leading-[1.7] text-[hsl(var(--ds-ink)/0.82)]">{feature.body}</p>
                </li>
              ))}
            </ul>
          </section>

          <Image
            src={item.detailImage}
            alt={copy.detailAlt}
            width={1440}
            height={900}
            sizes="(min-width: 1024px) 800px, 100vw"
            className="h-auto w-full rounded-xl border border-line"
          />

          <section>
            <h2 className={heading}>{t.result}</h2>
            {copy.result.map((paragraph) => (
              <p key={paragraph} className={`mt-4 ${prose}`}>{paragraph}</p>
            ))}
            {copy.quote ? (
              <blockquote className="mt-8 border-s-2 border-brand ps-5 text-[1.1rem] leading-[1.75] text-ink">
                {copy.quote.text}
                <footer className="mt-3 text-[0.9rem] text-[hsl(var(--ds-ink)/0.7)]">{copy.quote.name}</footer>
              </blockquote>
            ) : null}
          </section>

          <dl className="grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
            <div>
              <dt className="text-[0.82rem] text-[hsl(var(--ds-ink)/0.7)]">{t.service}</dt>
              <dd className="mt-1">
                <Link href={`/services/${item.service}`} className="text-ink transition-colors hover:text-brand">{serviceName}</Link>
              </dd>
            </div>
            {other ? (
              <div>
                <dt className="text-[0.82rem] text-[hsl(var(--ds-ink)/0.7)]">{t.next}</dt>
                <dd className="mt-1">
                  <Link href={`/work/${other.slug}`} className="text-ink transition-colors hover:text-brand">
                    <bdi>{other.client}</bdi>
                  </Link>
                </dd>
              </div>
            ) : null}
          </dl>
        </div>
      </div>

      <section className="border-t border-line">
        <div className="container-page py-14 lg:py-20">
          <h2 className="text-display text-[clamp(1.5rem,3vw,2.2rem)] text-ink">{t.ctaTitle}</h2>
          <p className={`mt-4 max-w-xl ${prose}`}>{t.ctaBody}</p>
          <Link href="/contact" className="btn-primary mt-7">
            {t.cta}
            <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
          </Link>
        </div>
      </section>
    </article>
  );
}
