'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from '@/components/site/LocaleLink';
import { useI18n } from '@/lib/i18n/LanguageProvider';

/**
 * "Hand over your ____": the last word of the headline is built out of the 3D
 * blocks and rebuilt as another word every few seconds, or when one is picked.
 * SystemField reads the words, font and position from the `[data-block-word]`
 * line. That line holds real text until the blocks take over, so the headline
 * is complete without WebGL or script.
 *
 * On the first visit of a session it opens with a job running by itself: a
 * message comes in, a slot is found, it is booked, and the blocks land as the
 * headline. Skippable, and any scroll skips it.
 */

/** Runs while the page is parsed, so the headline never flashes before the job. */
export const JOB_GATE = `(function(){try{var d=document.documentElement;if(sessionStorage.getItem('job-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches||scrollY>40)return;d.dataset.job='run';setTimeout(function(){if(d.dataset.job==='run'&&d.dataset.field!=='on')delete d.dataset.job},4000)}catch(e){}})()`;

const JOB = [
  { scene: 'message', ms: 2900 },
  { scene: 'calendar', ms: 1900 },
  { scene: 'check', ms: 2100 },
];

const COPY = {
  en: {
    lead: 'Hand over your',
    full: 'Hand over your calls, bookings, leads and follow-ups to AI automation',
    intro:
      'We build AI voice agents, booking systems and CRM automation that take the repeat work off your team. Based in Dubai, working worldwide. You keep the tools you already use.',
    primary: 'Book a free consultation',
    secondary: 'See our work',
    pick: 'What should run on its own?',
    skip: 'Skip',
    job: ['“Hi, can I book Saturday at 4?”', 'Saturday at 4 is free.', 'Booked, confirmed and saved.\nNobody typed a thing.'],
    items: [
      { word: 'calls', does: 'An AI voice agent answers day and night, and passes on the ones that need you.' },
      { word: 'bookings', does: 'Customers pick a free time themselves and it lands in your calendar.' },
      { word: 'leads', does: 'Every enquiry gets a reply, is qualified and is saved in your CRM.' },
      { word: 'follow-ups', does: 'Reminders and next steps go out on time, without anyone remembering.' },
    ],
  },
  ar: {
    lead: 'سلّمنا',
    full: 'سلّمنا مكالماتك وحجوزاتك واستفساراتك ومتابعاتك، ودع أتمتة الذكاء الاصطناعي تتولاها',
    intro:
      'نبني وكلاء صوت بالذكاء الاصطناعي وأنظمة حجز وأتمتة CRM تزيح العمل المتكرر عن فريقك. مقرنا دبي ونعمل حول العالم، وتبقى أدواتك الحالية كما هي.',
    primary: 'احجز استشارة مجانية',
    secondary: 'شاهد أعمالنا',
    pick: 'ما الذي تريده أن يعمل وحده؟',
    skip: 'تخطٍّ',
    job: ['«مرحبًا، هل يمكنني الحجز يوم السبت الساعة 4؟»', 'السبت الساعة 4 متاح.', 'تم الحجز والتأكيد والحفظ،\nولم يكتب أحد شيئًا.'],
    items: [
      { word: 'مكالماتك', does: 'وكيل صوتي يرد ليلًا ونهارًا، ويحوّل إليك ما يحتاجك فقط.' },
      { word: 'حجوزاتك', does: 'يختار العميل الوقت المتاح بنفسه، فيظهر الموعد في تقويمك.' },
      { word: 'استفساراتك', does: 'كل استفسار يحصل على رد ويُؤهَّل ويُحفظ في نظام CRM.' },
      { word: 'متابعاتك', does: 'التذكيرات والخطوات التالية تصل في وقتها دون أن يتذكرها أحد.' },
    ],
  },
} as const;

const HOLD = 4200;

