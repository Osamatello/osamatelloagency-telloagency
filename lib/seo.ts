import type { Metadata } from 'next';
import type { Locale } from '@/lib/i18n';
import { localePath } from '@/lib/i18n/paths';

export { localePath };

/** The one social card, shared by every page. Dimensions match the real file. */
const OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'DAMASAVERO — AI Automation & Business Systems',
};

/** hreflang map for one page. x-default points at English. */
export function languageAlternates(path: string) {
  return {
    en: localePath(path, 'en'),
    ar: localePath(path, 'ar'),
    'x-default': localePath(path, 'en'),
  };
}

/**
 * Page metadata helper.
 *
 * Canonical, Open Graph and Twitter values all derive from one title /
 * description / path, so a route cannot end up with a canonical that disagrees
 * with its `og:url`. URLs resolve against `metadataBase` in the root layout.
 * `path` is the English path; the Arabic one is derived from it.
 */
export function pageMetadata({
  title,
  description,
  path,
  lang = 'en',
}: {
  title: string;
  description: string;
  path: string;
  lang?: Locale;
}): Metadata {
  const url = localePath(path, lang);
  return {
    // `absolute` opts out of the root layout's `%s | DAMASAVERO` template —
    // these titles already carry the brand.
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: 'website',
      siteName: 'DAMASAVERO',
      locale: lang === 'ar' ? 'ar_AE' : 'en_US',
      url,
      title,
      description,
      // A page-level `openGraph` replaces the root object wholesale, so the
      // shared card has to be restated here or sub-pages ship without an image.
      images: [
        {
          url: OG_IMAGE.url,
          width: OG_IMAGE.width,
          height: OG_IMAGE.height,
          alt: OG_IMAGE.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/**
 * Routes that are still live for visitors but must stay out of the index —
 * legacy sections awaiting a rewrite, and the legal pages.
 */
export const noIndex: Metadata = {
  robots: { index: false, follow: true },
};

const SITE_URL = 'https://damasavero.com';

/** Absolute URL of an English path in `lang`. */
export const absoluteUrl = (path: string, lang: Locale = 'en') => `${SITE_URL}${localePath(path, lang)}`;

/** Points at the full Organization node the root layout emits on every page. */
export const ORGANIZATION_REF = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'DAMASAVERO',
  url: SITE_URL,
};

export const WEBSITE_REF = { '@id': `${SITE_URL}/#website` };

/** Breadcrumb trail, starting from the homepage. */
export function breadcrumbSchema(lang: Locale, trail: { name: string; path: string }[]) {
  const home = { name: lang === 'ar' ? 'الرئيسية' : 'Home', path: '/' };
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [home, ...trail].map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path, lang),
    })),
  };
}

/**
 * Where DAMASAVERO actually operates: a Dubai base, every emirate in the UAE,
 * and remote delivery beyond it. Shared so the Organization schema and each
 * Service schema never drift apart.
 */
export const AREA_SERVED = [
  { '@type': 'City', name: 'Dubai' },
  { '@type': 'City', name: 'Abu Dhabi' },
  { '@type': 'City', name: 'Sharjah' },
  { '@type': 'City', name: 'Ajman' },
  { '@type': 'City', name: 'Ras Al Khaimah' },
  { '@type': 'City', name: 'Fujairah' },
  { '@type': 'City', name: 'Umm Al Quwain' },
  { '@type': 'Country', name: 'United Arab Emirates' },
  { '@type': 'Place', name: 'Worldwide' },
];
