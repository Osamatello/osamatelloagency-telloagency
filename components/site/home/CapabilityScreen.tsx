'use client';

import Image from 'next/image';
import { ArrowLeftRight, Check, PhoneIncoming } from 'lucide-react';
import { useI18n } from '@/lib/i18n/LanguageProvider';

/**
 * A working screen for each capability, in dictionary order. Everything plays
 * once when its screen opens (`.play` with a per-row delay) and is labelled as
 * an example, because the names and numbers are illustrations.
 */
const COPY = {
  en: {
    example: 'Example',
    titles: ['Order handling', 'Incoming call', 'Lead pipeline', 'This week', 'New client onboarding', 'System sync', 'brightway.clinic'],
    run: [['Order received', 'Online shop'], ['Stock checked', 'Inventory'], ['Invoice created', 'Accounting'], ['Delivery booked', 'Courier'], ['Team notified', 'Slack']],
    done: 'Done',
    call: ['Good evening, how can I help?', 'Are you open tomorrow? I need a cleaning.', 'Yes, from eleven. I have 11:30 or 16:00.', '16:00 please.', 'Booked. You will get a message to confirm.'],
    callNote: 'Answered by the AI voice agent',
    stages: ['New', 'Qualified', 'Won'],
    leads: ['Website enquiry', 'WhatsApp message', 'Missed call', 'Referral'],
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    chart: 'Enquiries answered',
    sources: ['Website', 'WhatsApp', 'Phone'],
    flow: [['Contract signed', 'Client'], ['Folder and tasks created', 'Automatic'], ['Manager approves the plan', 'Needs a person'], ['Welcome email sent', 'Automatic'], ['Kick-off call booked', 'Automatic']],
    left: 'Old system', right: 'New CRM',
    fields: ['Name', 'Phone', 'Last order', 'Balance', 'Notes'],
    synced: 'In sync',
  },
  ar: {
    example: 'مثال',
    titles: ['معالجة الطلبات', 'مكالمة واردة', 'مسار العملاء', 'هذا الأسبوع', 'بدء العمل مع عميل جديد', 'مزامنة الأنظمة', 'brightway.clinic'],
    run: [['وصل الطلب', 'المتجر'], ['فُحص المخزون', 'المستودع'], ['أُنشئت الفاتورة', 'المحاسبة'], ['حُجز التوصيل', 'شركة الشحن'], ['أُبلغ الفريق', 'Slack']],
    done: 'تم',
    call: ['مساء الخير، كيف أساعدك؟', 'هل أنتم مفتوحون غدًا؟ أحتاج تنظيف أسنان.', 'نعم، من الحادية عشرة. لدي 11:30 أو 16:00.', '16:00 من فضلك.', 'تم الحجز، وستصلك رسالة تأكيد.'],
    callNote: 'يرد عليها الوكيل الصوتي',
    stages: ['جديد', 'مؤهل', 'تم الفوز'],
    leads: ['استفسار من الموقع', 'رسالة واتساب', 'مكالمة فائتة', 'توصية'],
    days: ['اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'],
    chart: 'استفسارات تم الرد عليها',
    sources: ['الموقع', 'واتساب', 'الهاتف'],
    flow: [['وُقّع العقد', 'العميل'], ['أُنشئ الملف والمهام', 'تلقائي'], ['يوافق المدير على الخطة', 'يحتاج شخصًا'], ['أُرسلت رسالة الترحيب', 'تلقائي'], ['حُجز اجتماع البداية', 'تلقائي']],
    left: 'النظام القديم', right: 'CRM الجديد',
    fields: ['الاسم', 'الهاتف', 'آخر طلب', 'الرصيد', 'ملاحظات'],
    synced: 'متزامن',
  },
};

const at = (ms: number) => ({ animationDelay: `${ms}ms` });
const ROW = 'rounded-[8px] bg-[hsl(158_12%_15%)]';
const Tick = () => (
  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-[hsl(var(--brand-foreground))]">
    <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3.5} />
  </span>
);