export function HomeHero() {
  const { locale, dir } = useI18n();
  const t = COPY[locale === 'ar' ? 'ar' : 'en'];
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const [active, setActive] = useState(0);
  // The rotation runs until the visitor chooses a word, then stays on theirs.
  const [auto, setAuto] = useState(true);
  const root = useRef<HTMLElement>(null);
  // Step of the opening job, or null when the headline is showing.
  const [step, setStep] = useState<number | null>(null);
  const finish = useRef<() => void>(() => {});

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.job !== 'run') return;
    let timer: ReturnType<typeof setTimeout>, over = false;
    const end = () => {
      if (over) return;
      over = true;
      clearTimeout(timer);
      delete html.dataset.job;
      try { sessionStorage.setItem('job-seen', '1'); } catch {}
      setStep(null);
      window.dispatchEvent(new CustomEvent('block-scene', { detail: null }));
    };
    const play = (i: number) => {
      if (over) return;
      if (i === JOB.length) { end(); return; }
      setStep(i);
      window.dispatchEvent(new CustomEvent('block-scene', { detail: JOB[i].scene }));
      timer = setTimeout(() => play(i + 1), JOB[i].ms);
    };
    const begin = () => { clearTimeout(timer); play(0); };
    const onScroll = () => { if (window.scrollY > 40) end(); };
    finish.current = end;
    if (html.dataset.field === 'on') begin();
    else {
      window.addEventListener('field-ready', begin, { once: true });
      // No blocks, no job: go straight to the headline.
      timer = setTimeout(end, 3500);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      over = true;
      clearTimeout(timer);
      window.removeEventListener('field-ready', begin);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('block-word', { detail: active }));
  }, [active]);

  useEffect(() => {
    if (!auto || step !== null || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      const el = root.current;
      if (document.hidden || !el || el.getBoundingClientRect().bottom < window.innerHeight * 0.45) return;
      setActive((i) => (i + 1) % t.items.length);
    }, HOLD);
    return () => clearInterval(id);
  }, [auto, step, t.items.length]);

  const choose = (i: number) => { setAuto(false); setActive(i); };

  return (
    <section ref={root} id="home-page" data-visual-state="0" className="relative isolate -mt-16 overflow-hidden bg-transparent text-ink lg:-mt-[72px]">
      {step !== null ? (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex h-[100svh] flex-col items-center justify-end px-6 pb-[9svh] text-center">
          <p key={step} data-clear="job" role="status" className="job-line text-display flex min-h-[2.4em] max-w-4xl items-center whitespace-pre-line text-balance text-[clamp(1.45rem,3.2vw,2.6rem)] !leading-[1.15] text-ink">
            {t.job[step]}
          </p>
          <div className="mt-6 flex items-center gap-5">
            <div aria-hidden="true" className="flex gap-1.5">
              {JOB.map((item, i) => (
                <span key={item.scene} className="h-1.5 w-12 overflow-hidden rounded-full bg-[hsl(158_11%_22%)]">
                  {i <= step ? (
                    <span className="hero-bar block h-full origin-left rounded-full bg-brand rtl:origin-right" style={{ animationDuration: i === step ? `${item.ms}ms` : '1ms' }} />
                  ) : null}
                </span>
              ))}
            </div>
            <button type="button" onClick={() => finish.current()} className="pointer-events-auto min-h-[2.75rem] px-3 text-[0.98rem] font-medium text-ink underline-offset-4 hover:text-brand hover:underline">
              {t.skip}
            </button>
          </div>
        </div>
      ) : null}

      <div className="job-hide container-page relative z-10 flex min-h-[100svh] flex-col pb-8 pt-28 sm:pb-10 lg:pt-32">
        <h1 className="flex flex-1 flex-col">
          <span className="sr-only">{t.full}</span>
          <span aria-hidden="true" className="flex flex-1 flex-col">
            <span data-clear="hero" className="hero-line text-display block w-fit text-[clamp(2.4rem,6.6vw,min(6rem,11svh))] text-ink">
              {t.lead}
            </span>
            <span
              data-block-word={JSON.stringify(t.items.map((item) => item.word))}
              className="hero-word text-display my-2 flex min-h-[26svh] flex-1 items-center whitespace-nowrap text-[14.4vw] text-ink sm:text-[min(14.6vw,31svh,13.2rem)] rtl:text-[17vw] sm:rtl:text-[min(16vw,30svh,14rem)]"
            >
              {t.items[active].word}
            </span>
          </span>
        </h1>

        <div className="grid gap-x-16 gap-y-9 pt-4 lg:grid-cols-12 lg:items-end">
          <div data-clear="hero" className="hero-in lg:col-span-5" style={{ animationDelay: '260ms' }}>
            <p className="max-w-xl text-[1.05rem] leading-relaxed text-ink">{t.intro}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-primary text-[0.95rem]">
                {t.primary}
                <Arrow aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link href="/work" className="btn-outline text-[0.95rem]">{t.secondary}</Link>
            </div>
          </div>

          <div data-clear="hero" className="hero-in max-lg:order-first lg:col-span-6 lg:col-start-7" style={{ animationDelay: '380ms' }}>
            <div role="group" aria-label={t.pick} className="flex flex-wrap gap-2">
              {t.items.map((item, i) => (
                <button
                  key={item.word}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => choose(i)}
                  className={`relative min-h-[2.75rem] overflow-hidden rounded-full px-5 text-[1rem] font-medium transition-[background-color,color,transform] duration-300 active:scale-[0.96] ${
                    i === active ? 'bg-ink text-ink-inverse' : 'bg-[hsl(158_12%_14%)] text-ink hover:bg-[hsl(152_30%_22%)]'
                  }`}
                >
                  {i === active && auto ? (
                    <span aria-hidden="true" className="hero-timer absolute inset-0 origin-left bg-brand rtl:origin-right" style={{ animationDuration: `${HOLD}ms` }} />
                  ) : null}
                  <span className="relative">{item.word}</span>
                </button>
              ))}
            </div>
            <div className="mt-5 grid">
              {/* All four sit in one cell, so the row never changes height. */}
              {t.items.map((item, i) => (
                <p
                  key={item.word}
                  aria-hidden={i !== active}
                  className={`col-start-1 row-start-1 max-w-xl text-[1.05rem] leading-relaxed text-ink transition-[opacity,transform,visibility] ${
                    i === active ? 'visible translate-y-0 opacity-100 delay-150 duration-500' : 'invisible -translate-y-2 opacity-0 duration-150'
                  }`}
                >
                  {item.does}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
