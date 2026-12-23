'use client';

import { useEffect, useRef, useState } from 'react';
import { CalendarCheck, Contact, Bell, RotateCcw } from 'lucide-react';
import { useI18n } from '@/lib/i18n/LanguageProvider';

const cn = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(' ');

/**
 * The homepage's one interactive piece: choose a business, answer as the
 * customer, and watch the enquiry become a booking, a contact and an alert.
 * Everything runs in the browser; nothing is sent anywhere.
 */
const COPY = {
  en: {
    title: 'Try it as a customer',
    note: 'A working example. Nothing is sent.',
    business: 'Type of business',
    pick: 'Choose a reply',
    again: 'Start again',
    waiting: 'Waiting for your reply',
    calendar: 'Calendar',
    contact: 'Contact saved',
    team: 'Team alert',
    scenarios: [
      {
        name: 'Barbershop',
        ask: 'Hi, can I get a skin fade tomorrow?',
        reply: 'Yes. These times are free tomorrow:',
        options: ['11:30', '14:00', '17:15'],
        confirm: (o: string) => `Done, you are booked for ${o} tomorrow.`,
        calendar: (o: string) => `Skin fade, tomorrow ${o}`,
        contact: 'New customer, came from WhatsApp',
        team: 'No reply needed from the barber',
      },
      {
        name: 'Clinic',
        ask: 'How much is teeth whitening?',
        reply: 'The dentist confirms the price at a check-up. When suits you?',
        options: ['Sunday morning', 'Monday evening', 'Call me first'],
        confirm: (o: string) =>
          o === 'Call me first' ? 'Of course. Reception will call you today.' : `Thank you. ${o} is held for you.`,
        calendar: (o: string) => (o === 'Call me first' ? 'Call back, today' : `Whitening check-up, ${o}`),
        contact: 'New patient, asked about whitening',
        team: 'Reception sees the full conversation',
      },
      {
        name: 'Real estate',
        ask: 'Is the two-bedroom flat still available?',
        reply: 'It is. Are you looking to rent or to buy?',
        options: ['Rent', 'Buy', 'Just looking'],
        confirm: (o: string) =>
          o === 'Just looking' ? 'No problem. I will send you similar flats.' : 'Great. An agent will arrange a viewing with you.',
        calendar: (o: string) => (o === 'Just looking' ? 'Follow up in three days' : 'Arrange a viewing, today'),
        contact: (o: string) => `New lead, interest: ${o.toLowerCase()}`,
        team: 'Sent to the right agent',
      },
    ],
  },
  ar: {
    title: 'جرّبه كأنك العميل',
    note: 'مثال يعمل فعلًا، ولا يُرسَل أي شيء.',
    business: 'نوع النشاط',
    pick: 'اختر ردًا',
    again: 'ابدأ من جديد',
    waiting: 'بانتظار ردّك',
    calendar: 'التقويم',
    contact: 'حُفظت جهة الاتصال',
    team: 'تنبيه الفريق',
    scenarios: [
      {
        name: 'صالون حلاقة',
        ask: 'مرحبًا، هل يمكنني حجز حلاقة غدًا؟',
        reply: 'نعم، هذه الأوقات متاحة غدًا:',
        options: ['11:30', '14:00', '17:15'],
        confirm: (o: string) => `تم، حجزك غدًا الساعة ${o}.`,
        calendar: (o: string) => `حلاقة، غدًا ${o}`,
        contact: 'عميل جديد من واتساب',
        team: 'لا حاجة إلى رد من الحلاق',
      },
      {
        name: 'عيادة',
        ask: 'كم سعر تبييض الأسنان؟',
        reply: 'يؤكد الطبيب السعر عند الفحص. متى يناسبك؟',
        options: ['صباح الأحد', 'مساء الاثنين', 'اتصلوا بي أولًا'],
        confirm: (o: string) =>
          o === 'اتصلوا بي أولًا' ? 'بالتأكيد، سيتصل بك الاستقبال اليوم.' : `شكرًا، حجزنا لك ${o}.`,
        calendar: (o: string) => (o === 'اتصلوا بي أولًا' ? 'معاودة الاتصال، اليوم' : `فحص تبييض، ${o}`),
        contact: 'مريض جديد يسأل عن التبييض',
        team: 'يرى الاستقبال المحادثة كاملة',
      },
      {
        name: 'عقارات',
        ask: 'هل الشقة بغرفتي نوم ما زالت متاحة؟',
        reply: 'نعم متاحة. هل تبحث عن إيجار أم شراء؟',
        options: ['إيجار', 'شراء', 'أتصفّح فقط'],
        confirm: (o: string) =>
          o === 'أتصفّح فقط' ? 'لا مشكلة، سأرسل لك شققًا مشابهة.' : 'رائع، سينسّق معك أحد الوكلاء موعد المعاينة.',
        calendar: (o: string) => (o === 'أتصفّح فقط' ? 'متابعة بعد ثلاثة أيام' : 'تنسيق معاينة، اليوم'),
        contact: (o: string) => `عميل محتمل جديد، الاهتمام: ${o}`,
        team: 'أُرسل إلى الوكيل المناسب',
      },
    ],
  },
};

