import { articles } from '@/lib/articles-data';
import { articlesAr } from '@/lib/articles-data-ar';
import { work } from '@/lib/work-data';
import { HomeView } from '@/components/site/home/HomeView';

/**
 * Server shell for the homepage. The page itself is a client component, so the
 * three most recent articles and the client projects are trimmed here and
 * handed down as props. The full datasets stay out of the browser bundle.
 */
export default function Page() {
  const recent = [...articles]
    .sort((a, b) => b.published.localeCompare(a.published))
    .slice(0, 3)
    .map((a) => ({
      slug: a.slug,
      published: a.published,
      readingMinutes: a.readingMinutes,
      topic: a.topic,
      title: a.title,
      excerpt: a.excerpt,
      topicAr: articlesAr[a.slug]?.topic,
      titleAr: articlesAr[a.slug]?.title,
      excerptAr: articlesAr[a.slug]?.excerpt,
    }));

  const projects = work.map((item) => {
    const copy = (lang: 'en' | 'ar') => {
      const { industry, title, summary, imageAlt, detailAlt, built } = item[lang];
      return { industry, title, summary, imageAlt, detailAlt, built: built.slice(0, 4).map((b) => b.title) };
    };
    return { slug: item.slug, client: item.client, image: item.image, detailImage: item.detailImage, en: copy('en'), ar: copy('ar') };
  });

  return <HomeView recent={recent} work={projects} />;
}