export function CapabilityScreen({ index }: { index: number }) {
  const { locale } = useI18n();
  const t = COPY[locale === 'ar' ? 'ar' : 'en'];

  const body = [
    // Operations: one order handled across five systems.
    <ul key="run" className="grid h-full auto-rows-fr gap-2">
      {t.run.map(([name, where], i) => (
        <li key={name} style={at(250 + i * 420)} className={`play flex items-center gap-4 px-4 py-3.5 ${ROW}`}>
          <Tick />
          <span className="flex-1 text-[1rem] text-ink">{name}</span>
          <span className="text-[0.88rem] text-ink-muted">{where}</span>
        </li>
      ))}
    </ul>,
    // Customer operations: the call itself.
    <div key="call" className="flex h-full flex-col">
      <p className="flex items-center gap-2.5 pb-4 text-[0.92rem] text-brand-strong"><PhoneIncoming aria-hidden="true" className="h-4 w-4" />{t.callNote}</p>
      <div className="flex flex-1 flex-col justify-around gap-2">
        {t.call.map((line, i) => (
          <p key={line} style={at(200 + i * 620)} className={`play w-fit max-w-[82%] rounded-[10px] px-4 py-2.5 text-[0.98rem] leading-snug ${i % 2 ? 'ms-auto bg-[hsl(152_28%_24%)] text-ink' : 'bg-ink text-ink-inverse'}`}>{line}</p>
        ))}
      </div>
      <div aria-hidden="true" className="flex h-14 items-center gap-1 pt-4">
        {Array.from({ length: 44 }, (_, i) => <span key={i} className="voice-bar flex-1 rounded-full bg-brand" style={{ animationDelay: `${-((i * 137) % 900)}ms`, height: `${22 + ((i * 53) % 78)}%` }} />)}
      </div>
    </div>,
    // Revenue: a lead moves across the board.
    <div key="board" className="grid h-full grid-cols-3 gap-2.5">
      {t.stages.map((stage, c) => (
        <div key={stage} className="rounded-[10px] bg-[hsl(158_12%_12%)] p-2.5">
          <p className="px-1 pb-3 text-[0.9rem] font-medium text-ink">{stage}</p>
          <div className="space-y-2">
            {(c === 0 ? [0, 1, 2] : c === 1 ? [3] : []).map((k, i) => (
              <p key={k} style={at(200 + (c * 2 + i) * 160)} className={`play px-3 py-3 text-[0.88rem] leading-snug text-ink ${ROW} ${c === 0 && i === 0 ? 'lead-leave' : ''}`}>{t.leads[k]}</p>
            ))}
            {c === 1 ? <p style={at(1700)} className="play lead-leave-2 rounded-[8px] bg-[hsl(152_28%_24%)] px-3 py-3 text-[0.88rem] leading-snug text-ink">{t.leads[0]}</p> : null}
            {c === 2 ? <p style={at(3100)} className="play flex items-start gap-2 rounded-[8px] bg-brand px-3 py-3 text-[0.88rem] font-medium leading-snug text-[hsl(var(--brand-foreground))]">{t.leads[0]}</p> : null}
          </div>
        </div>
      ))}
    </div>,
    // Intelligence: three sources, one view.
    <div key="chart" className="flex h-full flex-col">
      <div className="flex flex-wrap items-center gap-2">
        {t.sources.map((s, i) => <span key={s} style={at(150 + i * 180)} className={`play px-3 py-1.5 text-[0.88rem] text-ink ${ROW}`}>{s}</span>)}
      </div>
      <p className="mt-6 text-[1rem] text-ink">{t.chart}</p>
      <div className="mt-4 grid min-h-[12rem] flex-1 grid-cols-6 items-end gap-3">
        {[46, 62, 55, 78, 70, 94].map((h, i) => (
          <div key={i} className="flex h-full flex-col justify-end gap-2 text-center text-[0.84rem] text-ink-muted">
            <span style={{ height: `${h}%`, ...at(500 + i * 130) }} className={`bar-grow block rounded-[5px] ${i === 5 ? 'bg-brand' : 'bg-[hsl(152_28%_30%)]'}`} />
            {t.days[i]}
          </div>
        ))}
      </div>
    </div>,
    // Orchestration: people only where they are needed.
    <ol key="flow" className="relative grid h-full auto-rows-fr gap-2 ps-9">
      <span aria-hidden="true" className="line-grow absolute bottom-6 start-[9px] top-6 w-[2px] origin-top bg-[hsl(152_28%_34%)]" />
      {t.flow.map(([name, who], i) => (
        <li key={name} style={at(250 + i * 450)} className={`play relative flex flex-wrap items-center justify-between gap-x-4 px-4 py-2 leading-snug ${i === 2 ? 'rounded-[8px] bg-ink text-ink-inverse' : `${ROW} text-ink`}`}>
          <span className="absolute -start-9 top-1/2 -translate-y-1/2"><Tick /></span>
          <span className="text-[1rem]">{name}</span>
          <span className={`text-[0.88rem] ${i === 2 ? 'font-medium' : 'text-ink-muted'}`}>{who}</span>
        </li>
      ))}
    </ol>,
    // Integration: two systems holding the same record.
    <div key="sync" className="flex h-full flex-col">
      <div className="grid grid-cols-[1fr_2.5rem_1fr] gap-2 pb-3 text-[0.95rem] font-medium text-ink"><span>{t.left}</span><span /><span>{t.right}</span></div>
      <div className="grid flex-1 auto-rows-fr gap-2">
        {t.fields.map((f, i) => (
          <div key={f} className="grid grid-cols-[1fr_2.5rem_1fr] items-center gap-2 text-[0.96rem] text-ink">
            <span className={`flex h-full items-center px-4 py-2 ${ROW}`}>{f}</span>
            <ArrowLeftRight aria-hidden="true" style={at(350 + i * 330)} className="play mx-auto h-4 w-4 text-brand" />
            <span style={at(480 + i * 330)} className="play flex h-full items-center rounded-[8px] bg-[hsl(152_28%_21%)] px-4 py-2">{f}</span>
          </div>
        ))}
      </div>
      <p style={at(2300)} className="play mt-5 flex items-center gap-2.5 text-[0.95rem] text-brand-strong"><Tick />{t.synced}</p>
    </div>,
    // Web: a real client site.
    <div key="site" className="flex h-full items-center">
      <Image src={locale === 'ar' ? '/work/bright-way-arabic.webp' : '/work/bright-way-home.webp'} alt="" width={1440} height={900} sizes="(min-width: 1024px) 45vw, 90vw" className="play h-auto w-full rounded-[8px]" />
    </div>,
  ][index];

  return (
    <div aria-hidden="true" className="flex h-full flex-col overflow-hidden rounded-[12px] bg-[hsl(158_14%_9%)] ring-1 ring-line-strong">
      <div className="flex items-center justify-between gap-4 bg-[hsl(158_12%_13%)] px-5 py-3.5">
        <span className="flex items-center gap-2.5 text-[0.95rem] font-medium text-ink"><span className="h-2 w-2 rounded-full bg-brand" />{t.titles[index]}</span>
        {index < 6 ? <span className="text-[0.86rem] text-ink-muted">{t.example}</span> : null}
      </div>
      <div className="min-h-0 flex-1 p-4 sm:p-6">{body}</div>
    </div>
  );
}
