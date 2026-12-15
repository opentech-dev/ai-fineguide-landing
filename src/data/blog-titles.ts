/**
 * Shorter <title> text for blog posts whose own title is longer than a search result shows (about 60 characters).
 * The post keeps its full title as the H1, in the breadcrumb, the RSS feed and the JSON-LD headline; only the
 * <title> tag (and og:title, which follows it) uses this. Each one keeps the post's search term at the front.
 * Keyed by slug; a post not listed uses its own title (see src/pages/blog/[slug].astro).
 */
export const BLOG_TITLE_MAX = 60;

export const BLOG_SHORT_TITLES: Record<string, string> = {
  'ai-crm-for-real-estate-agencies': 'AI CRM for real estate agencies: every enquiry answered',
  'ai-alternative-to-intercom-crisp-jivochat': 'AI alternative to Intercom, Crisp and JivoChat',
  'chatbot-analytics-metrics': 'Chatbot analytics: the numbers that prove your AI works',
  'ai-assistant-for-education-and-training': 'AI assistant for schools, courses and training centres',
  'ai-outbound-call-campaigns': 'Outbound Call Campaigns with AI: Outreach and Surveys',
  'zendesk-freshdesk-alternative-ai-help-desk': 'Zendesk and Freshdesk alternative with AI that answers first',
  'ai-chatbot-for-online-store': 'AI assistant for your online store: answers, orders, leads',
  'whatsapp-business-api-ai-assistant': 'WhatsApp Business API: connect your number, answer with AI',
};

const SUFFIX = ' | Fineguide Blog';

/** The <title> for a post: the brand suffix only when the whole still fits in BLOG_TITLE_MAX characters. */
export function blogPageTitle(slug: string, title: string): string {
  const base = BLOG_SHORT_TITLES[slug] ?? title;
  return base.length + SUFFIX.length <= BLOG_TITLE_MAX ? `${base}${SUFFIX}` : base;
}
