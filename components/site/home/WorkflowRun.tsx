'use client';

import { useEffect, useState } from 'react';
import { Bot, Check, Split } from 'lucide-react';
import { useI18n } from '@/lib/i18n/LanguageProvider';

/**
 * The hero's opening: one booking running through an automation, drawn the way
 * a workflow editor shows it. Nodes sit on a dotted canvas, wires carry items
 * between them, and each node spins and is ticked off as it executes.
 *
 * SystemField builds a slab of blocks under every `[data-plate]` and a string
 * of beads along every `[data-wire]`, so when the run ends the workflow itself
 * is what bursts into the headline.
 */

/** Milliseconds each step takes: assemble, five executions, the result. */
export const RUN = [1750, 700, 1350, 600, 850, 700, 1200];

type NodeId = 'trigger' | 'agent' | 'model' | 'tool' | 'branch' | 'event' | 'contact' | 'send';
type Spot = { x: number; y: number };
type Side = 'below' | 'beside';

/** Which step executes each node. */
const STEP: Record<NodeId, number> = { trigger: 1, agent: 2, model: 2, tool: 2, branch: 3, event: 4, contact: 4, send: 5 };
const LOGO: Partial<Record<NodeId, string>> = {
  trigger: '/integrations/whatsapp.svg',
  model: '/integrations/openai.svg',
  tool: '/integrations/googlecalendar.svg',
  event: '/integrations/googlecalendar.svg',
  contact: '/integrations/hubspot.svg',
  send: '/integrations/whatsapp.svg',
};
const IDS = Object.keys(STEP) as NodeId[];
const WIRES: [NodeId, NodeId, boolean?][] = [
  ['trigger', 'agent'], ['agent', 'model', true], ['agent', 'tool', true], ['agent', 'branch'],
  ['branch', 'event'], ['branch', 'contact'], ['event', 'send'],
];

const WIDE = {
  w: 1130, h: 450, box: 96, agent: 230, round: 78, vertical: false,
  at: { trigger: { x: 60, y: 160 }, agent: { x: 325, y: 160 }, model: { x: 262, y: 365 }, tool: { x: 388, y: 365 }, branch: { x: 585, y: 160 }, event: { x: 815, y: 66 }, contact: { x: 815, y: 280 }, send: { x: 1060, y: 66 } } as Record<NodeId, Spot>,
  label: {} as Partial<Record<NodeId, Side>>,
};
const TALL = {
  w: 344, h: 590, box: 62, agent: 158, round: 50, vertical: true,
  at: { trigger: { x: 172, y: 36 }, agent: { x: 172, y: 158 }, model: { x: 58, y: 262 }, tool: { x: 286, y: 262 }, branch: { x: 172, y: 330 }, event: { x: 84, y: 446 }, contact: { x: 258, y: 446 }, send: { x: 84, y: 556 } } as Record<NodeId, Spot>,
  label: { trigger: 'beside', branch: 'beside', event: 'beside', send: 'beside' } as Partial<Record<NodeId, Side>>,
};

const COPY = {
  en: {
    name: 'Booking assistant',
    active: 'Active',
    item: '1 item',
    skip: 'Skip',
    nodes: { trigger: 'WhatsApp trigger', agent: 'AI Agent', model: 'OpenAI model', tool: 'Check calendar', branch: 'Slot free?', event: 'Create event', contact: 'Save contact', send: 'Send reply' } as Record<NodeId, string>,
    log: ['Workflow ready', '“Hi, can I book Saturday at 4?”', 'The AI agent reads it and checks the calendar', 'Saturday at 4 is free', 'Appointment created, contact saved', '“You’re booked for Saturday at 4.”', 'Done. Nobody typed a thing.'],
  },
  ar: {
    name: 'مساعد الحجوزات',
    active: 'يعمل',
    item: 'عنصر واحد',
    skip: 'تخطٍّ',
    nodes: { trigger: 'رسالة واتساب', agent: 'وكيل الذكاء', model: 'نموذج OpenAI', tool: 'فحص التقويم', branch: 'الموعد متاح؟', event: 'إنشاء موعد', contact: 'حفظ العميل', send: 'إرسال الرد' } as Record<NodeId, string>,
    log: ['سير العمل جاهز', '«مرحبًا، هل يمكنني الحجز يوم السبت الساعة 4؟»', 'يقرأ الوكيل الرسالة ويفحص التقويم', 'السبت الساعة 4 متاح', 'أُنشئ الموعد وحُفظ العميل', '«تم حجزك يوم السبت الساعة 4.»', 'انتهى. ولم يكتب أحد شيئًا.'],
  },
};

