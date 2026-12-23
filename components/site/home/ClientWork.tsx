'use client';

import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from '@/components/site/LocaleLink';
import { useI18n } from '@/lib/i18n/LanguageProvider';
import { SectionHead } from './SectionHead';

export type HomeWork = {
  slug: string;
  client: string;
  image: string;
} & Record<'en' | 'ar', { industry: string; title: string; imageAlt: string; built: string[] }>;

const COPY = {
  en: { eyebrow: 'Client work', title: 'Live today, for real businesses.', read: 'Read the case study', all: 'All work' },
  ar: { eyebrow: 'أعمال العملاء', title: 'تعمل اليوم لدى شركات حقيقية.', read: 'اقرأ دراسة الحالة', all: 'كل الأعمال' },
} as const;

/** The two client projects, as proof between the promise and the questions. */
export function ClientWork({ work }: { work: HomeWork[] }) {
  const { locale, dir } = useI18n();
  const t = COPY[locale === 'ar' ? 'ar' : 'en'];
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead label={t.eyebrow} title={t.title} />
        <Link href="/work" data-clear className="group inline-flex min-h-[2.75rem] items-center gap-2 text-[0.95rem] text-ink transition-colors hover:text-brand">
          {t.all}
          <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
        </Link>
      </div>
      <ul className="mt-10 grid gap-x-8 gap-y-14 sm:mt-14 lg:grid-cols-2">
        {work.map((item, i) => {
          const copy = item[locale === 'ar' ? 'ar' : 'en'];
          return (
            <li key={item.slug} data-fx={i % 2 ? 'swing-end' : 'swing-start'} data-clear className={i % 2 ? 'lg:mt-24' : undefined}>
              <Link href={`/work/${item.slug}`} className="group block">
                <span className="block overflow-hidden rounded-[10px] ring-1 ring-line">
                  <Image
                    src={item.image}
                    alt={copy.imageAlt}
                    width={1440}
                    height={900}
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </span>
                <span className="mt-5 block text-[0.95rem] text-ink-muted">
                  <bdi>{item.client}</bdi>
                </span>
                <h3 className="text-display mt-2 text-balance text-[clamp(1.3rem,2.1vw,1.75rem)] !leading-[1.18] text-ink transition-colors duration-300 group-hover:text-brand rtl:!leading-[1.4]">
                  {copy.title}
                </h3>
                <span className="mt-4 flex flex-wrap gap-2">
                  {copy.built.map((line) => (
                    <span key={line} className="rounded-full bg-[hsl(152_28%_17%)] px-3.5 py-1.5 text-[0.86rem] text-ink">{line}</span>
                  ))}
                </span>
                <span className="mt-5 inline-flex items-center gap-2 text-[0.95rem] font-medium text-brand">
                  {t.read}
                  <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
