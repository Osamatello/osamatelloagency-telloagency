import { services } from '@/lib/services-data';
import { articles } from '@/lib/articles-data';

export const dynamic = 'force-static';

/**
 * llms-full.txt: the published English copy of every service and article as one
 * Markdown file, for assistants that read text rather than render pages. Built
 * from the same data as the pages, so it cannot say anything they do not.
 */
export function GET() {
  const site = 'https://damasavero.com';

  const servicePart = services.map((s) =>
    [
      `## ${s.name}`,
      `URL: ${site}/services/${s.slug}`,
      s.hero.subtitle,
      `### ${s.solution.title}`,
      s.solution.items.map((i) => `- ${i.title}: ${i.description}`).join('\n'),
      `### ${s.workflow.title}`,
      s.workflow.steps.map((i, n) => `${n + 1}. ${i.title}: ${i.description}`).join('\n'),
      `### ${s.faq.title}`,
      s.faq.items.map((i) => `**${i.q}**\n\n${i.a}`).join('\n\n'),
    ].join('\n\n')
  );

  const articlePart = articles.map((a) =>
    [
      `## ${a.title}`,
      `URL: ${site}/articles/${a.slug}\nPublished: ${a.published}\nUpdated: ${a.updated}`,
      a.answer,
      '### Key points',
      a.takeaways.map((t) => `- ${t}`).join('\n'),
      ...a.sections.flatMap((s) => [
        `### ${s.heading}`,
        ...s.body,
        ...(s.table
          ? [
              [s.table.columns, s.table.columns.map(() => '---'), ...s.table.rows]
                .map((row) => `| ${row.join(' | ')} |`)
                .join('\n'),
            ]
          : []),
        ...(s.list ? [s.list.map((i) => `- ${i}`).join('\n')] : []),
      ]),
      '### Frequently asked questions',
      a.faq.map((i) => `**${i.q}**\n\n${i.a}`).join('\n\n'),
    ].join('\n\n')
  );

  const body = [
    '# DAMASAVERO: full text',
    `Summary and contact details: ${site}/llms.txt`,
    '# Services',
    ...servicePart,
    '# Articles',
    ...articlePart,
  ].join('\n\n');

  return new Response(`${body}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
      // The pages are what should rank; this copy must not compete with them.
      'X-Robots-Tag': 'noindex',
    },
  });
}
