/**
 * Extra answer sections on existing pages (src/components/PageExtras.astro renders them): one block per question
 * people search for that the page's own frame has no place for, such as "What is an AI call center agent?" on the
 * call center software guide or "WhatsApp Business API or the app?" on the WhatsApp page. Keyed by page: a product
 * page's name ('campaigns'), a solution page's slug ('industries/real-estate') or 'best/<slug>' for a software guide.
 *
 * English only for now (written 2026-12-17 for the US audience); a language with no entry shows nothing. Every claim
 * about Fineguide was checked against the code (ai-backoffice-api campaigns, workflow templates, WhatsApp coexistence;
 * see the comments per page); every claim about another company or a law links to the page it was read on.
 */
import type { Lang } from '../i18n/utils';

/** 'top': under the page's answer-first block (on a guide: under the short answer); 'middle': a guide's, after its
 *  definition; 'bottom': before the page's related links (on a guide: before "How we compared"). */
export type ExtraPosition = 'top' | 'middle' | 'bottom';

export interface ExtraSection {
  /** The section's anchor, unique on the page. */
  id: string;
  position?: ExtraPosition;
  tone?: 'plain' | 'tint';
  eyebrow?: string;
  heading: string;
  /** The first paragraph is the answer (40–60 words, self-contained); more paragraphs follow in a lighter style. */
  body?: string | string[];
  /** A comparison: the first cell of each row is its name; on a phone each row stacks. */
  table?: { caption: string; head: string[]; rows: string[][]; highlight?: string; note?: string };
  items?: { term: string; desc: string }[];
  stepsHeading?: string;
  steps?: string[];
  /** Site paths without a language prefix ('/integrations/n8n/'), blog paths or full URLs. */
  links?: { path: string; label: string; desc?: string }[];
  sources?: { title: string; url: string }[];
  sourcesLabel?: string;
  /** When the sources were read, as printed: "17 December 2026". */
  sourcesRead?: string;
}

const READ = '17 December 2026';

