import type { MetadataRoute } from 'next';
import { services } from '@/lib/services-data';
import { articles } from '@/lib/articles-data';
import { work } from '@/lib/work-data';

const SITE = 'https://damasavero.com';

/**
 * When each page's content last changed. Update the date when the copy changes:
 * search engines stop trusting `lastmod` when every deploy bumps every page.
 */
const UPDATED = {
  home: new Date('2026-10-20'),
  about: new Date('2026-10-20'),
  contact: new Date('2026-10-20'),
  services: new Date('2026-10-20'),
  serviceDetail: new Date('2026-12-23'),
};

/**
 * The core pages, the three service-detail routes and the articles, in English
 * and Arabic. Legal pages stay out: they are `noindex` by design.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const latestArticle = new Date(articles.map((a) => a.updated).sort().at(-1)!);
  const english: MetadataRoute.Sitemap = [
    { url: `${SITE}/`, lastModified: UPDATED.home, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE}/services`, lastModified: UPDATED.services, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE}/about`, lastModified: UPDATED.about, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/contact`, lastModified: UPDATED.contact, changeFrequency: 'yearly', priority: 0.6 },
    ...services.map((service) => ({
      url: `${SITE}/services/${service.slug}`,
      lastModified: UPDATED.serviceDetail,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${SITE}/work`, lastModified: new Date(work.map((w) => w.updated).sort().at(-1)!), changeFrequency: 'monthly' as const, priority: 0.8 },
    ...work.map((item) => ({
      url: `${SITE}/work/${item.slug}`,
      lastModified: new Date(item.updated),
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
    { url: `${SITE}/articles`, lastModified: latestArticle, changeFrequency: 'weekly' as const, priority: 0.7 },
    ...articles.map((article) => ({
      url: `${SITE}/articles/${article.slug}`,
      lastModified: new Date(article.updated),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
  // Every page also exists in Arabic under /ar. Next 13.5 cannot write
  // hreflang into the sitemap, so the pairing is declared in each page's head.
  const arabic = english.map((entry) => {
    const path = entry.url.slice(SITE.length);
    return { ...entry, url: `${SITE}${path === '/' ? '/ar' : `/ar${path}`}` };
  });
  return [...english, ...arabic];
}
