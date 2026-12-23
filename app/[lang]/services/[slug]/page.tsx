import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { services, getServiceBySlug } from '@/lib/services-data';
import { AREA_SERVED, ORGANIZATION_REF, absoluteUrl, breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { servicesAr } from '@/lib/services-data-ar';
import { getArticleBySlug } from '@/lib/articles-data';
import { articlesAr } from '@/lib/articles-data-ar';
import { serviceArticleSlugs } from '@/lib/content-links';
import { work } from '@/lib/work-data';
import type { Locale } from '@/lib/i18n';
import { ServiceDetailPage } from '@/components/site/ServiceDetailPage';

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

type Params = { lang: Locale; slug: string };

/** The service in the page's language; Arabic copy overlays the English record. */
function serviceFor({ lang, slug }: Params) {
  const base = getServiceBySlug(slug);
  if (!base) return undefined;
  const ar = lang === 'ar' ? servicesAr[slug] : undefined;
  return ar ? { ...base, ...ar } : base;
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const service = serviceFor(params);
  if (!service) return {};
  // The shared helper keeps the social card, site name, Twitter tags and the
  // hreflang pair; a bare `openGraph` here replaced the root object and dropped
  // the image. The brand suffix is written out because the services layout's
  // absolute title stops the root `%s | DAMASAVERO` template reaching here.
  return pageMetadata({
    title: `${service.metaTitle} | DAMASAVERO`,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    lang: params.lang,
  });
}

export default function ServicePage({ params }: { params: Params }) {
  const service = serviceFor(params);
  if (!service) notFound();

  const path = `/services/${service.slug}`;
  const url = absoluteUrl(path, params.lang);
  const reading = serviceArticleSlugs(service.slug).flatMap((slug) => {
    const article = getArticleBySlug(slug);
    if (!article) return [];
    const copy = (params.lang === 'ar' && articlesAr[slug]) || article;
    return [{ href: `/articles/${slug}`, title: copy.title, topic: copy.topic }];
  });
  const clientWork = work
    .filter((item) => item.service === service.slug)
    .map((item) => ({ href: `/work/${item.slug}`, title: item[params.lang].title, topic: item.client }));

  // Service + FAQPage markup. The FAQ answers are already on the page, so this
  // only restates them in a form search and answer engines can quote directly.
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url}#service`,
      name: service.name,
      serviceType: service.tagline,
      description: service.metaDescription,
      url,
      provider: ORGANIZATION_REF,
      areaServed: AREA_SERVED,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: params.lang,
      mainEntity: service.faq.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    breadcrumbSchema(params.lang, [
      { name: params.lang === 'ar' ? 'الخدمات' : 'Services', path: '/services' },
      { name: service.name, path },
    ]),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ServiceDetailPage service={getServiceBySlug(params.slug)!} reading={reading} clientWork={clientWork} />
    </>
  );
}
