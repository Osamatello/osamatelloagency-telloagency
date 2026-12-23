'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from '@/components/site/LocaleLink';
import { useI18n } from '@/lib/i18n/LanguageProvider';
import { CapabilityScreen } from './CapabilityScreen';
import { SectionHead } from './SectionHead';

const HOLD = 5200;
const COPY = { en: 'Learn more', ar: 'اعرف المزيد' } as const;

/**
 * Seven capabilities as a list beside a working screen. The list plays through
 * on its own while it is on screen; choosing one stops it there.
 */
export function Capabilities() {
  const { dict, dir, locale } = useI18n();
  const t = dict.home.capabilities;
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false);
  const chosen = useRef(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.innerWidth < 1024) return;
    const io = new IntersectionObserver(([entry]) => setAuto(entry.isIntersecting && !chosen.current), { threshold: 0.45 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => setActive((i) => (i + 1) % t.items.length), HOLD);
    return () => clearTimeout(id);
  }, [auto, active, t.items.length]);

  const choose = (i: number) => { chosen.current = true; setAuto(false); setActive(i); };

  return (
    <section className="relative overflow-hidden">
      <div className="container-page relative z-10 border-t border-line pb-14 pt-14 sm:pt-16 lg:pb-20 lg:pt-20">
        <SectionHead label={t.eyebrow} title={t.title} />

        <div ref={root} className="mt-10 grid gap-x-12 gap-y-6 sm:mt-12 lg:min-h-[33rem] lg:grid-cols-12">
          <ul data-fx="tower" data-clear className="lg:col-span-5">
            {t.items.map((item, i) => {
              const open = i === active;
              return (
                <li key={item.index} className="border-b border-line">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`capability-${i}`}
                      onClick={() => choose(i)}
                      className={`text-display flex min-h-[3.6rem] w-full items-center py-3 text-start text-[clamp(1.08rem,1.6vw,1.32rem)] !leading-[1.2] transition-colors duration-300 ${open ? 'text-ink' : 'text-ink-muted hover:text-ink'}`}
                    >
                      {item.title}
                    </button>
                  </h3>
                  <div id={`capability-${i}`} aria-hidden={!open} className={`grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-out ${open ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'}`}>
                    <div className="overflow-hidden">
                      <p className="max-w-md text-[1rem] leading-relaxed text-ink">{item.summary}</p>
                      <Link href={item.href} className="group mt-2 inline-flex min-h-[2.75rem] items-center gap-2 text-[0.95rem] font-medium text-brand hover:text-brand-strong">
                        {COPY[locale === 'ar' ? 'ar' : 'en']}
                        <Arrow aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                      </Link>
                      {/* On a phone the screen opens under its own item. */}
                      {open ? <div className="mb-5 mt-2 h-[29.5rem] lg:hidden"><CapabilityScreen index={i} /></div> : <div className="h-4" />}
                      <span aria-hidden="true" className="hidden h-[2px] w-full overflow-hidden lg:block">
                        {open && auto ? <span key={active} className="cap-timer block h-full origin-left bg-brand rtl:origin-right" style={{ animationDuration: `${HOLD}ms` }} /> : null}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <div data-fx="tower" data-clear className="hidden lg:col-span-7 lg:block lg:h-[33rem]">
            <CapabilityScreen key={active} index={active} />
          </div>
        </div>
      </div>
    </section>
  );
}
