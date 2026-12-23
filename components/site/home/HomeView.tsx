'use client';

import Image from 'next/image';
import Link from '@/components/site/LocaleLink';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n/LanguageProvider';
import { useInView } from '@/lib/useInView';
import type { ArticleSummary } from '@/components/site/ArticlesIndexView';
import { CapabilityDiagram } from './CapabilityDiagram';
import { EnquiryDemo } from './EnquiryDemo';
import { IntegrationRail } from './IntegrationRail';

/**
 * The homepage is one board of filled tiles, 8px apart: real client sites, a
 * demo the visitor can operate, then what we build and how. Tiles are told
 * apart by tone, never by outlines. The hero is readable before any script runs.
 */

export type HomeWork = {
  slug: string;
  client: string;
  image: string;
  detailImage: string;
} & Record<'en' | 'ar', { industry: string; title: string; summary: string; imageAlt: string; detailAlt: string; built: string[] }>;

const COPY = {
  en: {
    work: 'Live work, built for real businesses',
    allWork: 'See all work',
    readCase: 'Read the case study',
    before: 'By hand',
    after: 'With a system',
    writing: 'How we think about this work',
    allArticles: 'All articles',
    minRead: 'min read',
    cta: 'Show us the work you still do by hand',
  },
  ar: {
    work: 'أعمال منشورة لشركات حقيقية',
    allWork: 'كل الأعمال',
    readCase: 'اقرأ دراسة الحالة',
    before: 'يدويًا',
    after: 'مع نظام',
    writing: 'كيف نفكّر في هذا العمل',
    allArticles: 'كل المقالات',
    minRead: 'دقائق قراءة',
    cta: 'أرنا ما زلت تنجزه يدويًا',
  },
} as const;

/** Plain join: tailwind-merge mistakes `text-display` for a colour and drops it. */
const cn = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(' ');

const TILE = 'rounded-[10px]';
const RAISED = 'bg-[hsl(158_12%_12%)]';
const FOREST = 'bg-[hsl(152_32%_17%)]';
const MINT = 'bg-brand text-[hsl(var(--brand-foreground))]';
const H2 = 'text-display text-balance text-[clamp(1.65rem,4vw,3.25rem)] text-ink';
const SECTION = 'container-page pt-24 sm:pt-28 lg:pt-36';

function useArrow() {
  const { dir } = useI18n();
  return dir === 'rtl' ? ArrowLeft : ArrowRight;
}

/** Fades and lifts one tile the first time it is scrolled to. */
function Reveal({ as: Tag = 'div', delay = 0, className, children }: { as?: 'div' | 'li'; delay?: number; className?: string; children: React.ReactNode }) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <Tag ref={ref as never} className={cn('reveal-up', inView && 'is-in', className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  const Arrow = useArrow();
  return (
    <Link href={href} className="group inline-flex min-h-[2.75rem] items-center gap-2 text-[0.98rem] font-medium text-brand transition-colors hover:text-brand-strong">
      {children}
      <Arrow aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
    </Link>
  );
}

export function HomeView({ recent, work }: { recent: ArticleSummary[]; work: HomeWork[] }) {
  const { dict } = useI18n();
  // The homepage FAQ, restated for search and answer engines.
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: dict.home.faqPreview.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    // The id opts the route into the dark token scope in globals.css.
    <div id="home-page" className="bg-paper pb-24 text-ink lg:pb-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Hero work={work} />
      <section className="container-page pt-2">
        <IntegrationRail />
      </section>
      <Work work={work} />
      <CapabilityBoard />
      <Shift />
      <Method />
      <Faq />
      <Writing articles={recent} />
      <Closing />
    </div>
  );
}

