'use client';

import Link from '@/components/site/LocaleLink';
import { useState } from 'react';
import { useI18n } from '@/lib/i18n/LanguageProvider';
import { cn } from '@/lib/utils';
import { SystemField } from './SystemField';
import { Choreography } from './Choreography';
import { ClientWork, type HomeWork } from './ClientWork';
import { JobPicker } from './JobPicker';
import { Statement } from './Statement';
import { IntegrationRail } from './IntegrationRail';
import { Capabilities } from './Capabilities';
import { ProblemShift } from './ProblemShift';
import { BeforeAfterAutomation } from './BeforeAfterAutomation';
import { RecentWriting } from './RecentWriting';
import type { ArticleSummary } from '@/components/site/ArticlesIndexView';
import { useInView } from '@/lib/useInView';
import { ArrowRight, ArrowLeft } from 'lucide-react';

export function HomeView({ recent, work }: { recent: ArticleSummary[]; work: HomeWork[] }) {
  const { dict, dir } = useI18n();
  const home = dict.home;
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const stats = [
    { value: home.hero.stat1Value, label: home.hero.stat1Label },
    { value: home.hero.stat2Value, label: home.hero.stat2Label },
    { value: home.hero.stat3Value, label: home.hero.stat3Label },
  ];

  const titleLines = home.hero.title.split('\n');

  const rd = (ms: number) => ({ animationDelay: `${ms}ms` });

  // The homepage FAQ, restated for search and answer engines.
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: home.faqPreview.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SystemField />
      <Choreography />
      <section id="home-page" data-visual-state="0" className="relative isolate -mt-16 flex min-h-0 items-center overflow-hidden bg-transparent text-ink sm:min-h-[100svh] lg:-mt-[72px]">
        <div className="container-page relative z-10 w-full pb-6 pt-[43svh] sm:translate-y-0 sm:pb-[clamp(1.75rem,6.6svh,3.5rem)] sm:pt-[clamp(4.5rem,12.2svh,7.5rem)]">
          <span data-clear="hero" className={'eyebrow hero-in'} style={rd(60)}>
            {home.hero.eyebrow}
          </span>

          <h1 data-clear="hero" className="text-display w-fit mt-[clamp(1rem,3.1svh,1.75rem)] text-ink text-[clamp(2.35rem,5.6vw,min(4.5rem,9.2svh))]">
            {titleLines.map((line, i) => (
              <span key={i} className={'hero-line block'} style={rd(180 + i * 90)}>
                <span>{line}</span>
              </span>
            ))}
            <span className={'hero-line block'} style={rd(180 + titleLines.length * 90)}>
              <span className="text-brand">{home.hero.titleAccent}</span>
            </span>
          </h1>

          <div className="mt-12 grid gap-x-8 gap-y-12 lg:mt-[clamp(1.75rem,6.6svh,4rem)] lg:grid-cols-12">
            {home.hero.subtitle ? (
              <p data-clear="hero" className={'hero-in self-end text-[0.98rem] leading-relaxed text-ink-muted lg:col-span-4'} style={rd(560)}>
                {home.hero.subtitle}
              </p>
            ) : null}

            <div data-clear="hero" className={'hero-in lg:col-span-5 lg:col-start-8'} style={rd(680)}>
              <JobPicker />
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-9 border-t border-line pt-6 sm:mt-[clamp(1.4rem,5svh,3rem)] sm:pt-[clamp(1rem,3.2svh,2rem)] lg:flex-row lg:items-center lg:justify-between">
            <div data-clear="hero" className={'hero-in flex flex-col gap-3 sm:flex-row'} style={rd(820)}>
              <Link href="/contact" className="btn-primary">
                {home.hero.primaryCta}
                <Arrow className="h-4 w-4" />
              </Link>
              <Link href="/services" className="btn-outline">
                {home.hero.secondaryCta}
              </Link>
            </div>

            <dl data-clear="hero" className={'hero-in flex flex-wrap gap-x-9 gap-y-4'} style={rd(900)}>
              {stats.map((s) => (
                <div key={s.label} className="flex items-baseline gap-2.5">
                  <dt className="text-display text-2xl text-brand">{s.value}</dt>
                  <dd className="max-w-[9rem] text-xs font-medium leading-tight text-ink-faint">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <div id="home-content" className="relative bg-transparent text-ink">
        <section data-visual-state="1" className="relative overflow-hidden">
          <div className="container-page relative z-10 pb-14 pt-4 sm:py-18 lg:py-20 lg:pt-12">
            <IntegrationRail />
          </div>
        </section>

        <Statement />

        <div data-visual-state="2" className="relative">
          <Capabilities />
        </div>

        <section data-visual-state="3" className="relative overflow-hidden">
          <div className="container-page relative z-10 border-t border-line pt-14 pb-0 sm:pt-18 sm:pb-1 lg:pt-20 lg:pb-2">
            <ProblemShift />
          </div>
        </section>

        <div data-visual-state="4" className="relative">
          <BeforeAfterAutomation />
        </div>

        <section className="relative overflow-hidden">
          <div className="container-page relative z-10 border-t border-line py-14 sm:py-18 lg:py-24">
            <ClientWork work={work} />
          </div>
        </section>

        <section data-visual-state="6" className="relative overflow-hidden">
          <div className="container-page relative z-10 border-t border-line py-14 sm:py-18 lg:py-20">
            <HomeFaq />
          </div>
        </section>

        <section className="relative overflow-hidden">
          <div className="container-page relative z-10 border-t border-line py-14 sm:py-18 lg:py-20">
            <RecentWriting articles={recent} />
          </div>
        </section>

        {/* The blocks rebuild the mark in the space above the closing line. */}
        <section data-visual-state="7" className="relative overflow-hidden">
          <div className="container-page relative z-10 border-t border-line pb-14 pt-[48svh] sm:pb-18 lg:pb-20 lg:pt-[56svh]">
            <HomeCta />
          </div>
        </section>
      </div>
    </>
  );
}

function HomeFaq() {
  const { dict } = useI18n();
  const t = dict.home.faqPreview;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <div>
      <div data-fx="rise" data-clear className="w-fit max-w-2xl">
        <span className="eyebrow">{t.eyebrow}</span>
        <h2 className="text-display mt-5 text-[clamp(1.6rem,3.2vw,2.4rem)] text-ink">{t.title}</h2>
      </div>
      <dl data-clear className="mt-8 border-t border-line sm:mt-10">
        {t.items.map((item, index) => {
          const open = openIndex === index;
          const answerId = `home-faq-answer-${index}`;
          return (
            <div
              key={item.q}
              data-fx="wave"
              className={cn('border-b py-1 transition-colors duration-500', open ? 'border-[hsl(var(--brand)/0.38)]' : 'border-line')}
            >
              <dt>
                <button type="button" onClick={() => setOpenIndex(open ? null : index)} aria-expanded={open} aria-controls={answerId} className="group flex min-h-16 w-full items-center justify-between gap-6 py-4 text-start focus-visible:outline-none">
                  <span className={cn('text-display text-[clamp(1rem,2vw,1.2rem)] transition-[color,transform] duration-500', open ? 'translate-x-1 text-brand rtl:-translate-x-1' : 'text-ink group-hover:text-brand')}>
                    {item.q}
                  </span>
                  <span aria-hidden="true" className={cn('h-5 w-5 shrink-0 transition-[color,transform] duration-500', open ? 'rotate-45 text-brand' : 'text-ink-muted group-hover:text-brand')}>
                    <svg viewBox="0 0 20 20" fill="none" className="h-full w-full">
                      <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
              </dt>
              <dd id={answerId} aria-hidden={!open} className={cn('grid max-w-2xl transition-[grid-template-rows,opacity] duration-500 ease-out', open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
                <div className="overflow-hidden">
                  <p className="pb-5 pe-10 text-sm leading-relaxed text-ink-muted transition-transform duration-500 ease-out" style={{ transform: open ? 'translateY(0)' : 'translateY(-0.45rem)' }}>
                    {item.a}
                  </p>
                </div>
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

function HomeCta() {
  const { dict, dir } = useI18n();
  const t = dict.home.cta;
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    // Statement on one side, the actual next step on the other, split by a rule
    // that runs the full width — the section now occupies the whole measure.
    <div ref={ref} className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-x-16">
      <div data-fx="scatter" data-clear className="w-fit lg:col-span-6">
        <span className={cn('eyebrow reveal-up', inView && 'is-in')}>{t.eyebrow}</span>
        <h2
          className={`text-display reveal-up mt-6 whitespace-pre-line text-[clamp(1.9rem,4.4vw,3.25rem)] text-ink ${inView ? 'is-in' : ''}`}
          style={{ transitionDelay: '80ms' }}
        >
          {t.title}
        </h2>
      </div>

      <div data-fx="order" data-clear className="lg:col-span-5 lg:col-start-8 lg:mt-[5.5rem]">
        {t.subtitle ? (
          <p
            className={cn('reveal-up border-t border-line pt-6 text-base leading-relaxed text-ink-muted', inView && 'is-in')}
            style={{ transitionDelay: '160ms' }}
          >
            {t.subtitle}
          </p>
        ) : null}
        <div
          className={cn('reveal-up mt-8 flex flex-col gap-3 sm:flex-row lg:mt-10', inView && 'is-in')}
          style={{ transitionDelay: '240ms' }}
        >
          <Link href="/contact" className="btn-primary">
            {t.primaryCta}
            <Arrow className="h-4 w-4" />
          </Link>
          {t.secondaryCta ? <Link href="/services" className="btn-outline">{t.secondaryCta}</Link> : null}
        </div>
      </div>
    </div>
  );
}
