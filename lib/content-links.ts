/**
 * Which articles belong together, and which support each service page.
 *
 * Chosen by topic. The article pages used to recommend the first three records
 * in the data file, so most articles received no contextual links at all. Every
 * article must appear at least once below.
 */
const RELATED_ARTICLES: Record<string, string[]> = {
  'ai-automation-cost-and-timeline': ['how-to-choose-an-ai-automation-agency', 'ai-automation-dubai-where-to-start', 'automation-vs-hiring'],
  'ai-voice-agents-explained': ['missed-calls-cost-business', 'what-is-an-ai-agent-for-business', 'whatsapp-automation-for-business'],
  'n8n-vs-make-vs-zapier': ['business-systems-integration', 'workflow-automation-what-to-automate-first', 'ai-automation-cost-and-timeline'],
  'crm-automation-what-it-replaces': ['lead-automation-stop-leads-going-cold', 'business-systems-integration', 'automating-quotes-and-proposals'],
  'ai-automation-dubai-where-to-start': ['ai-automation-cost-and-timeline', 'workflow-automation-what-to-automate-first', 'operations-automation-checklist'],
  'workflow-automation-what-to-automate-first': ['operations-automation-checklist', 'automation-mistakes-businesses-make', 'n8n-vs-make-vs-zapier'],
  'lead-automation-stop-leads-going-cold': ['missed-calls-cost-business', 'crm-automation-what-it-replaces', 'business-website-that-generates-enquiries'],
  'business-systems-integration': ['n8n-vs-make-vs-zapier', 'crm-automation-what-it-replaces', 'workflow-automation-what-to-automate-first'],
  'whatsapp-automation-for-business': ['lead-automation-stop-leads-going-cold', 'ai-voice-agents-explained', 'crm-automation-what-it-replaces'],
  'how-to-choose-an-ai-automation-agency': ['ai-automation-cost-and-timeline', 'automation-mistakes-businesses-make', 'operations-automation-checklist'],
  'business-website-that-generates-enquiries': ['lead-automation-stop-leads-going-cold', 'missed-calls-cost-business', 'how-to-choose-an-ai-automation-agency'],
  'missed-calls-cost-business': ['ai-voice-agents-explained', 'lead-automation-stop-leads-going-cold', 'automation-vs-hiring'],
  'automation-mistakes-businesses-make': ['operations-automation-checklist', 'how-to-choose-an-ai-automation-agency', 'ai-automation-dubai-where-to-start'],
  'what-is-an-ai-agent-for-business': ['ai-voice-agents-explained', 'n8n-vs-make-vs-zapier', 'automation-vs-hiring'],
  'automating-quotes-and-proposals': ['crm-automation-what-it-replaces', 'workflow-automation-what-to-automate-first', 'lead-automation-stop-leads-going-cold'],
  'automation-vs-hiring': ['ai-automation-cost-and-timeline', 'ai-automation-dubai-where-to-start', 'what-is-an-ai-agent-for-business'],
  'operations-automation-checklist': ['ai-automation-dubai-where-to-start', 'automation-mistakes-businesses-make', 'business-systems-integration'],
};

const SERVICE_ARTICLES: Record<string, string[]> = {
  'ai-automation': ['ai-automation-cost-and-timeline', 'ai-voice-agents-explained', 'whatsapp-automation-for-business'],
  'website-development': ['business-website-that-generates-enquiries', 'how-to-choose-an-ai-automation-agency', 'missed-calls-cost-business'],
  'lead-generation': ['lead-automation-stop-leads-going-cold', 'crm-automation-what-it-replaces', 'automating-quotes-and-proposals'],
};

export const relatedArticleSlugs = (slug: string): string[] => RELATED_ARTICLES[slug] ?? [];
export const serviceArticleSlugs = (slug: string): string[] => SERVICE_ARTICLES[slug] ?? [];
