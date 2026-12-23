'use client';

import Link from '@/components/site/LocaleLink';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n/LanguageProvider';
import { useInView } from '@/lib/useInView';
import { cn } from '@/lib/utils';
import { SectionHead } from './SectionHead';

import { CapabilityDiagram } from './CapabilityDiagram';

/** Tilts a panel toward the cursor and moves its light with it. */
const tilt = (e: React.PointerEvent<HTMLElement>) => {
  if (e.pointerType === 'touch') return;
  const el = e.currentTarget, r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  el.style.setProperty('--tilt-y', `${(x - 0.5) * 9}deg`);
  el.style.setProperty('--tilt-x', `${(0.5 - y) * 9}deg`);
  el.style.setProperty('--glow-x', `${x * 100}%`);
  el.style.setProperty('--glow-y', `${y * 100}%`);
};
const level = (e: React.PointerEvent<HTMLElement>) => {
  e.currentTarget.style.setProperty('--tilt-x', '0deg');
  e.currentTarget.style.setProperty('--tilt-y', '0deg');
};

/** Spatial capability field: six persistent points aligned into three paired rows. */
export function Capabilities() {
  const { dict, dir } = useI18n();
  const t = dict.home.capabilities;
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const { ref, inView } = useInView<HTMLOListElement>();

  return (
    <section className="relative overflow-hidden">
      <div className="container-page relative z-10 border-t border-line pt-14 pb-5 sm:pt-16 sm:pb-6 lg:pt-20 lg:pb-8">
        <SectionHead label={t.eyebrow} title={t.title} />

        <ol
          ref={ref}
          className="mt-10 grid gap-x-16 gap-y-10 sm:mt-12 sm:grid-cols-2 sm:gap-y-12 lg:gap-x-24 lg:gap-y-14"
        >
          {t.items.map((item, index) => (
            <li
              key={item.index}
              className={cn('reveal-up min-w-0', inView && 'is-in')}
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <Link
                href={item.href}
                onPointerMove={tilt}
                onPointerLeave={level}
                className="tilt-panel group block h-full border-t border-line p-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="diagram-draw mb-5 max-w-[14rem]" style={{ transitionDelay: `${250 + index * 110}ms` }}>
                      <CapabilityDiagram index={index} />
                    </div>
                    <h3 className="text-[clamp(1.05rem,2vw,1.3rem)] font-medium leading-tight text-ink transition-colors duration-300 group-hover:text-brand rtl:leading-[1.35]">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-md text-[0.98rem] leading-relaxed text-ink-muted">
                      {item.summary}
                    </p>
                  </div>
                  <Arrow className="mt-0.5 h-4 w-4 shrink-0 text-ink-faint transition-[color,transform] duration-300 group-hover:translate-x-1 group-hover:text-brand rtl:group-hover:-translate-x-1" />
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
