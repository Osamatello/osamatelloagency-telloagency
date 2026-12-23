import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { articles, getArticleBySlug } from '@/lib/articles-data';
import { ORGANIZATION_REF, WEBSITE_REF, absoluteUrl, breadcrumbSchema, languageAlternates, localePath } from '@/lib/seo';
import type { Locale } from '@/lib/i18n';
import { ArticleView } from '@/components/site/ArticleView';
import { articlesAr } from '@/lib/articles-data-ar';
import { services } from '@/lib/services-data';
import { servicesAr } from '@/lib/services-data-ar';
import { relatedArticleSlugs } from '@/lib/content-links';

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

type Params = { lang: Locale; slug: string };

export function generateMetadata({ params }: { params: Params }): Metadata {
  const article = getArticleBySlug(params.slug);
  if (!article) return {};
  // Arabic prose where it exists; the dates and slug are shared.
  const copy = (params.lang === 'ar' && articlesAr[article.slug]) || article;
  const path = `/articles/${article.slug}`;
  return {
    title: { absolute: copy.metaTitle },
    description: copy.metaDescription,
    alternates: { canonical: localePath(path, params.lang), languages: languageAlternates(path) },
    openGraph: {
      type: 'article',
      siteName: 'DAMASAVERO',
      locale: params.lang === 'ar' ? 'ar_AE' : 'en_US',
      title: copy.metaTitle,
      description: copy.metaDescription,
      url: localePath(path, params.lang),
      publishedTime: article.published,
      modifiedTime: article.updated,
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.metaTitle,
      description: copy.metaDescription,
    },
  };
}

export default function ArticlePage({ params }: { params: Params }) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  const copy = (params.lang === 'ar' && articlesAr[article.slug]) || article;
  const path = `/articles/${article.slug}`;
  const url = absoluteUrl(path, params.lang);

  // Article, FAQPage and a breadcrumb trail. The FAQ answers are on the page
  // already — this restates them in the form answer engines quote from.
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: copy.title,
      description: copy.metaDescription,
      abstract: copy.answer,
      url,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      datePublished: article.published,
      dateModified: article.updated,
      inLanguage: params.lang,
      // The generated share card; it is served from the real /en or /ar path.
      image: `https://damasavero.com/${params.lang}${path}/opengraph-image`,
      isPartOf: WEBSITE_REF,
      author: ORGANIZATION_REF,
      publisher: ORGANIZATION_REF,
      about: copy.topic,
    },
    breadcrumbSchema(params.lang, [
      { name: params.lang === 'ar' ? 'مقالات' : 'Articles', path: '/articles' },
      { name: copy.title, path },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: params.lang,
      mainEntity: copy.faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ArticleView
        en={article}
        ar={articlesAr[article.slug]}
        published={article.published}
        updated={article.updated}
        readingMinutes={article.readingMinutes}
        related={relatedArticleSlugs(article.slug)
          .flatMap((slug) => getArticleBySlug(slug) ?? [])
          .map((other) => ({
            slug: other.slug,
            title: other.title,
            titleAr: articlesAr[other.slug]?.title,
          }))}
        serviceLinks={services.map((s) => ({
          slug: s.slug,
          name: (params.lang === 'ar' && servicesAr[s.slug]?.name) || s.name,
        }))}
      />
    </>
  );
}
