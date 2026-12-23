'use client';

import { useEffect, useRef } from 'react';
import { useI18n } from '@/lib/i18n/LanguageProvider';

/** One statement, read aloud by the scroll: each word lights up as it passes. */
const COPY = {
  en: ['Your team answers the same questions, copies the same details and chases the same people. Every single day.', 'We build the system that does it for them.'],
  ar: ['يجيب فريقك عن الأسئلة نفسها، وينسخ البيانات نفسها، ويلاحق الأشخاص أنفسهم. كل يوم.', 'نحن نبني النظام الذي يفعل ذلك عنهم.'],
} as const;

export function Statement() {
  const { locale } = useI18n();
  const [problem, answer] = COPY[locale === 'ar' ? 'ar' : 'en'];
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>('[data-word]'));
    let frame = 0;
    const paint = () => {
      frame = 0;
      const box = el.getBoundingClientRect(), view = window.innerHeight;
      const p = (view * 0.86 - box.top) / (view * 0.42 + box.height * 0.55);
      words.forEach((word, i) => {
        const lit = Math.min(1, Math.max(0, p * (words.length + 5) - i) / 5);
        word.style.opacity = (0.2 + lit * 0.8).toFixed(3);
      });
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(paint); };
    paint();
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
      words.forEach((word) => { word.style.opacity = ''; });
    };
  }, [locale]);

  const split = (text: string) => text.split(' ').map((word, i) => <span key={i}><span data-word>{word}</span>{' '}</span>);

  return (
    <section data-visual-state="8" className="relative overflow-hidden">
      <div className="container-page relative z-10 flex min-h-[105svh] items-center justify-center py-24">
        <p ref={ref} data-clear className="text-display max-w-4xl text-balance text-center text-[clamp(1.6rem,3.7vw,3.1rem)] !leading-[1.22] text-ink rtl:!leading-[1.5]">
          {split(problem)}
          <span className="mt-[0.5em] block text-balance text-brand">{split(answer)}</span>
        </p>
      </div>
    </section>
  );
}