export function EnquiryDemo({ className }: { className?: string }) {
  const { locale } = useI18n();
  const t = COPY[locale === 'ar' ? 'ar' : 'en'];
  const [scene, setScene] = useState(0);
  const [choice, setChoice] = useState<string | null>(null);
  // 0 waiting · 1 confirmed · 2 calendar · 3 contact · 4 team
  const [stage, setStage] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clear, []);

  const reset = (next = scene) => {
    clear();
    setScene(next);
    setChoice(null);
    setStage(0);
  };
  const answer = (option: string) => {
    clear();
    setChoice(option);
    setStage(0);
    timers.current = [500, 1000, 1450, 1900].map((ms, i) => setTimeout(() => setStage(i + 1), ms));
  };

  const s = t.scenarios[scene];
  const results = [
    { icon: CalendarCheck, label: t.calendar, value: choice && s.calendar(choice) },
    { icon: Contact, label: t.contact, value: choice && (typeof s.contact === 'function' ? s.contact(choice) : s.contact) },
    { icon: Bell, label: t.team, value: choice && s.team },
  ];

  const bubble = 'w-fit max-w-[88%] rounded-[10px] px-4 py-2.5 text-[0.95rem] leading-snug';

  return (
    <section className={cn('flex flex-col rounded-[10px] bg-[hsl(152_32%_17%)] p-5 sm:p-6', className)}>
      <h2 className="text-display text-[1.6rem] text-ink">{t.title}</h2>
      <p className="mt-2 text-[0.9rem] text-ink-muted">{t.note}</p>

      <div role="group" aria-label={t.business} className="mt-5 grid grid-cols-3 gap-1.5">
        {t.scenarios.map((item, i) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={i === scene}
            onClick={() => reset(i)}
            className={cn(
              'min-h-[2.75rem] rounded-[8px] px-2 text-[0.88rem] font-medium transition-[background-color,color,transform] duration-200 active:scale-[0.97]',
              i === scene ? 'bg-ink text-ink-inverse' : 'bg-[hsl(152_28%_23%)] text-ink hover:bg-[hsl(152_27%_28%)]'
            )}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="mt-5 flex min-h-[14rem] flex-col gap-2.5" aria-live="polite">
        <p key={`ask-${scene}`} className={cn(bubble, 'demo-pop self-end bg-[hsl(152_28%_26%)] text-ink')}>{s.ask}</p>
        <p key={`reply-${scene}`} className={cn(bubble, 'demo-pop bg-ink text-ink-inverse')} style={{ animationDelay: '120ms' }}>{s.reply}</p>
        {choice === null ? (
          <div role="group" aria-label={t.pick} className="mt-1 flex flex-wrap justify-end gap-2">
            {s.options.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => answer(option)}
                className="min-h-[2.75rem] rounded-full bg-brand px-5 text-[0.92rem] font-medium text-[hsl(var(--brand-foreground))] transition-[background-color,transform] duration-200 hover:bg-brand-strong active:scale-[0.96]"
              >
                {option}
              </button>
            ))}
          </div>
        ) : (
          <p className={cn(bubble, 'demo-pop self-end bg-brand font-medium text-[hsl(var(--brand-foreground))]')}>{choice}</p>
        )}
        {choice !== null && stage >= 1 ? (
          <p className={cn(bubble, 'demo-pop bg-ink text-ink-inverse')}>{s.confirm(choice)}</p>
        ) : null}
      </div>

      <ul className="mt-auto space-y-3.5 rounded-[8px] bg-[hsl(155_30%_11%)] p-4 sm:p-5" aria-live="polite">
        {results.map(({ icon: Icon, label, value }, i) => {
          const done = value !== null && stage >= i + 2;
          return (
            <li key={label} className="flex items-start gap-3.5">
              <Icon aria-hidden="true" className={cn('mt-0.5 h-5 w-5 shrink-0 transition-colors duration-300', done ? 'text-brand' : 'text-ink-faint')} />
              <p className="text-[0.95rem] leading-snug">
                <span className="block text-ink">{label}</span>
                <span key={done ? 'done' : 'waiting'} className={cn('demo-pop block', done ? 'font-medium text-brand' : 'text-ink-muted')}>
                  {done ? value : t.waiting}
                </span>
              </p>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={() => reset()}
        disabled={choice === null}
        className="mt-3 inline-flex min-h-[2.75rem] w-fit items-center gap-2 text-[0.92rem] text-ink transition-colors hover:text-brand disabled:invisible"
      >
        <RotateCcw aria-hidden="true" className="h-4 w-4" />
        {t.again}
      </button>
    </section>
  );
}
