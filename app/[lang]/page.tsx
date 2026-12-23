import { articles } from '@/lib/articles-data';
import { articlesAr } from '@/lib/articles-data-ar';
import { work } from '@/lib/work-data';
import { HomeView } from '@/components/site/home/HomeView';

/**
 * Server shell for the homepage. The page itself is a client component — the
 * hero, the FAQ accordion and the language toggle all need state — so the three
 * most recent articles and the client projects are trimmed here and handed down
 * as props. That keeps the full datasets on the server, not in the browser bundle.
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
      const { industry, title, imageAlt, built } = item[lang];
      return { industry, title, imageAlt, built: built.slice(0, 3).map((b) => b.title) };
    };
    return { slug: item.slug, client: item.client, image: item.image, en: copy('en'), ar: copy('ar') };
  });

  return <HomeView recent={recent} work={projects} />;
}
