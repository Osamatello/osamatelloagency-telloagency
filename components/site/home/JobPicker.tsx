'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowUp, Check } from 'lucide-react';
import { useI18n } from '@/lib/i18n/LanguageProvider';
import { localePath } from '@/lib/i18n/paths';

/**
 * "What should run on its own?": pick a job and see the steps an automation
 * would take, or type your own and carry it to the contact form. The typed text
 * travels in session storage, never in the address.
 */
export const JOB_IDEA_KEY = 'job-idea';

const COPY = {
  en: {
    ask: 'What should run on its own?',
    placeholder: 'Describe a job your team repeats',
    send: 'Send this job to DAMASAVERO',
    steps: 'How it would run',
    jobs: [
      { name: 'Answer calls', steps: ['The phone rings after hours', 'An AI voice agent answers', 'The caller gets an answer or a callback time', 'You get a summary of the call'] },
      { name: 'Book appointments', steps: ['A customer asks for a time', 'Free slots are read from your calendar', 'The customer picks one', 'Confirmation and reminder go out'] },
      { name: 'Follow up leads', steps: ['A new enquiry comes in', 'It gets a reply within moments', 'Details are saved in your CRM', 'Quiet leads get a polite reminder'] },
      { name: 'Send reports', steps: ['Numbers are pulled from your tools', 'They are checked and combined', 'A short summary is written', 'It lands in your inbox on Monday'] },
    ],
  },
  ar: {
    ask: 'ما الذي تريده أن يعمل وحده؟',
    placeholder: 'صِف مهمة يكررها فريقك',
    send: 'أرسل هذه المهمة إلى DAMASAVERO',
    steps: 'كيف ستعمل',
    jobs: [
      { name: 'الرد على المكالمات', steps: ['يرن الهاتف بعد الدوام', 'يرد وكيل صوتي بالذكاء الاصطناعي', 'يحصل المتصل على جواب أو موعد اتصال', 'يصلك ملخص المكالمة'] },
      { name: 'حجز المواعيد', steps: ['يطلب العميل موعدًا', 'تُقرأ الأوقات المتاحة من تقويمك', 'يختار العميل الوقت', 'يُرسل التأكيد والتذكير'] },
      { name: 'متابعة العملاء', steps: ['يصل استفسار جديد', 'يحصل على رد خلال لحظات', 'تُحفظ بياناته في CRM', 'يصل تذكير لطيف لمن لم يرد'] },
      { name: 'إرسال التقارير', steps: ['تُسحب الأرقام من أدواتك', 'تُراجَع وتُجمع', 'يُكتب ملخص قصير', 'يصل إلى بريدك صباح الاثنين'] },
    ],
  },
} as const;

export function JobPicker() {
  const { locale } = useI18n();
  const t = COPY[locale === 'ar' ? 'ar' : 'en'];
  const router = useRouter();
  const [job, setJob] = useState(0);
  const [idea, setIdea] = useState('');
  const [done, setDone] = useState(0);
  const total = t.jobs[job].steps.length;

  // Tick the steps off one by one each time a job is chosen.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setDone(total); return; }
    setDone(0);
    const timers = Array.from({ length: total }, (_, i) => setTimeout(() => setDone(i + 1), 650 + i * 620));
    return () => timers.forEach(clearTimeout);
  }, [job, total]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = idea.trim() || t.jobs[job].name;
    try { sessionStorage.setItem(JOB_IDEA_KEY, text); } catch {}
    router.push(localePath('/contact', locale));
  };

  return (
    <div>
      <form onSubmit={submit}>
        <label htmlFor="job-idea" className="block text-[1.02rem] font-medium text-ink">{t.ask}</label>
        <div className="mt-3 flex items-center gap-2 rounded-full bg-[hsl(158_12%_13%)] p-1.5 ps-5 ring-1 ring-line-strong transition-shadow focus-within:ring-2 focus-within:ring-brand">
          <input
            id="job-idea"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            maxLength={300}
            autoComplete="off"
            placeholder={t.placeholder}
            className="min-w-0 flex-1 bg-transparent py-2 text-[1rem] text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button type="submit" aria-label={t.send} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-[hsl(var(--brand-foreground))] transition-[background-color,transform] hover:bg-brand-strong active:scale-95">
            <ArrowUp className="h-5 w-5" />
          </button>
        </div>
      </form>

      <div className="mt-3 flex flex-wrap gap-2">
        {t.jobs.map((item, i) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={i === job}
            onClick={() => setJob(i)}
            className={`min-h-[2.4rem] rounded-full px-4 text-[0.9rem] font-medium transition-[background-color,color,transform] duration-200 active:scale-[0.97] ${
              i === job ? 'bg-ink text-ink-inverse' : 'bg-[hsl(158_12%_15%)] text-ink hover:bg-[hsl(152_28%_22%)]'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <ol aria-label={t.steps} className="mt-5 space-y-2.5">
        {t.jobs[job].steps.map((step, i) => (
          <li key={step} className={`flex items-center gap-3 text-[0.96rem] transition-colors duration-300 ${i < done ? 'text-ink' : 'text-ink-muted'}`}>
            <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${i < done ? 'bg-brand text-[hsl(var(--brand-foreground))]' : i === done ? 'job-wait bg-[hsl(152_28%_24%)]' : 'bg-[hsl(158_11%_20%)]'}`}>
              {i < done ? <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3.5} /> : null}
            </span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}