function Hero({ work }: { work: HomeWork[] }) {
  const { dict, locale } = useI18n();
  const hero = dict.home.hero;
  const Arrow = useArrow();
  return (
    <div className="container-page pt-8 sm:pt-10 lg:pt-12">
      <h1 className="text-display text-[clamp(1.6rem,8.1vw,6.8rem)] rtl:text-[clamp(1.5rem,7.3vw,6.4rem)] text-ink">
        <span className="hero-rise block">{hero.title}</span>
        <span className="hero-rise block" style={{ animationDelay: '80ms' }}>{hero.titleAccent}</span>
      </h1>

      <div className="mt-7 grid gap-2 lg:mt-10 lg:grid-cols-12">
        <div className="grid gap-2 lg:col-span-7 lg:grid-rows-[auto_1fr]">
          <div className={cn(TILE, RAISED, 'hero-rise p-5 sm:p-7')} style={{ animationDelay: '140ms' }}>
            <p className="max-w-2xl text-[1.08rem] leading-[1.55] text-ink sm:text-[1.2rem]">{hero.subtitle}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-primary min-h-[3rem] text-[0.98rem]">
                {hero.primaryCta}
                <Arrow aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link href="/services" className="inline-flex min-h-[3rem] items-center justify-center rounded-full bg-[hsl(158_11%_20%)] px-6 text-[0.98rem] font-medium text-ink transition-colors hover:bg-[hsl(158_11%_26%)]">
                {hero.secondaryCta}
              </Link>
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            {work.map((item, i) => (
              <Link
                key={item.slug}
                href={`/work/${item.slug}`}
                className={cn(TILE, RAISED, 'hero-rise group flex flex-col overflow-hidden')}
                style={{ animationDelay: `${200 + i * 70}ms` }}
              >
                <span className="relative block aspect-[16/10] flex-1 overflow-hidden lg:aspect-auto lg:min-h-[12rem]">
                  <Image
                    src={item.image}
                    alt={item[locale].imageAlt}
                    fill
                    priority={i === 0}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                    className={cn('object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]', i === 0 ? 'object-left' : 'object-center')}
                  />
                </span>
                <span className="flex items-center justify-between gap-3 px-5 py-4">
                  <span className="text-[0.98rem] font-medium text-ink"><bdi>{item.client}</bdi></span>
                  <Arrow aria-hidden="true" className="h-4 w-4 shrink-0 text-brand transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
        <EnquiryDemo className="hero-rise lg:col-span-5" />
      </div>
    </div>
  );
}

function Work({ work }: { work: HomeWork[] }) {
  const { locale } = useI18n();
  const t = COPY[locale];
  return (
    <section className={SECTION}>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <h2 className={H2}>{t.work}</h2>
        <TextLink href="/work">{t.allWork}</TextLink>
      </div>
      <div className="mt-10 space-y-2 lg:mt-14">
        {work.map((item, i) => {
          const copy = item[locale];
          const flip = i % 2 === 1;
          return (
            <article key={item.slug} className="grid gap-2 lg:grid-cols-12">
              <Reveal className={cn('overflow-hidden lg:col-span-8', TILE, flip && 'lg:order-2')}>
                <Image
                  src={item.detailImage}
                  alt={copy.detailAlt}
                  width={1440}
                  height={900}
                  sizes="(min-width: 1024px) 62vw, 100vw"
                  className="h-full w-full object-cover object-top"
                />
              </Reveal>
              <Reveal delay={90} className={cn('flex flex-col p-6 sm:p-8 lg:col-span-4', TILE, flip ? 'bg-ink' : FOREST)}>
                <h3 className={cn('text-display text-[clamp(1.5rem,2.3vw,2rem)] !leading-[1.12]', flip ? 'text-ink-inverse' : 'text-ink')}>
                  <bdi>{item.client}</bdi>
                </h3>
                <p className={cn('mt-3 text-[1.15rem] leading-snug', flip ? 'text-ink-inverse' : 'text-ink')}>{copy.title}</p>
                <ul className={cn('mt-8 space-y-2.5 text-[1rem] leading-snug', flip ? 'text-ink-inverse' : 'text-ink')}>
                  {copy.built.map((line) => (
                    <li key={line} className="flex gap-3">
                      <span aria-hidden="true" className={cn('mt-[0.5em] h-2 w-2 shrink-0', flip ? 'bg-[hsl(152_38%_32%)]' : 'bg-brand')} />
                      {line}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <Link
                    href={`/work/${item.slug}`}
                    className={cn(
                      'inline-flex min-h-[3rem] items-center rounded-full px-6 text-[0.98rem] font-medium transition-colors',
                      flip ? 'bg-[hsl(158_15%_7%)] text-ink hover:bg-[hsl(152_32%_17%)]' : 'bg-ink text-ink-inverse hover:bg-brand'
                    )}
                  >
                    {t.readCase}
                  </Link>
                </div>
              </Reveal>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/** Tile widths and tones for the seven capabilities, in dictionary order. */
const CAPABILITY_TILES = [
  { span: 'lg:col-span-7', tone: FOREST, wide: true },
  { span: 'lg:col-span-5', tone: RAISED, wide: true },
  { span: 'lg:col-span-4', tone: RAISED, wide: false },
  { span: 'lg:col-span-4', tone: FOREST, wide: false },
  { span: 'lg:col-span-4', tone: RAISED, wide: false },
  { span: 'lg:col-span-5', tone: RAISED, wide: true },
  { span: 'sm:col-span-2 lg:col-span-7', tone: FOREST, wide: true },
];

function CapabilityBoard() {
  const { dict } = useI18n();
  const t = dict.home.capabilities;
  const Arrow = useArrow();
  return (
    <section className={SECTION}>
      <h2 className={H2}>{t.title}</h2>
      <ul className="mt-10 grid gap-2 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12">
        {t.items.map((item, i) => {
          const tile = CAPABILITY_TILES[i % CAPABILITY_TILES.length];
          return (
            <Reveal as="li" key={item.index} delay={(i % 3) * 70} className={tile.span}>
              <Link href={item.href} className={cn(TILE, tile.tone, 'group flex h-full flex-col p-6 transition-colors duration-300 hover:bg-[hsl(152_30%_22%)] sm:p-7')}>
                <span className={cn('capability-art block transition-transform duration-500 ease-out group-hover:-translate-y-1', tile.wide ? 'max-w-[21rem]' : 'max-w-[15rem]')}>
                  <CapabilityDiagram index={i} />
                </span>
                <div className="mt-auto flex items-end justify-between gap-5 pt-10">
                  <div>
                    <h3 className="text-display text-[1.35rem] !leading-[1.15] text-ink">{item.title}</h3>
                    <span className="mt-2.5 block max-w-md text-[1rem] leading-relaxed text-ink">{item.summary}</span>
                  </div>
                  <Arrow aria-hidden="true" className="mb-1.5 h-5 w-5 shrink-0 text-brand transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </div>
              </Link>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

function Shift() {
  const { dict, locale } = useI18n();
  const t = dict.home.shift;
  const c = COPY[locale];
  return (
    <section className={SECTION}>
      <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
        <h2 className={cn(H2, 'lg:col-span-7')}>{t.title}</h2>
        <p className="text-[1.08rem] leading-relaxed text-ink lg:col-span-5">{t.lead}</p>
      </div>
      <div className="mt-10 lg:mt-14">
        <div aria-hidden="true" className="grid grid-cols-[2fr_3fr] gap-2 pb-3 text-[0.98rem] text-ink">
          <span className="ps-4 sm:ps-7">{c.before}</span>
          <span className="ps-4 sm:ps-7">{c.after}</span>
        </div>
        <ul className="space-y-2">
          {t.pairs.slice(0, 6).map((pair, i) => (
            <Reveal as="li" key={pair.problem} delay={i * 50} className="group grid grid-cols-[2fr_3fr] gap-2">
              <span className={cn(TILE, RAISED, 'flex items-center px-4 py-4 text-[1rem] leading-snug text-ink sm:px-7 sm:py-6 sm:text-[1.15rem]')}>{pair.problem}</span>
              <span className={cn(TILE, MINT, 'text-display flex items-center px-4 py-4 text-[1.1rem] !leading-tight transition-colors duration-300 group-hover:bg-ink sm:px-7 sm:py-6 sm:text-[clamp(1.4rem,2.5vw,2rem)]')}>{pair.automated}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Each stage stands taller and brighter than the last: the order is the shape. */
const STAGES = [
  { h: 'lg:h-[13rem]', tone: cn(RAISED, 'text-ink') },
  { h: 'lg:h-[17rem]', tone: cn(FOREST, 'text-ink') },
  { h: 'lg:h-[21rem]', tone: 'bg-[hsl(152_30%_27%)] text-ink' },
  { h: 'lg:h-[25rem]', tone: MINT },
];

function Method() {
  const { dict } = useI18n();
  const t = dict.home.howItWorks;
  return (
    <section className={SECTION}>
      <div className="lg:-mb-20 lg:max-w-[46%]">
        <h2 className={H2}>{t.title}</h2>
        <p className="mt-5 max-w-md text-[1.08rem] leading-relaxed text-ink">{t.subtitle}</p>
      </div>
      <ol className="mt-10 grid gap-2 sm:grid-cols-2 lg:mt-0 lg:grid-cols-4 lg:items-end">
        {t.steps.map((step, i) => (
          <Reveal as="li" key={step.step} delay={i * 90} className={cn(TILE, STAGES[i].tone, STAGES[i].h, 'flex flex-col justify-end p-6 sm:p-7')}>
            <h3 className="text-display text-[clamp(1.5rem,2.2vw,1.9rem)]">{step.title}</h3>
            <p className="mt-2.5 text-[1rem] leading-snug">{step.description}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

function Faq() {
  const { dict } = useI18n();
  const t = dict.home.faqPreview;
  return (
    <section className={SECTION}>
      <h2 className={H2}>{t.title}</h2>
      <dl className="mt-10 space-y-2 lg:mt-14">
        {t.items.map((item, i) => (
          <Reveal key={item.q} className={cn(TILE, i % 2 ? FOREST : RAISED, 'grid gap-x-10 gap-y-4 p-6 sm:p-8 lg:grid-cols-12 lg:p-10')}>
            <dt className="text-display text-balance text-[clamp(1.25rem,2vw,1.6rem)] !leading-[1.2] text-ink lg:col-span-5">{item.q}</dt>
            <dd className="text-[1.05rem] leading-relaxed text-ink lg:col-span-7">{item.a}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

function Writing({ articles }: { articles: ArticleSummary[] }) {
  const { locale } = useI18n();
  const ar = locale === 'ar';
  const t = COPY[locale];
  return (
    <section className={SECTION}>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <h2 className={H2}>{t.writing}</h2>
        <TextLink href="/articles">{t.allArticles}</TextLink>
      </div>
      <ul className="mt-10 grid gap-2 lg:mt-14 lg:grid-cols-2 lg:grid-rows-2">
        {articles.map((article, i) => (
          <Reveal as="li" key={article.slug} delay={i * 70} className={cn(i === 0 && 'lg:row-span-2')}>
            <Link
              href={`/articles/${article.slug}`}
              className={cn(TILE, 'group flex h-full flex-col p-6 transition-colors duration-300 sm:p-8', i === 0 ? 'bg-ink text-ink-inverse hover:bg-brand' : cn(RAISED, 'text-ink hover:bg-[hsl(152_30%_22%)]'))}
            >
              <h3 className={cn('text-display text-balance !leading-[1.14]', i === 0 ? 'text-[clamp(1.45rem,3.1vw,2.6rem)]' : 'text-[clamp(1.25rem,1.9vw,1.5rem)]')}>
                {(ar && article.titleAr) || article.title}
              </h3>
              <p className={cn('mt-4 leading-relaxed', i === 0 ? 'max-w-lg text-[1.08rem]' : 'text-[1rem]')}>{(ar && article.excerptAr) || article.excerpt}</p>
              <p className="mt-auto pt-8 text-[0.92rem]">
                {(ar && article.topicAr) || article.topic}, {article.readingMinutes} {t.minRead}
              </p>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function Closing() {
  const { dict, locale } = useI18n();
  const t = dict.home.cta;
  const Arrow = useArrow();
  return (
    <section className={SECTION}>
      <Reveal className={cn(TILE, MINT, 'p-6 sm:p-10 lg:p-14')}>
        <h2 className="text-display max-w-5xl text-balance text-[clamp(1.7rem,5.6vw,4.75rem)]">{COPY[locale].cta}</h2>
        <div className="mt-10 flex flex-col gap-8 lg:mt-20 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-xl text-[1.1rem] leading-relaxed">{t.subtitle}</p>
          <Link href="/contact" className="inline-flex min-h-[3.5rem] shrink-0 items-center justify-center gap-2 rounded-full bg-[hsl(158_15%_7%)] px-8 text-[1.05rem] font-medium text-ink transition-[background-color,transform] duration-200 hover:bg-[hsl(152_32%_17%)] active:scale-[0.98]">
            {t.primaryCta}
            <Arrow aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