export function WorkflowRun({ step, onSkip }: { step: number; onSkip: () => void }) {
  const { locale, dir } = useI18n();
  const t = COPY[locale === 'ar' ? 'ar' : 'en'];
  const rtl = dir === 'rtl';
  // Only ever mounted in the browser, so the first render already has the right layout.
  const [view, setView] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));

  useEffect(() => {
    const read = () => setView({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', read);
    return () => window.removeEventListener('resize', read);
  }, []);

  const plan = view.w < 760 ? TALL : WIDE;
  const scale = Math.min((view.w * (plan.vertical ? 0.92 : 0.86)) / plan.w, (view.h * (plan.vertical ? 0.62 : 0.56)) / plan.h, 1.25);
  const spot = (id: NodeId) => ({ x: rtl ? plan.w - plan.at[id].x : plan.at[id].x, y: plan.at[id].y });
  const half = (id: NodeId): Spot =>
    id === 'agent' ? { x: plan.agent / 2, y: plan.box / 2 }
    : id === 'model' || id === 'tool' ? { x: plan.round / 2, y: plan.round / 2 }
    : { x: plan.box / 2, y: plan.box / 2 };
  const state = (id: NodeId) => (step > STEP[id] ? 'done' : step === STEP[id] ? 'run' : 'wait');

  const wire = ([from, to, attached]: (typeof WIRES)[number]) => {
    const a = spot(from), b = spot(to), ha = half(from), hb = half(to);
    if (attached && !plan.vertical) return `M${b.x} ${a.y + ha.y} L${b.x} ${b.y - hb.y}`;
    if (attached) return `M${a.x + Math.sign(b.x - a.x) * ha.x * 0.8} ${a.y + ha.y} C${b.x} ${a.y + ha.y + 8} ${b.x} ${b.y - hb.y - 24} ${b.x} ${b.y - hb.y}`;
    if (plan.vertical) {
      const y1 = a.y + ha.y, y2 = b.y - hb.y, m = (y1 + y2) / 2;
      return `M${a.x} ${y1} C${a.x} ${m} ${b.x} ${m} ${b.x} ${y2}`;
    }
    const s = rtl ? -1 : 1, x1 = a.x + s * ha.x, x2 = b.x - s * hb.x, m = (x1 + x2) / 2;
    return `M${x1} ${a.y} C${m} ${a.y} ${m} ${b.y} ${x2} ${b.y}`;
  };

  return (
    <div className="absolute inset-x-0 top-0 z-20 h-[100svh] overflow-hidden text-ink">
      <div aria-hidden="true" className="flow-canvas absolute inset-0" />

      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[44%]"
        style={{ width: plan.w, height: plan.h, transform: `translate(-50%, -50%) scale(${scale.toFixed(4)})` }}
      >
        <div className="flow-in absolute -top-14 start-0 flex items-center gap-3 text-[15px] max-md:hidden">
          <span className="font-medium">{t.name}</span>
          <span className="flex items-center gap-2 rounded-full bg-[hsl(152_30%_18%)] px-3 py-1 text-[13px] text-brand-strong">
            <span className="h-2 w-2 rounded-full bg-brand" />
            {t.active}
          </span>
        </div>

        <svg className="flow-in absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 ${plan.w} ${plan.h}`} fill="none">
          {WIRES.map((w) => {
            const [from, to, attached] = w, d = wire(w), live = state(to);
            const a = spot(from), b = spot(to), s = rtl ? -1 : 1;
            // Item counts sit clear of the wire: above straight ones, outside the bends.
            const bend = Math.sign(b.y - a.y);
            const tag = { x: (a.x + s * half(from).x + b.x - s * half(to).x) / 2 - s * (bend ? 34 : 0), y: (a.y + b.y) / 2 + (bend > 0 ? 22 : -13) };
            return (
              <g key={from + to}>
                <path data-wire d={d} stroke="hsl(154 10% 40%)" strokeWidth={plan.vertical ? 2 : 2.5} strokeDasharray={attached ? '5 6' : undefined} />
                {live !== 'wait' ? (
                  <path d={d} pathLength={1} className={live === 'run' ? 'flow-wire' : undefined} stroke="hsl(var(--brand))" strokeWidth={plan.vertical ? 2.5 : 3.5} strokeDasharray={attached ? undefined : '1'} opacity={attached ? 0.8 : 1} />
                ) : null}
                {live === 'run' ? (
                  <circle r={plan.vertical ? 5 : 7} fill="hsl(var(--brand-strong))">
                    <animateMotion dur={attached ? '0.7s' : '0.42s'} repeatCount={attached ? 'indefinite' : '1'} fill="freeze" path={d} />
                  </circle>
                ) : null}
                {!attached && !plan.vertical && live === 'done' ? (
                  <text x={tag.x} y={tag.y} textAnchor="middle" fontSize="13" fill="hsl(var(--brand-strong))" className="flow-pop">{t.item}</text>
                ) : null}
              </g>
            );
          })}
        </svg>

        {IDS.map((id, i) => {
          const p = spot(id), h = half(id), s = state(id), round = id === 'model' || id === 'tool';
          const beside = plan.label[id] === 'beside';
          const icon = plan.vertical ? (round ? 22 : 28) : round ? 34 : 44;
          return (
            <div key={id} className="absolute" style={{ left: p.x - h.x, top: p.y - h.y, width: h.x * 2, height: h.y * 2 }}>
              <div data-plate={round ? 'round' : ''} className="absolute inset-0" />
              <div
                className={`flow-node flow-node-${s} absolute inset-0 flex items-center justify-center gap-3 ${round ? 'rounded-full' : id === 'trigger' ? 'rounded-[16px] rounded-s-[40px]' : 'rounded-[16px]'}`}
                style={{ animationDelay: `${650 + i * 110}ms` }}
              >
                {LOGO[id] ? (
                  <span className="block bg-current" style={{ width: icon, height: icon, WebkitMask: `url(${LOGO[id]}) center / contain no-repeat`, mask: `url(${LOGO[id]}) center / contain no-repeat` }} />
                ) : id === 'agent' ? (
                  <Bot style={{ width: icon, height: icon }} strokeWidth={1.6} />
                ) : (
                  <Split className="rotate-90 rtl:-rotate-90 max-md:rotate-180" style={{ width: icon, height: icon }} strokeWidth={1.8} />
                )}
                {id === 'agent' ? <span className="text-[17px] font-medium max-md:text-[15px]">{t.nodes.agent}</span> : null}
                {s === 'done' ? (
                  <span className="flow-pop absolute -bottom-2 -end-2 flex h-7 w-7 items-center justify-center rounded-full bg-brand text-[hsl(var(--brand-foreground))] max-md:h-5 max-md:w-5">
                    <Check className="h-4 w-4 max-md:h-3 max-md:w-3" strokeWidth={3} />
                  </span>
                ) : null}
              </div>
              {id !== 'agent' ? (
                <span
                  className={`flow-in absolute whitespace-nowrap text-[15px] font-medium text-ink max-md:text-[13px] ${
                    beside ? 'start-full top-1/2 -translate-y-1/2 ps-3' : 'left-1/2 top-full -translate-x-1/2 pt-3 max-md:pt-1.5'
                  }`}
                >
                  {t.nodes[id]}
                </span>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="absolute inset-x-0 bottom-[5svh] flex flex-col items-center px-6 text-center">
        <p key={step} data-clear="job" role="status" className="job-line text-display flex min-h-[2.4em] max-w-4xl items-center text-balance text-[clamp(1.3rem,2.7vw,2.2rem)] !leading-[1.15]">
          {t.log[step]}
        </p>
        <button type="button" data-skip onClick={onSkip} className="mt-2 min-h-[2.75rem] px-4 text-[0.98rem] font-medium text-ink underline-offset-4 hover:text-brand hover:underline">
          {t.skip}
        </button>
      </div>
    </div>
  );
}
