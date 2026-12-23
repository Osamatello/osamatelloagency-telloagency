import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Link from '@/components/site/LocaleLink';
import { WEBSITE_REF, absoluteUrl, breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { getDir, type Locale } from '@/lib/i18n';
import { work } from '@/lib/work-data';

const COPY = {
  en: {
    metaTitle: 'Our Work: Websites & Booking Systems — DAMASAVERO',
    metaDescription:
      'Client projects by DAMASAVERO: a bilingual dental clinic website in Dubai and a barbershop website with online booking in Germany. What we built, and how.',
    eyebrow: 'Our work',
    title: 'Built for real businesses, and live today',
    lead: 'What each client needed, what we built and what it does now. Every project here is online, so you can try it yourself.',
    read: 'Read the case study',
  },
  ar: {
    metaTitle: 'أعمالنا: مواقع وأنظمة حجز — DAMASAVERO',
    metaDescription:
      'مشاريع عملاء DAMASAVERO: موقع بلغتين لعيادة أسنان في دبي، وموقع مع حجز إلكتروني لصالون حلاقة في ألمانيا. ماذا بنينا وكيف.',
    eyebrow: 'أعمالنا',
    title: 'بنيناها لشركات حقيقية، وهي تعمل اليوم',
    lead: 'ماذا احتاج كل عميل، وماذا بنينا له، وماذا يفعل الموقع الآن. كل مشروع هنا متاح على الإنترنت لتجرّبه بنفسك.',
    read: 'اقرأ دراسة الحالة',
  },
} as const;

type Params = { lang: Locale };

export function generateMetadata({ params }: { params: Params }): Metadata {
  const { metaTitle, metaDescription } = COPY[params.lang];
  return pageMetadata({ title: metaTitle, description: metaDescription, path: '/work', lang: params.lang });
}

export default function WorkIndex({ params: { lang } }: { params: Params }) {
  const t = COPY[lang];
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: t.eyebrow,
      description: t.metaDescription,
      url: absoluteUrl('/work', lang),
      inLanguage: lang,
      isPartOf: WEBSITE_REF,
      hasPart: work.map((item) => ({
        '@type': 'Article',
        headline: item[lang].title,
        url: absoluteUrl(`/work/${item.slug}`, lang),
      })),
    },
    breadcrumbSchema(lang, [{ name: t.eyebrow, path: '/work' }]),
  ];

  return (
    // The id opts the route into the dark token scope in globals.css.
    <article id="articles-page" dir={getDir(lang)} className="bg-paper text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="border-b border-line">
        <div className="container-page pb-12 pt-14 sm:pb-14 sm:pt-16 lg:pt-20">
          <span className="eyebrow">{t.eyebrow}</span>
          <h1 className="text-display mt-5 max-w-3xl text-[clamp(2.1rem,4.4vw,3.25rem)] text-ink">{t.title}</h1>
          <p className="mt-5 max-w-2xl text-[0.98rem] leading-relaxed text-[hsl(var(--ds-ink)/0.8)]">{t.lead}</p>
        </div>
      </header>

      <ul className="container-page grid gap-x-10 gap-y-14 py-14 sm:py-18 lg:grid-cols-2 lg:py-20">
        {work.map((item, index) => {
          const copy = item[lang];
          return (
            <li key={item.slug}>
              <Link href={`/work/${item.slug}`} className="group block">
                <div className="overflow-hidden rounded-xl border border-line">
                  <Image
                    src={item.image}
                    alt={copy.imageAlt}
                    width={1440}
                    height={900}
                    priority={index === 0}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <p className="mt-5 text-[0.82rem] text-[hsl(var(--ds-ink)/0.7)]">
                  <span className="text-brand">{copy.industry}</span>
                  <span aria-hidden="true" className="px-2">/</span>
                  <bdi>{item.client}</bdi>
                </p>
                <h2 className="text-display mt-2 text-[clamp(1.35rem,2.4vw,1.75rem)] leading-tight text-ink transition-colors duration-300 group-hover:text-brand">
                  {copy.title}
                </h2>
                <span className="mt-4 inline-flex items-center gap-2 text-[0.88rem] text-brand">
                  {t.read}
                  <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
