'use client';

import { useI18n } from '@/lib/i18n/LanguageProvider';
import { useInView } from '@/lib/useInView';
import { cn } from '@/lib/utils';

/**
 * Integrations — a slow two-row drift of recognizable platform marks,
 * resolving toward one operating layer without becoming a conventional logo grid.
 */
export function IntegrationRail() {
  const { dict } = useI18n();
  const t = dict.home.tools;
  const { ref, inView } = useInView();

  const mid = Math.ceil(t.items.length / 2);
  const rowA = t.items.slice(0, mid);
  const rowB = t.items.slice(mid);

  return (
    <div className="overflow-hidden rounded-[10px] bg-[hsl(158_12%_12%)] py-7 sm:py-8">
      <h2 className="px-5 text-[1.08rem] font-medium leading-snug text-ink sm:px-7">{t.title}</h2>

      <div
        ref={ref}
        className={cn('reveal-fade mt-7 space-y-5', inView && 'is-in')}
      >
        <MarqueeRow items={rowA} reverse={false} />
        <MarqueeRow items={rowB} reverse />
      </div>
    </div>
  );
}

function MarqueeRow({ items, reverse }: { items: string[]; reverse: boolean }) {
  // Tripled so the -33.333% loop is seamless.
  const loop = [...items, ...items, ...items];
  return (
    <div className="overflow-hidden" dir="ltr">
      <ul
        className={cn(
          'marquee-track flex w-max items-center gap-x-10 will-change-transform',
          reverse ? 'marquee-r' : 'marquee-l'
        )}
      >
        {loop.map((name, i) => (
          <li
            key={`${name}-${i}`}
            aria-label={name}
            className="flex items-center gap-x-10 text-brand-soft"
          >
            <PlatformMark name={name} />
            <span aria-hidden="true" className="-ms-7 text-[1.05rem] font-medium text-ink">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const ICON_PATHS: Record<string, string> = {
  OpenAI: '/integrations/openai.svg',
  Anthropic: '/integrations/anthropic.svg',
  n8n: '/integrations/n8n.svg',
  Make: '/integrations/make.svg',
  Zapier: '/integrations/zapier.svg',
  Vapi: '/integrations/vapi.svg',
  ElevenLabs: '/integrations/elevenlabs.svg',
  Gmail: '/integrations/gmail.svg',
  'Google Calendar': '/integrations/googlecalendar.svg',
  WhatsApp: '/integrations/whatsapp.svg',
  Slack: '/integrations/slack.svg',
  HubSpot: '/integrations/hubspot.svg',
  Salesforce: '/integrations/salesforce.svg',
  Stripe: '/integrations/stripe.svg',
};

function PlatformMark({ name }: { name: string }) {
  const source = ICON_PATHS[name];
  const wide = name === 'Vapi';

  return (
    <span
      aria-hidden="true"
      className={cn(
        'block shrink-0 bg-current transition-[color,transform] duration-300 hover:scale-110 hover:text-brand',
        wide ? 'h-5 w-16' : 'h-8 w-8'
      )}
      style={{
        WebkitMask: `url(${source}) center / contain no-repeat`,
        mask: `url(${source}) center / contain no-repeat`,
      }}
    />
  );
}