export const PAGE_EXTRAS: Record<string, Partial<Record<Lang, ExtraSection[]>>> = {
  // ── /campaigns/ ─ ai-backoffice-api modules/campaigns: campaign-schedule.ts (hours per weekday on the campaign's own
  // time zone, start and end dates, scheduled start), campaign.types.ts (DEFAULT_CAMPAIGN_RETRY: 3 attempts, retry on
  // no_answer/busy/failed, never on rejected/completed/not_interested; delayByOutcome), concurrencyLimit,
  // campaign-survey-consent.ts (consent recorded only on a clear yes; a refusal ends the call),
  // campaign-dispatcher.service.ts + campaign-survey-realtime.service.ts reschedule (a callback is re-dialed at the asked
  // time inside the schedule and the survey resumes at the first unanswered question), GET /campaigns/:id/export (CSV).
  campaigns: {
    en: [
      {
        id: 'outbound-small-teams',
        tone: 'tint',
        eyebrow: 'Outbound calling for small teams',
        heading: 'Outbound calling for a small team, without a call center.',
        body: [
          'Outbound call center software calls lists of people on a schedule and records what each call achieved. Fineguide runs outbound calls as campaigns: an AI voice agent works through your list on your own phone numbers, only inside the calling hours you set, tries again when nobody answers and calls back people who ask for a later time.',
          'A team of two or three can run it next to their usual work: the campaign dials by itself, and people step in only for the conversations that need them.',
        ],
        items: [
          { term: 'Calling hours', desc: 'Set the hours for each day of the week on the campaign’s own time zone, plus a first and a last day. Outside those hours nobody on the list is dialed, and a campaign set to start later starts on its own.' },
          { term: 'Your pace', desc: 'Choose how many calls may run at the same time, so the campaign never goes faster than your team can follow up on what it finds.' },
          { term: 'Retries', desc: 'Retry on no answer, busy or a failed call, up to the number of attempts you set (three by default), with your own delay for each outcome. Someone who declines or says they are not interested is not called again by that campaign.' },
          { term: 'Callbacks', desc: 'When a survey respondent asks to be called later, the agent books it: the call comes back at that time, inside your calling hours, and continues at the first question still unanswered. A promotion records “callback requested” as an outcome of its own.' },
          { term: 'Consent first', desc: 'A survey call opens by asking whether the person agrees to take part. Agreement is recorded only on a clear yes, and a refusal ends the call.' },
          { term: 'Your numbers', desc: 'Calls go out over your own carrier or PBX with a standard SIP account, so people see a number your business already uses.' },
          { term: 'Test, pause, stop', desc: 'Place a test call to your own phone before anyone real is dialed, then pause, resume or stop a running campaign at any time and watch each contact’s status change.' },
          { term: 'Results', desc: 'Every call is kept as a transcript, survey answers and promotion outcomes are pulled out of each call, and the results export to CSV.' },
        ],
        stepsHeading: 'Before the first real call',
        steps: [
          'Check the rules where the people you call live. In the US, telemarketers may not call before 8 a.m. or after 9 p.m. local time, numbers on the National Do Not Call Registry are off limits for most sales calls, and a sales robocall needs the person’s written permission.',
          'Build the list only from people you may call, and leave out anyone who asked not to be called.',
          'Set the calling hours on the time zone of the people you call, not your office’s.',
          'Write the opening so the agent says who is calling and why, and place a test call to your own phone.',
        ],
        sources: [{ title: 'FTC: National Do Not Call Registry FAQs', url: 'https://consumer.ftc.gov/articles/national-do-not-call-registry-faqs' }],
        sourcesRead: READ,
      },
    ],
  },

  // ── /automations/ ─ ai-backoffice-api modules/workflow/templates/*.template.ts (the 12 templates' own descriptions);
  // workflow builder on paid plans (automationsPage.builder).
  automations: {
    en: [
      {
        id: 'examples',
        eyebrow: 'What runs automatically',
        heading: 'Workflow automation examples you can turn on today.',
        body: [
          'Workflow automation means routine steps run by themselves when something happens: an email arrives, a chat ends, a call is scored or a deal stalls. These examples ship with Fineguide as templates on paid plans; each one becomes your own draft, with notes on the canvas saying what to change.',
        ],
        items: [
          { term: 'Route a new email', desc: 'A key account’s email goes straight to the person who owns the account, marked Priority; everyone else’s is sorted into Billing, Support or Sales and filed under that department.' },
          { term: 'Escalate an unanswered email', desc: 'When a day passes with no answer to an email, whoever has it is told, or the account owner gets it when nobody does.' },
          { term: 'After a chat is resolved', desc: 'Each finished chat is sorted into answered, needs follow-up or complaint. A complaint tags the contact and gives the account owner a task due today; a follow-up emails the visitor the next morning to ask whether their question was answered.' },
          { term: 'Quote request from a chat', desc: 'When a visitor asks your assistant for a quote, a task to prepare it lands with your team, due in two hours, and the visitor gets an email saying the quote is on its way.' },
          { term: 'Website form', desc: 'A form on your site posts to the workflow: the contact is found by email or phone, or created, someone gets a task to call within the hour, and the person gets an email that their request arrived.' },
          { term: 'Call summary on the contact', desc: 'When a call is transcribed, a short summary goes on the caller’s contact, and a call-back promised for a date becomes a task due that day.' },
          { term: 'Coaching after a low-scoring call', desc: 'A call that scores under 60 in Voice QA, or fails the rule you pick, gives the QA lead a task to review it with the agent, due in two days.' },
          { term: 'Stale deals, weekday mornings', desc: 'At 9:00 on weekdays, open deals that sat in their stage for more than seven days with no open task get a follow-up task for their owner, and the sales manager hears how many there were.' },
          { term: 'Deal won', desc: 'A won deal goes to your billing system, its owner gets kickoff, setup and check-in tasks, the company is tagged Customer and the contact gets a welcome email.' },
          { term: 'Orders by email', desc: 'An order email’s number, product, quantity and delivery date are read out, a task goes on the Warehouse board due the day before delivery, and the sender is told the order arrived.' },
        ],
        links: [
          { path: '/integrations/n8n/', label: 'n8n integration', desc: 'Run n8n hosted by Fineguide or connect your own, and call its workflows from the assistant.' },
          { path: '/integrations/webhooks/', label: 'Webhooks', desc: 'Send messages, sessions, tickets and collected details to your own systems as they happen.' },
          { path: '/integrations/api-actions/', label: 'Assistant actions', desc: 'Let the assistant call your own API in the middle of a conversation.' },
          { path: '/business-automation/', label: 'AI business automation platform', desc: 'How automations, assistants, calls and the CRM work as one platform.' },
        ],
      },
    ],
  },

  // ── /crm/ ─ links only (the page's own definition and FAQ answer "what is an AI CRM").
  crm: {
    en: [
      {
        id: 'by-business',
        position: 'bottom',
        eyebrow: 'By kind of business',
        heading: 'How different teams use an AI CRM.',
        body: 'The same CRM, set up for the way each business sells: the questions the assistant asks, the pipeline stages and the task types change, the customer record does not.',
        links: [
          { path: '/industries/real-estate/', label: 'CRM for real estate agencies', desc: 'Property enquiries from listings, WhatsApp and the phone, qualified and turned into viewings.' },
          { path: '/chatbot-crm/', label: 'Chatbot CRM', desc: 'A CRM with an AI chatbot built in, writing each conversation onto the contact.' },
          { path: '/industries/ecommerce/', label: 'CRM for online stores', desc: 'Shoppers answered on chat and messaging apps, and kept as customers.' },
          { path: '/ai-call-center/', label: 'Call center CRM', desc: 'Calls, campaigns and call scoring on the same customer record.' },
        ],
      },
    ],
  },

  // ── /industries/real-estate/ ─ the page's own sources (lead.service createInternal, facebook-lead-ads.service, inbox
  // rules, workflow create_task, Google Calendar two-way sync) + campaigns (retries, calling hours).
  'industries/real-estate': {
    en: [
      {
        id: 'examples',
        tone: 'tint',
        eyebrow: 'Real estate examples',
        heading: 'From a listing enquiry to a viewing and a follow-up call.',
        body: 'Three jobs every agency does by hand today, and how they run in Fineguide: taking in leads from listings, booking viewings, and calling back buyers who went quiet.',
        items: [
          { term: 'Lead intake from listings', desc: 'Enquiries from listing sites arrive by email in the shared inbox, where rules route them by sender or subject to the right team. Messages on the website chat, WhatsApp, Instagram and Messenger are answered by the assistant from your listings, and Facebook lead forms create a contact and a deal holding every answer.' },
          { term: 'Qualifying the buyer', desc: 'The assistant asks the questions you set, such as sale or rent, budget, area, rooms and move-in date, and writes each answer into the field of the same name on the contact. A buyer who wrote on Instagram and later on WhatsApp stays one contact.' },
          { term: 'Booking the viewing', desc: 'On paid plans, a workflow turns a qualified enquiry into a deal and a Viewing task for the agent, due the next day. The task syncs to the agent’s Google Calendar, and a change made in the calendar comes back to the CRM. An agency with an online booking system can let the assistant book in it through an action.' },
          { term: 'Follow-up calls', desc: 'An outbound campaign calls back buyers who went quiet, inside the hours you allow and with retries on no answer. Calls to the office number are answered by the AI voice agent, which transfers the caller to the office or saves a callback request as a task.' },
          { term: 'Deals that do not stall', desc: 'Set how long a deal may sit in a stage; past that, the board flags it, and a weekday-morning workflow can give its agent a follow-up task.' },
        ],
      },
    ],
  },

  // ── /industries/ecommerce/ ─ the page's own sources (assistant actions to an order system, handover, lead
  // collection, Instagram/Messenger comments, the free plan).
  'industries/ecommerce': {
    en: [
      {
        id: 'online-store-chatbot',
        tone: 'tint',
        eyebrow: 'AI chatbot for an online store',
        heading: 'What an AI chatbot does for an online store.',
        body: [
          'An AI chatbot for an online store answers shoppers’ questions about products, sizes, delivery, payment and returns at any hour, checks where an order is, and hands refunds and complaints to a person. Fineguide’s store assistant does this on your website chat, WhatsApp, Instagram, Messenger and Telegram, and keeps every shopper in a CRM that comes with it.',
        ],
        items: [
          { term: 'Before the sale', desc: 'Answers about products, stock, sizes and delivery times from your product pages, a catalogue spreadsheet and your policies, in the shopper’s language.' },
          { term: '“Where is my order?”', desc: 'An assistant action asks your shop or order system for the status during the chat and answers with what it returns. Set it up from a cURL command in your platform’s API documentation or from an n8n workflow.' },
          { term: 'Returns and complaints', desc: 'A damaged parcel or a refund request goes to your team with the whole conversation, in the shared inbox, so nobody asks the customer to start again.' },
          { term: 'Shoppers you can reach again', desc: 'On paid plans the assistant asks undecided shoppers for an email or phone number and saves them as contacts with what they were looking for.' },
        ],
        stepsHeading: 'How to add one to your store',
        steps: [
          'Create an assistant and give it your product, delivery and returns pages, plus a product spreadsheet.',
          'Paste the two-line chat script into your store’s theme, and connect WhatsApp, Instagram and Messenger if you sell there.',
          'Add an action that looks up an order in your shop system, and try it in the test panel.',
          'Choose when a conversation goes to your team, then ask the assistant what your customers ask.',
        ],
        links: [
          { path: '/website-ai-chatbot/', label: 'AI chatbot for your website', desc: 'The chat widget, its languages and how to publish it.' },
          { path: '/best/ai-chatbots-for-websites/', label: 'Best AI chatbots for websites', desc: 'Tidio, Intercom, Chatbase and others compared, with sources.' },
        ],
      },
    ],
  },

  // ── /whatsapp-ai-chatbot/ ─ ai-backoffice-api docs/WHATSAPP-COEXISTENCE-STATUS.md (both ways to connect, every plan,
  // a Business-app number never registered again, a reply from the phone pauses the assistant, contacts and six months
  // of chats imported) + src/data/pseo/integrations/whatsapp-business-app.json (app 2.24.17 or newer).
  'whatsapp-ai-chatbot': {
    en: [
      {
        id: 'api-vs-app',
        position: 'bottom',
        tone: 'tint',
        eyebrow: 'WhatsApp Business API vs the app',
        heading: 'WhatsApp Business API or the WhatsApp Business app for a chatbot?',
        body: [
          'An AI chatbot on WhatsApp always runs through the WhatsApp Business Platform, the API that software uses. You do not have to give up the WhatsApp Business app for it: Meta lets a number stay in the app on your phone and connect to the API at the same time. Fineguide connects both ways.',
          'The WhatsApp Business app is the phone app Meta built “with the small business owner in mind”, with greeting and away messages. The Business Platform is Meta’s API for “automated conversational flows” and for connecting back-end systems such as a CRM. Which one you start from decides the steps.',
        ],
        table: {
          caption: 'Connecting a WhatsApp chatbot: a new API number or your WhatsApp Business app number',
          head: ['', 'A number on the API only', 'Your WhatsApp Business app number'],
          rows: [
            ['Good for', 'A new number, or one that is not in the WhatsApp Business app', 'The number customers already have, which you keep answering from your phone'],
            ['In Fineguide', 'Connect WhatsApp, then pick the number and register it with a six-digit PIN', 'Choose “My WhatsApp Business app number” and confirm in the app with a QR code; it is never registered again'],
            ['Your phone', 'The number lives on the API; your team answers in Fineguide’s Messages', 'The app keeps working; a reply typed on the phone pauses the assistant in that chat'],
            ['History', 'Starts empty', 'Contacts from the app and chats from the last six months come in'],
            ['Needs', 'A WhatsApp Business account in Meta Business Suite and admin access', 'WhatsApp Business app 2.24.17 or newer'],
          ],
          note: 'Both ways are on every Fineguide plan, the free plan included. Meta bills your own WhatsApp account for API messages at its own rates.',
        },
        stepsHeading: 'Connect your WhatsApp Business app number',
        steps: [
          'Update the WhatsApp Business app on the phone to version 2.24.17 or newer.',
          'In Fineguide, open the assistant’s Connect Apps, choose WhatsApp, then “My WhatsApp Business app number”.',
          'In Meta’s window, choose your business, enter the number and scan the QR code with the app; agree to share chats and contacts if you want your history.',
          'Back in Fineguide, the WhatsApp card says the number is connected and shows contacts and chats coming in.',
        ],
        links: [{ path: '/integrations/whatsapp-business-app/', label: 'Full guide: an AI assistant on your WhatsApp Business app number', desc: 'What comes over, who answers when you reply from the phone, and what Meta does not sync.' }],
        sources: [
          { title: 'WhatsApp Business app', url: 'https://whatsappbusiness.com/products/business-app/' },
          { title: 'WhatsApp Business Platform', url: 'https://whatsappbusiness.com/products/business-platform/' },
          { title: 'Meta for Developers: onboarding WhatsApp Business app users', url: 'https://developers.facebook.com/docs/whatsapp/embedded-signup/custom-flows/onboarding-business-app-users/' },
        ],
        sourcesRead: READ,
      },
    ],
  },

  // ── /best/call-center-software/ ─ summary cells condensed from the sourced facts in src/data/compare.ts and
  // src/data/compare-pages (aircall-talkdesk, five9, salesforce, zendesk, read on the dates shown per tool on the page).
  'best/call-center-software': {
    en: [
      {
        id: 'summary',
        position: 'top',
        heading: 'Call center software compared at a glance',
        body: 'How each platform connects phone lines, what its AI agent does on calls and how it scores them, in one line each. The full facts, with a source for each, are further down.',
        table: {
          caption: 'Call center software compared: phone lines, AI agents on calls and call scoring',
          head: ['Software', 'Phone lines', 'AI agent on calls', 'Call scoring'],
          highlight: 'Fineguide',
          rows: [
            ['Aircall', 'Its own numbers in 100+ countries; IVR, queues, Power Dialer', 'AI Voice Agents answer, call out and hand off to a rep', 'Scorecards; automated scoring with AI Assist Pro'],
            ['Bitrix24', 'Rented virtual numbers, or your PBX through its SIP connector', 'Not stated as an agent on calls; CoPilot AI for everyday work', 'CoPilot gives each analysed call a script-match score'],
            ['Fineguide', 'Your own carrier or PBX over SIP', 'AI voice agents on inbound and outbound calls in 14 languages; outbound campaigns', 'Voice QA scores every recorded call against your own rules'],
            ['Five9', 'Its own voice network in 140+ countries; predictive and progressive dialing', 'Agentic AI agents and virtual agents on voice and digital channels', 'Agentic Quality Management scores 100% of interactions'],
            ['Salesforce', 'Native voice on the Max edition; other telephony through partners', 'Agentforce Voice agents, handing over with the history', 'The contact center reviews 100% of interactions'],
            ['Talkdesk', 'Numbers in 160+ countries, or ported; outbound dialer', 'Autopilot AI agents on voice and digital, 59+ languages', 'Quality Management evaluates 100% of interactions'],
            ['Zendesk', 'Zendesk numbers, digital lines or your carrier over SIP-IN', 'Voice AI agents answer incoming calls and hand off', 'Zendesk QA add-on scores calls with AutoQA'],
          ],
          note: 'Condensed from each vendor’s own pages; the date each tool’s facts were read is under its entry below. No prices: they change too often to keep right.',
        },
      },
      {
        id: 'ai-call-center-agent',
        position: 'middle',
        tone: 'tint',
        eyebrow: 'AI call center agents',
        heading: 'What is an AI call center agent?',
        body: [
          'An AI call center agent is software that answers and places phone calls in a natural voice, handles routine requests from start to finish and passes the rest to a person with the context. In Fineguide, AI voice agents answer your own numbers over SIP, call lists in outbound campaigns, and every recorded call can be scored in Voice QA.',
          'It does not replace the team; it takes the repetitive calls and the after-hours ones, so people spend their time on the calls that need judgment.',
        ],
        items: [
          { term: 'Answers inbound calls', desc: 'Greets callers it knows from the CRM by first name, answers from your knowledge base and the actions you gave it, in 14 languages, and lets callers interrupt it like a person.' },
          { term: 'Hands off', desc: 'Transfers a caller who asks for a person to your call-center number, inside its hours if you set them, or saves a callback request as a CRM task.' },
          { term: 'Calls out', desc: 'Works through outreach, survey and promotion campaigns inside your calling hours, with retries and callbacks.' },
          { term: 'Is checked like a person', desc: 'Voice QA transcribes and scores recorded calls against each department’s rules, with quotes from the call behind every mark.' },
        ],
        links: [
          { path: '/voice-ai/', label: 'AI phone answering on your own numbers' },
          { path: '/campaigns/', label: 'Outbound calling campaigns' },
          { path: '/call-scoring/', label: 'Voice QA call scoring' },
          { path: '/ai-call-center/', label: 'Fineguide for call centers' },
        ],
      },
    ],
  },

  // ── /best/call-center-qa-software/ ─ Voice QA (voiceQaPage: rules per department, up to 50, weights, scorecards
  // emailed to the agent, quotes + suggestion per rule, dashboards by rule and agent) + the workflow template
  // "Coaching after a low-scoring call".
  'best/call-center-qa-software': {
    en: [
      {
        id: 'auto-qa-coaching',
        position: 'middle',
        tone: 'tint',
        eyebrow: 'Call scoring and coaching',
        heading: 'Call scoring software, auto QA and coaching: how they fit together.',
        body: [
          'Call scoring software checks each recorded call against a checklist and gives the call and the agent a score. Auto QA does that for every call instead of a sample, and coaching software turns the low scores into reviews with the agent. In Fineguide all three run on one platform: Voice QA scores, scorecards and workflows schedule the coaching.',
        ],
        items: [
          { term: 'Your checklist', desc: 'Write the rules per department, up to 50, grouped into categories such as the opening, discovery and compliance, scored equally or with your own weights. A rule the call never gave a chance to apply is left out of the total.' },
          { term: 'Automatic agent scoring', desc: 'Turn on automatic scoring per department and every call that arrives from your phone system, the Android recording app, an upload or the API is scored without anyone opening it.' },
          { term: 'Evidence for each mark', desc: 'Each rule gets a score, the reasoning, three to five quotes from the call and one suggestion, so a coaching talk starts from what was said.' },
          { term: 'Coaching on autopilot', desc: 'The agent’s scorecard can be emailed to them as soon as the call is scored, and a ready workflow gives the QA lead a task to review any call under 60, or one that fails the rule you pick.' },
          { term: 'Where to coach', desc: 'Dashboards by department, agent and rule show which rules the team keeps failing and who is furthest behind, so training goes where it is needed.' },
        ],
        links: [
          { path: '/call-scoring/', label: 'Voice QA: AI call scoring' },
          { path: '/automations/', label: 'Workflow automation' },
          { path: '/blog/coach-call-center-agents-with-voice-qa/', label: 'How to coach call center agents with Voice QA' },
        ],
      },
    ],
  },
};

export function extrasFor(page: string, lang: Lang, position: ExtraPosition): ExtraSection[] {
  return (PAGE_EXTRAS[page]?.[lang] ?? []).filter((s) => (s.position ?? 'top') === position);
}
