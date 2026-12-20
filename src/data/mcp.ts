// The MCP page (/mcp/, /ro/mcp/, /ru/mcp/): connect ChatGPT, Claude, Cursor, VS Code or any MCP client to a
// Fineguide workspace. Every fact here is the server's (ai-backoffice-api apps/backoffice-api/src/modules/mcp-server):
// the address, the sign-in, the tools listed by default (mcp-core-tools.ts) and the action counts by area
// (mcp-catalog.generated.ts, 335 actions). Kept out of the shared i18n files so the page can change on its own.
//
// The landing parts (`landing` in each language: steps, price, proof, fits) say only what this file already said:
// the price is the FAQ's (every plan, Free included; an action uses credits only where the same action in the app
// does; CRM reads and writes use none), seats per plan are the pricing page's (src/i18n/en.ts pricingPlans: Free you
// + 1, Starter you + 3, Business you + 5, Premium you + 10), and the proof figures are this file's own: 335 actions
// (MCP_TOTAL_ACTIONS), about 40 tools listed by default (MCP_TOOL_GROUPS plus the FAQ), 10 areas (MCP_AREA_COUNTS)
// and the clients named in `setup`.
import type { Lang } from '../i18n/utils';
import type { LandingCopy } from './landing/types';

export const MCP_ENDPOINT = 'https://fineguide.ai/api/core/mcp';
export const MCP_TOTAL_ACTIONS = 335;

/** The label the navigation and the footer use for this page. */
export const MCP_NAV_LABEL: Record<Lang, string> = {
  en: 'MCP connectors',
  ro: 'Conectori MCP',
  ru: 'MCP-коннекторы',
};

/** What each default tool does: `read` changes nothing, `change` writes to the workspace, `meta` reaches the rest. */
export type ToolKind = 'read' | 'change' | 'meta';

export const MCP_TOOL_GROUPS: Array<{ key: string; tools: Array<[name: string, kind: ToolKind]> }> = [
  {
    key: 'start',
    tools: [
      ['fineguide_search_actions', 'meta'],
      ['fineguide_run_action', 'meta'],
      ['me_get_profile', 'read'],
      ['crm_search_records', 'read'],
    ],
  },
  {
    key: 'contacts',
    tools: [
      ['crm_list_contacts', 'read'],
      ['crm_get_contact', 'read'],
      ['crm_create_contact', 'change'],
      ['crm_update_contact', 'change'],
      ['crm_comment_on_contact', 'change'],
      ['crm_list_companies', 'read'],
      ['crm_create_company', 'change'],
      ['crm_list_tags', 'read'],
    ],
  },
  {
    key: 'deals',
    tools: [
      ['crm_list_deals', 'read'],
      ['crm_get_deal', 'read'],
      ['crm_create_deal', 'change'],
      ['crm_update_deal', 'change'],
      ['crm_move_deal_stage', 'change'],
      ['crm_set_deal_status', 'change'],
      ['crm_comment_on_deal', 'change'],
      ['crm_list_pipelines', 'read'],
      ['crm_list_pipeline_stages', 'read'],
      ['crm_get_dashboard', 'read'],
    ],
  },
  {
    key: 'tasks',
    tools: [
      ['crm_list_tasks', 'read'],
      ['crm_get_task', 'read'],
      ['crm_create_task', 'change'],
      ['crm_update_task', 'change'],
      ['crm_set_task_status', 'change'],
    ],
  },
  {
    key: 'assistants',
    tools: [
      ['agents_list_assistants', 'read'],
      ['agents_get_assistant', 'read'],
      ['agents_add_answer', 'change'],
      ['agents_list_conversations', 'read'],
      ['agents_search_conversations', 'read'],
      ['agents_get_analytics_overview', 'read'],
    ],
  },
  { key: 'inbox', tools: [['inbox_list_threads', 'read'], ['inbox_get_thread', 'read']] },
  { key: 'workflows', tools: [['workflows_list_workflows', 'read'], ['workflows_list_runs', 'read']] },
  { key: 'voiceqa', tools: [['voiceqa_list_calls', 'read'], ['voiceqa_get_call', 'read'], ['voiceqa_get_dashboard', 'read']] },
];

/** Every action the server reaches, by area (335 in all). */
export const MCP_AREA_COUNTS: Array<[key: string, count: number]> = [
  ['crm', 183],
  ['assistants', 42],
  ['workflows', 26],
  ['voiceqa', 26],
  ['campaigns', 17],
  ['inbox', 16],
  ['billing', 12],
  ['team', 7],
  ['phonesystems', 4],
  ['profile', 2],
];

export interface McpCopy {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; titleAccent: string; subtitle: string; ctaPrimary: string; ctaSecondary: string };
  endpoint: { label: string; note: string; copy: string; copied: string };
  can: { eyebrow: string; heading: string; body: string; items: Array<{ title: string; body: string }> };
  setup: {
    eyebrow: string;
    heading: string;
    body: string;
    clients: Array<{ name: string; steps: string[]; code?: string; codeLabel?: string }>;
  };
  safety: { eyebrow: string; heading: string; body: string; items: Array<{ title: string; body: string }> };
  tools: {
    eyebrow: string;
    heading: string;
    body: string;
    kinds: Record<ToolKind, string>;
    groups: Record<string, string>;
    lines: Record<string, string>;
    allHeading: string;
    allBody: string;
    areas: Record<string, string>;
    total: string;
  };
  faqHeading: string;
  faq: Array<{ q: string; a: string }>;
  contact: { heading: string; body: string; company: string };
  howto: { name: string; steps: string[] };
  finalCta: { heading: string; subtitle: string; primary: string; secondary: string };
  /**
   * The parts every module landing page has (src/data/landing/types.ts). The steps carry no screens: there is no
   * real screenshot of the sign-in, a client listing Fineguide's tools or a result yet, and none is faked.
   */
  landing: Pick<LandingCopy, 'price' | 'proof' | 'fits'> & {
    how: { eyebrow: string; heading: string; body?: string; steps: Array<{ title: string; body: string }> };
  };
}

const en: McpCopy = {
  meta: {
    title: 'CRM MCP Server for ChatGPT, Claude and Cursor | Fineguide',
    description:
      'A CRM MCP server: connect ChatGPT, Claude, Cursor or any MCP client to Fineguide and work in your CRM, assistants, inbox, workflows and Voice QA, as you.',
  },
  hero: {
    eyebrow: 'MCP server',
    title: 'Ask your AI app about a customer,',
    titleAccent: 'and it answers from your CRM.',
    subtitle:
      'Connect ChatGPT, Claude, Cursor, VS Code or any MCP client to Fineguide. Ask it to find a deal, log a call, add a task or check how your assistants are doing, and it does it in your workspace, as you, with exactly your permissions.',
    ctaPrimary: 'Start free',
    ctaSecondary: 'How to connect',
  },
  endpoint: {
    label: 'Server address',
    note: 'Streamable HTTP. Sign in with your Fineguide account (OAuth 2.1), or send an API key.',
    copy: 'Copy',
    copied: 'Copied',
  },
  can: {
    eyebrow: 'What it can do',
    heading: '335 actions across the whole workspace.',
    body: 'The same actions the Fineguide app runs, described for an AI model. Your assistant reads, creates and updates records in one conversation, and every answer comes from your live data.',
    items: [
      { title: 'CRM', body: 'Find, create and update contacts, companies, deals and tasks; move deals through stages; mark them won or lost; comment, tag, merge duplicates and read the sales dashboard.' },
      { title: 'AI assistants and knowledge', body: 'Read and change your assistants and their settings, add websites to their knowledge, manage their documents, and teach them questions and answers.' },
      { title: 'Conversations and analytics', body: "Search what customers asked, see which conversations went to a person, and read each assistant's results, satisfaction and sentiment." },
      { title: 'Workflows', body: 'List, build, test, publish and pause workflows, start one from a template, and see every run and why one failed.' },
      { title: 'Inbox', body: 'Read email threads as you see them in the shared inbox, with their messages, notes, status, assignee and tags.' },
      { title: 'Voice QA', body: 'Read scored calls with their transcripts, rule by rule, plus staff, departments, cases and the dashboard.' },
    ],
  },
  setup: {
    eyebrow: 'Connect',
    heading: 'Connect in a minute.',
    body: 'Add the address in your AI app and sign in with Fineguide when it asks. You choose the organization and whether the app may make changes.',
    clients: [
      {
        name: 'ChatGPT',
        steps: [
          'In ChatGPT on the web, go to Plugins, press + and choose Add custom MCP server.',
          'Name it, paste the address under Connection, choose OAuth, tick I understand and want to continue, then select Create as a plugin.',
          'Sign in with Fineguide and approve the connection.',
          'Custom MCP servers are on ChatGPT Business, Enterprise and Edu; developer mode is no longer needed.',
        ],
      },
      {
        name: 'Claude',
        steps: [
          'Open Customize → Connectors, press +, then Add custom connector.',
          'Paste the address and press Connect, then sign in with Fineguide.',
          'On Team and Enterprise plans an owner adds it once under Organization settings → Connectors.',
        ],
      },
      {
        name: 'Claude Code',
        steps: ['Run this once, then type /mcp in Claude Code to sign in.'],
        code: `claude mcp add --transport http fineguide ${MCP_ENDPOINT}`,
        codeLabel: 'Terminal',
      },
      {
        name: 'Cursor',
        steps: ['Add the server to ~/.cursor/mcp.json (or .cursor/mcp.json in a project), then sign in when Cursor asks.'],
        code: `{\n  "mcpServers": {\n    "fineguide": { "url": "${MCP_ENDPOINT}" }\n  }\n}`,
        codeLabel: 'mcp.json',
      },
      {
        name: 'VS Code (GitHub Copilot)',
        steps: ['Add the server to .vscode/mcp.json, or run MCP: Add Server from the Command Palette and choose HTTP. Start it and sign in.'],
        code: `{\n  "servers": {\n    "fineguide": { "type": "http", "url": "${MCP_ENDPOINT}" }\n  }\n}`,
        codeLabel: '.vscode/mcp.json',
      },
      {
        name: 'Windsurf and other clients',
        steps: [
          'Any client that connects to a remote MCP server over Streamable HTTP works the same way: give it the address and sign in.',
          'A client without OAuth sign-in sends one of your API keys instead (the app: Settings → API keys).',
        ],
        code: 'Authorization: Bearer fgk_…',
        codeLabel: 'Header',
      },
    ],
  },
  safety: {
    eyebrow: 'Sign-in and safety',
    heading: 'It acts as you, never more.',
    body: 'A connection is you, in one organization. Fineguide checks every action the way it checks a click in the app.',
    items: [
      { title: 'Your own account', body: 'Sign in with your Fineguide account through OAuth 2.1 with PKCE. The AI app never sees your password.' },
      { title: 'Your permissions, your plan', body: 'Every action runs with your role and module permissions, your plan’s modules and your credits. The app lists only the tools you may use.' },
      { title: 'One organization, read-only if you like', body: 'You pick the organization when you connect, and can turn off changes so the app only reads.' },
      { title: 'Disconnect any time', body: 'Remove Fineguide in your AI app’s own connector settings, or revoke access in Fineguide: an app signed in with your account is cut off when you revoke it, and an API key stops working once deleted, which can take up to an hour to take effect.' },
    ],
  },
  tools: {
    eyebrow: 'Tools',
    heading: 'The tools your AI sees first.',
    body: 'Forty tools: the actions people use most, plus two that reach everything else. Search finds any of the 335 actions by what it does, and Run action runs it, so your AI app keeps a short tool list.',
    kinds: { read: 'reads', change: 'changes', meta: 'every action' },
    groups: {
      start: 'Start here',
      contacts: 'Contacts and companies',
      deals: 'Deals and pipelines',
      tasks: 'Tasks',
      assistants: 'AI assistants and conversations',
      inbox: 'Inbox',
      workflows: 'Workflows',
      voiceqa: 'Voice QA',
    },
    lines: {
      fineguide_search_actions: 'Finds any Fineguide action by what it does, with its arguments.',
      fineguide_run_action: 'Runs any action by its name, as you.',
      me_get_profile: 'Who you are: name, email and role.',
      crm_search_records: 'Finds tasks and deals by number (TSK-21, DEAL-7) or by words in the title.',
      crm_list_contacts: 'Lists and searches contacts, with phones, tags and company.',
      crm_get_contact: "One contact's details, with their deals.",
      crm_create_contact: 'Creates a contact; a known email updates that contact instead.',
      crm_update_contact: "Changes a contact's details.",
      crm_comment_on_contact: "Adds a comment to a contact's timeline; mentioned teammates are notified.",
      crm_list_companies: 'Lists and searches companies, with how many contacts each has.',
      crm_create_company: 'Creates a company.',
      crm_list_tags: 'The CRM tags, with their colours.',
      crm_list_deals: 'Lists deals with stage, value, status, owner, contact and tasks.',
      crm_get_deal: 'One deal: value, stage, status, owner, contact, company and custom fields.',
      crm_create_deal: 'Creates a deal in a pipeline.',
      crm_update_deal: "Changes a deal's name, value, owner, expected close and custom fields.",
      crm_move_deal_stage: 'Moves a deal to another stage of its pipeline.',
      crm_set_deal_status: 'Marks a deal won, lost or open again.',
      crm_comment_on_deal: "Adds a comment to a deal's timeline.",
      crm_list_pipelines: 'The deal pipelines, and which is the default.',
      crm_list_pipeline_stages: "A pipeline's stages in order, with their probability.",
      crm_get_dashboard: 'The CRM home for a period: won, lost, open pipeline and what needs attention.',
      crm_list_tasks: 'Lists and searches tasks, with status, priority, due date and assignee.',
      crm_get_task: 'One task with everything on it.',
      crm_create_task: 'Creates a task.',
      crm_update_task: "Changes a task's title, details, due date, priority, assignee or status.",
      crm_set_task_status: 'Moves a task to another status, such as done.',
      agents_list_assistants: "Lists the organization's AI assistants.",
      agents_get_assistant: 'One assistant with its role, model and settings.',
      agents_add_answer: 'Teaches an assistant a question and its answer.',
      agents_list_conversations: 'Conversations, newest first, with rating and handoff to a person.',
      agents_search_conversations: 'Finds conversations and messages by what was said.',
      agents_get_analytics_overview: "How an assistant's conversations went: resolution, satisfaction and sentiment.",
      inbox_list_threads: 'Email threads you can see, with status, assignee, mailbox and tags.',
      inbox_get_thread: 'One thread whole: every message, its notes and status.',
      workflows_list_workflows: 'Workflows with their trigger and status.',
      workflows_list_runs: "A workflow's runs, and why one failed.",
      voiceqa_list_calls: 'Scored calls with agent, client, department, score and sentiment.',
      voiceqa_get_call: 'One call whole: transcript, rule-by-rule scores and recommendations.',
      voiceqa_get_dashboard: 'Voice QA statistics for a period, by department and rule category.',
    },
    allHeading: 'Every action, by area',
    allBody: 'Add ?tools=all to the address and your app lists every action as its own tool.',
    areas: {
      crm: 'CRM: contacts, companies, deals, pipelines, tasks, tags, comments, custom fields and duplicates',
      assistants: 'AI assistants, knowledge, conversations and analytics',
      workflows: 'Workflows, runs, tests and templates',
      voiceqa: 'Voice QA: calls, staff, departments, rules and cases',
      campaigns: 'Campaigns and segments',
      inbox: 'Inbox: threads, mailboxes and views',
      billing: 'Plan, usage and invoices',
      team: 'Team and departments',
      phonesystems: 'Phone systems: connections and the SIP address',
      profile: 'Your profile',
    },
    total: 'In all',
  },
  faqHeading: 'Questions',
  faq: [
    {
      q: 'What can my AI do in Fineguide through MCP?',
      a: 'It can work across the workspace: find, create and update contacts, companies, deals and tasks, move deals through the pipeline, comment, manage your AI assistants and their knowledge, search conversations and read their analytics, build and test workflows, and read your inbox threads and Voice QA calls. 335 actions in all.',
    },
    {
      q: 'Can the AI see or change more than I can?',
      a: 'No. Every action runs as you, in the organization you chose, with your role, your module permissions and your plan, exactly as in the app. You can make a connection read-only, and disconnect it any time from your AI app’s own connector settings, or by revoking its API key in Fineguide.',
    },
    {
      q: 'Which AI apps work with it?',
      a: 'Any app that connects to a remote MCP server over Streamable HTTP: ChatGPT, Claude, Claude Code, Cursor, VS Code with GitHub Copilot, Windsurf and others. Apps that sign in with OAuth just need the address; others send one of your Fineguide API keys.',
    },
    {
      q: 'Does it cost anything?',
      a: 'The MCP server is part of every Fineguide plan, Free included. An action uses credits only where the same action in the app does; reading and changing CRM records uses none.',
    },
    {
      q: 'Why does my app show about 40 tools when there are 335 actions?',
      a: 'Many AI apps work best with a short tool list, so the server lists the most used actions plus Search actions and Run action, which reach all the others. Add ?tools=all to the address to list every action as its own tool.',
    },
  ],
  contact: {
    heading: 'Questions about connecting?',
    body: 'Write to ops@fineguide.ai or call +1 408 313 8452.',
    company: 'Fineguide is a product of EightCell Labs, Inc.',
  },
  howto: {
    name: 'Connect an AI app to Fineguide over MCP',
    steps: [
      `Copy the Fineguide MCP server address: ${MCP_ENDPOINT}`,
      'Add it as a custom MCP server or connector in your AI app (ChatGPT, Claude, Cursor, VS Code or another MCP client).',
      'Sign in with your Fineguide account, pick the organization and choose whether the app may make changes.',
      'Ask your AI to work in Fineguide: find a deal, add a task, or check how your assistants are doing.',
    ],
  },
  landing: {
    how: {
      eyebrow: 'How it works',
      heading: 'Connected in a minute, working from the first question.',
      body: 'Nothing to install on the Fineguide side. You add one address to the AI app you already use.',
      steps: [
        { title: 'Copy the address', body: `Copy the server address, ${MCP_ENDPOINT}, from this page.` },
        { title: 'Add it to your AI app', body: 'Add it as a custom connector or MCP server in ChatGPT, Claude, Claude Code, Cursor, VS Code or another MCP client. The steps for each are below.' },
        { title: 'Sign in with Fineguide', body: 'Sign in with your Fineguide account, pick the organization, and choose whether the app may make changes or only read.' },
        { title: 'Ask in plain words', body: 'Ask it to find a deal, add a task or check how your assistants are doing. It answers from your live data, as you.' },
      ],
    },
    price: {
      eyebrow: 'What it costs',
      heading: 'On every plan, Free included.',
      body: 'Each person connects with their own account, so a plan covers as many people as it has seats. Reading and changing CRM records uses no credits; an action uses credits only where the same action in the app does.',
      rows: [
        { plan: 1, covers: 'You and 3 teammates can each connect their AI app. The plan’s 3,000 credits are only for actions that use credits in the app too.' },
        { plan: 2, covers: 'You and 5 teammates can each connect their AI app. The plan’s 8,000 credits are only for actions that use credits in the app too.' },
        { plan: 3, covers: 'You and 10 teammates can each connect their AI app. The plan’s 25,000 credits are only for actions that use credits in the app too.' },
      ],
      note: 'The Free plan includes the MCP server for you and one teammate, with no card needed. Your AI app’s own subscription is separate.',
      link: 'See every plan',
    },
    proof: {
      eyebrow: 'What it reaches',
      heading: 'Built on the same actions as the app.',
      facts: [
        { value: String(MCP_TOTAL_ACTIONS), label: 'actions your AI app can run, the same ones the Fineguide app runs' },
        { value: '40', label: 'tools listed first, so apps that cap their tool list still work' },
        { value: String(MCP_AREA_COUNTS.length), label: 'areas: CRM, assistants, workflows, Voice QA, campaigns, inbox and more' },
        { value: '0', label: 'credits to read and change CRM records' },
      ],
    },
    fits: {
      eyebrow: 'Part of one platform',
      heading: 'One connection reaches every part of Fineguide you use.',
      body: 'Your AI app works with the same records your team sees in the app, with your permissions.',
      items: [
        { name: 'CRM', desc: 'Find, create and update contacts, companies, deals and tasks, move deals through stages and comment on them.', href: '/crm' },
        { name: 'Automations', desc: 'List, build, test, publish and pause workflows, and see every run and why one failed.', href: '/automations' },
        { name: 'AI assistants', desc: 'Change your assistants’ settings, add websites to their knowledge and teach them questions and answers.', href: '/ai-assistants' },
      ],
    },
  },
  finalCta: {
    heading: 'Bring your workspace into every AI conversation.',
    subtitle: 'Create a free Fineguide account, then connect your AI app in a minute.',
    primary: 'Start free',
    secondary: 'Talk to us',
  },
};

const ro: McpCopy = {
  meta: {
    title: 'Server MCP pentru CRM: ChatGPT, Claude și Cursor | Fineguide',
    description:
      'Server MCP pentru CRM: conectați ChatGPT, Claude, Cursor sau orice client MCP la Fineguide și lucrează în CRM, asistenți, inbox, fluxuri și Voice QA, în numele dumneavoastră.',
  },
  hero: {
    eyebrow: 'Server MCP',
    title: 'Întrebați aplicația AI despre un client,',
    titleAccent: 'și răspunde din CRM-ul dumneavoastră.',
    subtitle:
      'Conectați ChatGPT, Claude, Cursor, VS Code sau orice client MCP la Fineguide. Cereți-i să găsească o tranzacție, să noteze un apel, să adauge o sarcină sau să verifice cum merg asistenții, iar el o face în spațiul dumneavoastră de lucru, în numele dvs. și exact cu permisiunile pe care le aveți.',
    ctaPrimary: 'Începeți gratuit',
    ctaSecondary: 'Cum vă conectați',
  },
  endpoint: {
    label: 'Adresa serverului',
    note: 'Streamable HTTP. Vă autentificați cu contul Fineguide (OAuth 2.1) sau trimiteți o cheie API.',
    copy: 'Copiați',
    copied: 'Copiat',
  },
  can: {
    eyebrow: 'Ce poate face',
    heading: '335 acțiuni în tot spațiul de lucru.',
    body: 'Aceleași acțiuni pe care le rulează aplicația Fineguide, descrise pentru un model AI. Asistentul dumneavoastră citește, creează și actualizează înregistrări într-o singură conversație, iar fiecare răspuns vine din datele dvs. reale.',
    items: [
      { title: 'CRM', body: 'Găsește, creează și actualizează contacte, companii, tranzacții și sarcini; mută tranzacțiile între etape; le marchează câștigate sau pierdute; comentează, etichetează, unește duplicatele și citește panoul de vânzări.' },
      { title: 'Asistenți AI și cunoștințe', body: 'Citește și modifică asistenții și setările lor, adaugă site-uri la cunoștințele lor, le gestionează documentele și îi învață întrebări și răspunsuri.' },
      { title: 'Conversații și analitică', body: 'Caută ce au întrebat clienții, vede care conversații au ajuns la un om și citește rezultatele, satisfacția și sentimentul fiecărui asistent.' },
      { title: 'Fluxuri de lucru', body: 'Listează, construiește, testează, publică și oprește fluxuri, pornește unul dintr-un șablon și vede fiecare rulare și de ce a eșuat.' },
      { title: 'Inbox', body: 'Citește firele de email așa cum le vedeți în inboxul comun, cu mesajele, notițele, starea, responsabilul și etichetele lor.' },
      { title: 'Voice QA', body: 'Citește apelurile evaluate cu transcrierile lor, regulă cu regulă, plus personalul, departamentele, cazurile și panoul de bord.' },
    ],
  },
  setup: {
    eyebrow: 'Conectare',
    heading: 'Vă conectați într-un minut.',
    body: 'Adăugați adresa în aplicația dumneavoastră AI și autentificați-vă cu Fineguide când vi se cere. Dumneavoastră alegeți organizația și dacă aplicația poate face modificări.',
    clients: [
      {
        name: 'ChatGPT',
        steps: [
          'În ChatGPT pe web, mergeți la Plugins, apăsați + și alegeți Add custom MCP server.',
          'Dați-i un nume, lipiți adresa la Connection, alegeți OAuth, bifați I understand and want to continue, apoi selectați Create as a plugin.',
          'Autentificați-vă cu Fineguide și aprobați conexiunea.',
          'Serverele MCP personalizate sunt disponibile în ChatGPT Business, Enterprise și Edu; modul dezvoltator nu mai este necesar.',
        ],
      },
      {
        name: 'Claude',
        steps: [
          'Deschideți Customize → Connectors, apăsați +, apoi Add custom connector.',
          'Lipiți adresa, apăsați Connect și autentificați-vă cu Fineguide.',
          'Pe planurile Team și Enterprise, un proprietar îl adaugă o singură dată în Organization settings → Connectors.',
        ],
      },
      {
        name: 'Claude Code',
        steps: ['Rulați o dată comanda, apoi scrieți /mcp în Claude Code ca să vă autentificați.'],
        code: `claude mcp add --transport http fineguide ${MCP_ENDPOINT}`,
        codeLabel: 'Terminal',
      },
      {
        name: 'Cursor',
        steps: ['Adăugați serverul în ~/.cursor/mcp.json (sau .cursor/mcp.json într-un proiect), apoi autentificați-vă când vă cere Cursor.'],
        code: `{\n  "mcpServers": {\n    "fineguide": { "url": "${MCP_ENDPOINT}" }\n  }\n}`,
        codeLabel: 'mcp.json',
      },
      {
        name: 'VS Code (GitHub Copilot)',
        steps: ['Adăugați serverul în .vscode/mcp.json sau rulați MCP: Add Server din Command Palette și alegeți HTTP. Porniți-l și autentificați-vă.'],
        code: `{\n  "servers": {\n    "fineguide": { "type": "http", "url": "${MCP_ENDPOINT}" }\n  }\n}`,
        codeLabel: '.vscode/mcp.json',
      },
      {
        name: 'Windsurf și alți clienți',
        steps: [
          'Orice client care se conectează la un server MCP la distanță prin Streamable HTTP funcționează la fel: îi dați adresa și vă autentificați.',
          'Un client fără autentificare OAuth trimite în schimb una dintre cheile dumneavoastră API (în aplicație: Settings → API keys).',
        ],
        code: 'Authorization: Bearer fgk_…',
        codeLabel: 'Antet',
      },
    ],
  },
  safety: {
    eyebrow: 'Autentificare și siguranță',
    heading: 'Lucrează în numele dumneavoastră, niciodată mai mult.',
    body: 'O conexiune sunteți dumneavoastră, într-o singură organizație. Fineguide verifică fiecare acțiune la fel cum verifică un clic în aplicație.',
    items: [
      { title: 'Contul dumneavoastră', body: 'Vă autentificați cu contul Fineguide prin OAuth 2.1 cu PKCE. Aplicația AI nu vă vede niciodată parola.' },
      { title: 'Permisiunile și planul dumneavoastră', body: 'Fiecare acțiune rulează cu rolul și permisiunile dvs. pe module, cu modulele planului și cu creditele dumneavoastră. Aplicația vede doar instrumentele pe care le puteți folosi.' },
      { title: 'O organizație, doar citire dacă vreți', body: 'Alegeți organizația când vă conectați și puteți opri modificările, ca aplicația doar să citească.' },
      { title: 'Deconectare oricând', body: 'Eliminați Fineguide din setările de conectori ale aplicației AI sau revocați accesul în Fineguide: o aplicație conectată cu contul dumneavoastră pierde accesul când îl revocați, iar o cheie API nu mai funcționează după ce o ștergeți, ceea ce poate dura până la o oră.' },
    ],
  },
  tools: {
    eyebrow: 'Instrumente',
    heading: 'Instrumentele pe care AI-ul dumneavoastră le vede primele.',
    body: 'Patruzeci de instrumente: acțiunile folosite cel mai des, plus două care ajung la tot restul. Căutarea găsește oricare dintre cele 335 acțiuni după ce face, iar Run action o rulează, așa că aplicația dumneavoastră AI păstrează o listă scurtă.',
    kinds: { read: 'citește', change: 'modifică', meta: 'orice acțiune' },
    groups: {
      start: 'Începeți aici',
      contacts: 'Contacte și companii',
      deals: 'Tranzacții și pipeline-uri',
      tasks: 'Sarcini',
      assistants: 'Asistenți AI și conversații',
      inbox: 'Inbox',
      workflows: 'Fluxuri de lucru',
      voiceqa: 'Voice QA',
    },
    lines: {
      fineguide_search_actions: 'Găsește orice acțiune Fineguide după ce face, cu argumentele ei.',
      fineguide_run_action: 'Rulează orice acțiune după nume, în numele dumneavoastră.',
      me_get_profile: 'Cine sunteți: nume, email și rol.',
      crm_search_records: 'Găsește sarcini și tranzacții după număr (TSK-21, DEAL-7) sau după cuvinte din titlu.',
      crm_list_contacts: 'Listează și caută contacte, cu telefoane, etichete și companie.',
      crm_get_contact: 'Detaliile unui contact, cu tranzacțiile lui.',
      crm_create_contact: 'Creează un contact; un email cunoscut actualizează acel contact.',
      crm_update_contact: 'Modifică detaliile unui contact.',
      crm_comment_on_contact: 'Adaugă un comentariu în istoricul unui contact; colegii menționați sunt anunțați.',
      crm_list_companies: 'Listează și caută companii, cu numărul de contacte al fiecăreia.',
      crm_create_company: 'Creează o companie.',
      crm_list_tags: 'Etichetele din CRM, cu culorile lor.',
      crm_list_deals: 'Listează tranzacțiile cu etapă, valoare, stare, responsabil, contact și sarcini.',
      crm_get_deal: 'O tranzacție: valoare, etapă, stare, responsabil, contact, companie și câmpuri personalizate.',
      crm_create_deal: 'Creează o tranzacție într-un pipeline.',
      crm_update_deal: 'Modifică numele, valoarea, responsabilul, data estimată și câmpurile unei tranzacții.',
      crm_move_deal_stage: 'Mută o tranzacție în altă etapă a pipeline-ului.',
      crm_set_deal_status: 'Marchează o tranzacție câștigată, pierdută sau din nou deschisă.',
      crm_comment_on_deal: 'Adaugă un comentariu în istoricul unei tranzacții.',
      crm_list_pipelines: 'Pipeline-urile de tranzacții și care este cel implicit.',
      crm_list_pipeline_stages: 'Etapele unui pipeline în ordine, cu probabilitatea lor.',
      crm_get_dashboard: 'Pagina principală a CRM pe o perioadă: câștigate, pierdute, pipeline deschis și ce cere atenție.',
      crm_list_tasks: 'Listează și caută sarcini, cu stare, prioritate, termen și responsabil.',
      crm_get_task: 'O sarcină cu tot ce are.',
      crm_create_task: 'Creează o sarcină.',
      crm_update_task: 'Modifică titlul, detaliile, termenul, prioritatea, responsabilul sau starea unei sarcini.',
      crm_set_task_status: 'Mută o sarcină în altă stare, de exemplu finalizată.',
      agents_list_assistants: 'Listează asistenții AI ai organizației.',
      agents_get_assistant: 'Un asistent cu rolul, modelul și setările lui.',
      agents_add_answer: 'Învață un asistent o întrebare și răspunsul ei.',
      agents_list_conversations: 'Conversațiile, cele mai noi primele, cu evaluarea și predarea către un om.',
      agents_search_conversations: 'Găsește conversații și mesaje după ce s-a spus.',
      agents_get_analytics_overview: 'Cum au mers conversațiile unui asistent: rezolvare, satisfacție și sentiment.',
      inbox_list_threads: 'Firele de email pe care le vedeți, cu stare, responsabil, căsuță și etichete.',
      inbox_get_thread: 'Un fir întreg: fiecare mesaj, notițele și starea lui.',
      workflows_list_workflows: 'Fluxurile de lucru cu declanșatorul și starea lor.',
      workflows_list_runs: 'Rulările unui flux și de ce a eșuat una.',
      voiceqa_list_calls: 'Apelurile evaluate, cu operator, client, departament, scor și sentiment.',
      voiceqa_get_call: 'Un apel întreg: transcriere, scoruri pe fiecare regulă și recomandări.',
      voiceqa_get_dashboard: 'Statisticile Voice QA pe o perioadă, pe departament și categorie de reguli.',
    },
    allHeading: 'Toate acțiunile, pe domenii',
    allBody: 'Adăugați ?tools=all la adresă și aplicația dumneavoastră listează fiecare acțiune ca instrument separat.',
    areas: {
      crm: 'CRM: contacte, companii, tranzacții, pipeline-uri, sarcini, etichete, comentarii, câmpuri personalizate și duplicate',
      assistants: 'Asistenți AI, cunoștințe, conversații și analitică',
      workflows: 'Fluxuri de lucru, rulări, teste și șabloane',
      voiceqa: 'Voice QA: apeluri, personal, departamente, reguli și cazuri',
      campaigns: 'Campanii și segmente',
      inbox: 'Inbox: fire, căsuțe și vizualizări',
      billing: 'Plan, consum și facturi',
      team: 'Echipa și departamentele',
      phonesystems: 'Sisteme telefonice: conexiuni și adresa SIP',
      profile: 'Profilul dumneavoastră',
    },
    total: 'În total',
  },
  faqHeading: 'Întrebări',
  faq: [
    {
      q: 'Ce poate face AI-ul meu în Fineguide prin MCP?',
      a: 'Poate lucra în tot spațiul: găsește, creează și actualizează contacte, companii, tranzacții și sarcini, mută tranzacțiile prin pipeline, comentează, gestionează asistenții AI și cunoștințele lor, caută conversații și le citește analitica, construiește și testează fluxuri și citește firele din inbox și apelurile din Voice QA. 335 acțiuni în total.',
    },
    {
      q: 'Poate AI-ul să vadă sau să modifice mai mult decât mine?',
      a: 'Nu. Fiecare acțiune rulează în numele dumneavoastră, în organizația aleasă, cu rolul, permisiunile pe module și planul dvs., exact ca în aplicație. Puteți face conexiunea doar pentru citire și o puteți deconecta oricând din setările de conectori ale aplicației AI sau revocând cheia API în Fineguide.',
    },
    {
      q: 'Cu ce aplicații AI funcționează?',
      a: 'Cu orice aplicație care se conectează la un server MCP la distanță prin Streamable HTTP: ChatGPT, Claude, Claude Code, Cursor, VS Code cu GitHub Copilot, Windsurf și altele. Aplicațiile cu autentificare OAuth au nevoie doar de adresă; celelalte trimit una dintre cheile dumneavoastră API Fineguide.',
    },
    {
      q: 'Costă ceva?',
      a: 'Serverul MCP face parte din fiecare plan Fineguide, inclusiv Free. O acțiune folosește credite doar acolo unde aceeași acțiune din aplicație folosește; citirea și modificarea înregistrărilor din CRM nu folosesc credite.',
    },
    {
      q: 'De ce aplicația mea arată în jur de 40 de instrumente, deși sunt 335 acțiuni?',
      a: 'Multe aplicații AI lucrează mai bine cu o listă scurtă, așa că serverul listează acțiunile cele mai folosite plus Search actions și Run action, care ajung la toate celelalte. Adăugați ?tools=all la adresă ca să listați fiecare acțiune ca instrument separat.',
    },
  ],
  contact: {
    heading: 'Întrebări despre conectare?',
    body: 'Scrieți la ops@fineguide.ai sau sunați la +1 408 313 8452.',
    company: 'Fineguide este un produs al EightCell Labs, Inc.',
  },
  howto: {
    name: 'Conectați o aplicație AI la Fineguide prin MCP',
    steps: [
      `Copiați adresa serverului MCP Fineguide: ${MCP_ENDPOINT}`,
      'Adăugați-o ca server MCP personalizat sau conector în aplicația dumneavoastră AI (ChatGPT, Claude, Cursor, VS Code sau alt client MCP).',
      'Autentificați-vă cu contul Fineguide, alegeți organizația și dacă aplicația poate face modificări.',
      'Cereți-i AI-ului să lucreze în Fineguide: să găsească o tranzacție, să adauge o sarcină sau să verifice cum merg asistenții.',
    ],
  },
  landing: {
    how: {
      eyebrow: 'Cum funcționează',
      heading: 'Conectat într-un minut, util de la prima întrebare.',
      body: 'Nimic de instalat în Fineguide. Adăugați o singură adresă în aplicația AI pe care o folosiți deja.',
      steps: [
        { title: 'Copiați adresa', body: `Copiați adresa serverului, ${MCP_ENDPOINT}, de pe această pagină.` },
        { title: 'Adăugați-o în aplicația AI', body: 'Adăugați-o ca conector personalizat sau server MCP în ChatGPT, Claude, Claude Code, Cursor, VS Code sau alt client MCP. Pașii pentru fiecare sunt mai jos.' },
        { title: 'Conectați-vă cu Fineguide', body: 'Conectați-vă cu contul Fineguide, alegeți organizația și decideți dacă aplicația poate face modificări sau doar citește.' },
        { title: 'Întrebați cu cuvintele dumneavoastră', body: 'Cereți-i să găsească o tranzacție, să adauge o sarcină sau să verifice cum merg asistenții. Răspunde din datele actuale, în numele dumneavoastră.' },
      ],
    },
    price: {
      eyebrow: 'Cât costă',
      heading: 'În fiecare plan, inclusiv Free.',
      body: 'Fiecare persoană se conectează cu propriul cont, așa că un plan acoperă atâtea persoane câte locuri are. Citirea și modificarea înregistrărilor din CRM nu folosesc credite; o acțiune folosește credite doar acolo unde aceeași acțiune din aplicație folosește.',
      rows: [
        { plan: 1, covers: 'Dumneavoastră și 3 colegi vă puteți conecta fiecare aplicația AI. Cele 3.000 de credite ale planului merg doar pe acțiunile care folosesc credite și în aplicație.' },
        { plan: 2, covers: 'Dumneavoastră și 5 colegi vă puteți conecta fiecare aplicația AI. Cele 8.000 de credite ale planului merg doar pe acțiunile care folosesc credite și în aplicație.' },
        { plan: 3, covers: 'Dumneavoastră și 10 colegi vă puteți conecta fiecare aplicația AI. Cele 25.000 de credite ale planului merg doar pe acțiunile care folosesc credite și în aplicație.' },
      ],
      note: 'Planul Free include serverul MCP pentru dumneavoastră și un coleg, fără card. Abonamentul aplicației AI este separat.',
      link: 'Vedeți toate planurile',
    },
    proof: {
      eyebrow: 'Ce poate folosi',
      heading: 'Construit pe aceleași acțiuni ca aplicația.',
      facts: [
        { value: String(MCP_TOTAL_ACTIONS), label: 'acțiuni pe care le poate rula aplicația AI, aceleași pe care le rulează aplicația Fineguide' },
        { value: '40', label: 'instrumente listate primele, ca să meargă și aplicațiile care limitează lista' },
        { value: String(MCP_AREA_COUNTS.length), label: 'zone: CRM, asistenți, fluxuri, Voice QA, campanii, inbox și altele' },
        { value: '0', label: 'credite pentru a citi și modifica înregistrări din CRM' },
      ],
    },
    fits: {
      eyebrow: 'Parte dintr-o singură platformă',
      heading: 'O singură conexiune ajunge la fiecare parte din Fineguide pe care o folosiți.',
      body: 'Aplicația AI lucrează cu aceleași înregistrări pe care echipa le vede în aplicație, cu permisiunile dumneavoastră.',
      items: [
        { name: 'CRM', desc: 'Găsește, creează și actualizează contacte, companii, tranzacții și sarcini, mută tranzacțiile între etape și le comentează.', href: '/crm' },
        { name: 'Automatizări', desc: 'Listează, construiește, testează, publică și oprește fluxuri și arată fiecare rulare și de ce a eșuat una.', href: '/automations' },
        { name: 'Asistenți AI', desc: 'Modifică setările asistenților, adaugă site-uri la cunoștințele lor și îi învață întrebări și răspunsuri.', href: '/ai-assistants' },
      ],
    },
  },
  finalCta: {
    heading: 'Aduceți spațiul dumneavoastră de lucru în fiecare conversație cu AI.',
    subtitle: 'Creați un cont Fineguide gratuit, apoi conectați aplicația dumneavoastră AI într-un minut.',
    primary: 'Începeți gratuit',
    secondary: 'Vorbiți cu noi',
  },
};

const ru: McpCopy = {
  meta: {
    title: 'MCP-сервер для CRM: ChatGPT, Claude и Cursor | Fineguide',
    description:
      'MCP-сервер для CRM: подключите ChatGPT, Claude, Cursor или любой MCP-клиент к Fineguide и работайте в CRM, ассистентах, почте и Voice QA от своего имени.',
  },
  hero: {
    eyebrow: 'MCP-сервер',
    title: 'Спросите ИИ-приложение о клиенте,',
    titleAccent: 'и оно ответит по данным вашей CRM.',
    subtitle:
      'Подключите ChatGPT, Claude, Cursor, VS Code или любой MCP-клиент к Fineguide. Попросите найти сделку, записать звонок, добавить задачу или проверить, как работают ваши ассистенты, и он сделает это в вашем пространстве, от вашего имени и ровно с вашими правами.',
    ctaPrimary: 'Начать бесплатно',
    ctaSecondary: 'Как подключить',
  },
  endpoint: {
    label: 'Адрес сервера',
    note: 'Streamable HTTP. Вход через аккаунт Fineguide (OAuth 2.1) или по API-ключу.',
    copy: 'Копировать',
    copied: 'Скопировано',
  },
  can: {
    eyebrow: 'Что он умеет',
    heading: '335 действий во всём пространстве.',
    body: 'Те же действия, что выполняет приложение Fineguide, описанные для ИИ-модели. Ассистент читает, создаёт и обновляет записи в одном диалоге, и каждый ответ основан на ваших живых данных.',
    items: [
      { title: 'CRM', body: 'Находит, создаёт и обновляет контакты, компании, сделки и задачи; переводит сделки по этапам; отмечает их выигранными или проигранными; комментирует, ставит теги, объединяет дубли и читает дашборд продаж.' },
      { title: 'ИИ-ассистенты и знания', body: 'Читает и меняет ассистентов и их настройки, добавляет сайты в их знания, управляет документами и учит их вопросам и ответам.' },
      { title: 'Диалоги и аналитика', body: 'Ищет, о чём спрашивали клиенты, показывает, какие диалоги перешли к человеку, и читает результаты, удовлетворённость и тональность каждого ассистента.' },
      { title: 'Сценарии', body: 'Показывает, создаёт, тестирует, публикует и приостанавливает сценарии, запускает их из шаблона и показывает каждый запуск и причину сбоя.' },
      { title: 'Почта', body: 'Читает почтовые переписки так, как вы видите их в общем ящике: сообщения, заметки, статус, ответственного и теги.' },
      { title: 'Voice QA', body: 'Читает оценённые звонки с расшифровками и оценками по каждому правилу, а также сотрудников, отделы, кейсы и дашборд.' },
    ],
  },
  setup: {
    eyebrow: 'Подключение',
    heading: 'Подключение за минуту.',
    body: 'Добавьте адрес в своё ИИ-приложение и войдите через Fineguide, когда оно попросит. Вы выбираете организацию и разрешаете или нет изменения.',
    clients: [
      {
        name: 'ChatGPT',
        steps: [
          'В ChatGPT в браузере откройте Plugins, нажмите + и выберите Add custom MCP server.',
          'Задайте имя, вставьте адрес в поле Connection, выберите OAuth, отметьте I understand and want to continue и нажмите Create as a plugin.',
          'Войдите через Fineguide и подтвердите подключение.',
          'Свои MCP-серверы доступны в ChatGPT Business, Enterprise и Edu; режим разработчика больше не нужен.',
        ],
      },
      {
        name: 'Claude',
        steps: [
          'Откройте Customize → Connectors, нажмите +, затем Add custom connector.',
          'Вставьте адрес, нажмите Connect и войдите через Fineguide.',
          'В тарифах Team и Enterprise владелец один раз добавляет его в Organization settings → Connectors.',
        ],
      },
      {
        name: 'Claude Code',
        steps: ['Выполните команду один раз, затем введите /mcp в Claude Code, чтобы войти.'],
        code: `claude mcp add --transport http fineguide ${MCP_ENDPOINT}`,
        codeLabel: 'Терминал',
      },
      {
        name: 'Cursor',
        steps: ['Добавьте сервер в ~/.cursor/mcp.json (или .cursor/mcp.json в проекте) и войдите, когда Cursor попросит.'],
        code: `{\n  "mcpServers": {\n    "fineguide": { "url": "${MCP_ENDPOINT}" }\n  }\n}`,
        codeLabel: 'mcp.json',
      },
      {
        name: 'VS Code (GitHub Copilot)',
        steps: ['Добавьте сервер в .vscode/mcp.json или выполните MCP: Add Server в Command Palette и выберите HTTP. Запустите его и войдите.'],
        code: `{\n  "servers": {\n    "fineguide": { "type": "http", "url": "${MCP_ENDPOINT}" }\n  }\n}`,
        codeLabel: '.vscode/mcp.json',
      },
      {
        name: 'Windsurf и другие клиенты',
        steps: [
          'Любой клиент, который подключается к удалённому MCP-серверу по Streamable HTTP, работает так же: укажите адрес и войдите.',
          'Клиент без входа через OAuth отправляет вместо этого один из ваших API-ключей (в приложении: Settings → API keys).',
        ],
        code: 'Authorization: Bearer fgk_…',
        codeLabel: 'Заголовок',
      },
    ],
  },
  safety: {
    eyebrow: 'Вход и безопасность',
    heading: 'Действует от вашего имени — и не больше.',
    body: 'Подключение — это вы в одной организации. Fineguide проверяет каждое действие так же, как клик в приложении.',
    items: [
      { title: 'Ваш собственный аккаунт', body: 'Вход через аккаунт Fineguide по OAuth 2.1 с PKCE. ИИ-приложение никогда не видит ваш пароль.' },
      { title: 'Ваши права и ваш тариф', body: 'Каждое действие выполняется с вашей ролью и правами на модули, модулями вашего тарифа и вашими кредитами. Приложение видит только те инструменты, которые вам доступны.' },
      { title: 'Одна организация, при желании только чтение', body: 'Вы выбираете организацию при подключении и можете запретить изменения, чтобы приложение только читало.' },
      { title: 'Отключение в любой момент', body: 'Удалите Fineguide в настройках коннекторов самого ИИ-приложения или отзовите доступ в Fineguide: приложение, вошедшее через ваш аккаунт, теряет доступ при отзыве, а API-ключ перестаёт работать после удаления, на что может уйти до часа.' },
    ],
  },
  tools: {
    eyebrow: 'Инструменты',
    heading: 'Инструменты, которые ваш ИИ видит первыми.',
    body: 'Сорок инструментов: самые частые действия и ещё два, которые открывают всё остальное. Поиск находит любое из 335 действий по описанию, а Run action его выполняет, поэтому список инструментов в приложении остаётся коротким.',
    kinds: { read: 'читает', change: 'изменяет', meta: 'любое действие' },
    groups: {
      start: 'С чего начать',
      contacts: 'Контакты и компании',
      deals: 'Сделки и воронки',
      tasks: 'Задачи',
      assistants: 'ИИ-ассистенты и диалоги',
      inbox: 'Почта',
      workflows: 'Сценарии',
      voiceqa: 'Voice QA',
    },
    lines: {
      fineguide_search_actions: 'Находит любое действие Fineguide по тому, что оно делает, с его аргументами.',
      fineguide_run_action: 'Выполняет любое действие по имени от вашего имени.',
      me_get_profile: 'Кто вы: имя, email и роль.',
      crm_search_records: 'Находит задачи и сделки по номеру (TSK-21, DEAL-7) или словам в названии.',
      crm_list_contacts: 'Список и поиск контактов с телефонами, тегами и компанией.',
      crm_get_contact: 'Данные контакта и его сделки.',
      crm_create_contact: 'Создаёт контакт; известный email обновляет этот контакт.',
      crm_update_contact: 'Меняет данные контакта.',
      crm_comment_on_contact: 'Добавляет комментарий в историю контакта; упомянутые коллеги получают уведомление.',
      crm_list_companies: 'Список и поиск компаний с числом контактов в каждой.',
      crm_create_company: 'Создаёт компанию.',
      crm_list_tags: 'Теги CRM и их цвета.',
      crm_list_deals: 'Список сделок: этап, сумма, статус, ответственный, контакт и задачи.',
      crm_get_deal: 'Одна сделка: сумма, этап, статус, ответственный, контакт, компания и поля.',
      crm_create_deal: 'Создаёт сделку в воронке.',
      crm_update_deal: 'Меняет название, сумму, ответственного, ожидаемую дату и поля сделки.',
      crm_move_deal_stage: 'Переводит сделку на другой этап воронки.',
      crm_set_deal_status: 'Отмечает сделку выигранной, проигранной или снова открытой.',
      crm_comment_on_deal: 'Добавляет комментарий в историю сделки.',
      crm_list_pipelines: 'Воронки сделок и какая из них основная.',
      crm_list_pipeline_stages: 'Этапы воронки по порядку и их вероятность.',
      crm_get_dashboard: 'Главная CRM за период: выигранные, проигранные, открытая воронка и что требует внимания.',
      crm_list_tasks: 'Список и поиск задач со статусом, приоритетом, сроком и исполнителем.',
      crm_get_task: 'Одна задача со всеми данными.',
      crm_create_task: 'Создаёт задачу.',
      crm_update_task: 'Меняет название, описание, срок, приоритет, исполнителя или статус задачи.',
      crm_set_task_status: 'Переводит задачу в другой статус, например «готово».',
      agents_list_assistants: 'Список ИИ-ассистентов организации.',
      agents_get_assistant: 'Один ассистент: роль, модель и настройки.',
      agents_add_answer: 'Учит ассистента вопросу и ответу.',
      agents_list_conversations: 'Диалоги, сначала новые, с оценкой и передачей человеку.',
      agents_search_conversations: 'Находит диалоги и сообщения по тому, что было сказано.',
      agents_get_analytics_overview: 'Как прошли диалоги ассистента: решение, удовлетворённость и тональность.',
      inbox_list_threads: 'Доступные вам переписки со статусом, ответственным, ящиком и тегами.',
      inbox_get_thread: 'Переписка целиком: все сообщения, заметки и статус.',
      workflows_list_workflows: 'Сценарии с их триггером и статусом.',
      workflows_list_runs: 'Запуски сценария и причина сбоя.',
      voiceqa_list_calls: 'Оценённые звонки: оператор, клиент, отдел, оценка и тональность.',
      voiceqa_get_call: 'Звонок целиком: расшифровка, оценки по правилам и рекомендации.',
      voiceqa_get_dashboard: 'Статистика Voice QA за период по отделу и категории правил.',
    },
    allHeading: 'Все действия по разделам',
    allBody: 'Добавьте ?tools=all к адресу, и приложение покажет каждое действие отдельным инструментом.',
    areas: {
      crm: 'CRM: контакты, компании, сделки, воронки, задачи, теги, комментарии, поля и дубли',
      assistants: 'ИИ-ассистенты, знания, диалоги и аналитика',
      workflows: 'Сценарии, запуски, тесты и шаблоны',
      voiceqa: 'Voice QA: звонки, сотрудники, отделы, правила и кейсы',
      campaigns: 'Кампании и сегменты',
      inbox: 'Почта: переписки, ящики и представления',
      billing: 'Тариф, расход и счета',
      team: 'Команда и отделы',
      phonesystems: 'Телефония: подключения и SIP-адрес',
      profile: 'Ваш профиль',
    },
    total: 'Всего',
  },
  faqHeading: 'Вопросы',
  faq: [
    {
      q: 'Что мой ИИ может делать в Fineguide через MCP?',
      a: 'Работать во всём пространстве: находить, создавать и обновлять контакты, компании, сделки и задачи, вести сделки по воронке, комментировать, управлять ИИ-ассистентами и их знаниями, искать диалоги и читать их аналитику, создавать и тестировать сценарии, читать переписки из почты и звонки из Voice QA. Всего 335 действий.',
    },
    {
      q: 'Может ли ИИ видеть или менять больше, чем я?',
      a: 'Нет. Каждое действие выполняется от вашего имени, в выбранной организации, с вашей ролью, правами на модули и вашим тарифом — точно как в приложении. Подключение можно сделать только для чтения и отключить в любой момент в настройках коннекторов самого ИИ-приложения или отозвав API-ключ в Fineguide.',
    },
    {
      q: 'С какими ИИ-приложениями это работает?',
      a: 'С любым приложением, которое подключается к удалённому MCP-серверу по Streamable HTTP: ChatGPT, Claude, Claude Code, Cursor, VS Code с GitHub Copilot, Windsurf и другими. Приложениям со входом через OAuth нужен только адрес; остальные отправляют один из ваших API-ключей Fineguide.',
    },
    {
      q: 'Это платно?',
      a: 'MCP-сервер входит во все тарифы Fineguide, включая Free. Действие тратит кредиты только там, где их тратит то же действие в приложении; чтение и изменение записей CRM кредитов не тратит.',
    },
    {
      q: 'Почему приложение показывает около 40 инструментов, если действий 335?',
      a: 'Многие ИИ-приложения лучше работают с коротким списком, поэтому сервер показывает самые частые действия плюс Search actions и Run action, которые открывают все остальные. Добавьте ?tools=all к адресу, чтобы показать каждое действие отдельным инструментом.',
    },
  ],
  contact: {
    heading: 'Вопросы о подключении?',
    body: 'Пишите на ops@fineguide.ai или звоните +1 408 313 8452.',
    company: 'Fineguide — продукт EightCell Labs, Inc.',
  },
  howto: {
    name: 'Подключение ИИ-приложения к Fineguide по MCP',
    steps: [
      `Скопируйте адрес MCP-сервера Fineguide: ${MCP_ENDPOINT}`,
      'Добавьте его как свой MCP-сервер или коннектор в ИИ-приложении (ChatGPT, Claude, Cursor, VS Code или другом MCP-клиенте).',
      'Войдите через аккаунт Fineguide, выберите организацию и решите, может ли приложение вносить изменения.',
      'Попросите ИИ поработать в Fineguide: найти сделку, добавить задачу или проверить, как работают ассистенты.',
    ],
  },
  landing: {
    how: {
      eyebrow: 'Как это работает',
      heading: 'Подключение за минуту, польза с первого вопроса.',
      body: 'В Fineguide ничего не нужно устанавливать. Вы добавляете один адрес в ИИ-приложение, которым уже пользуетесь.',
      steps: [
        { title: 'Скопируйте адрес', body: `Скопируйте адрес сервера, ${MCP_ENDPOINT}, с этой страницы.` },
        { title: 'Добавьте его в ИИ-приложение', body: 'Добавьте его как свой коннектор или MCP-сервер в ChatGPT, Claude, Claude Code, Cursor, VS Code или другом MCP-клиенте. Шаги для каждого ниже.' },
        { title: 'Войдите через Fineguide', body: 'Войдите в аккаунт Fineguide, выберите организацию и решите, может ли приложение вносить изменения или только читать.' },
        { title: 'Спрашивайте своими словами', body: 'Попросите найти сделку, добавить задачу или проверить, как работают ассистенты. Ответ строится на актуальных данных, от вашего имени.' },
      ],
    },
    price: {
      eyebrow: 'Сколько стоит',
      heading: 'Во всех тарифах, включая Free.',
      body: 'Каждый подключается со своим аккаунтом, поэтому тариф покрывает столько людей, сколько в нём мест. Чтение и изменение записей CRM не тратит кредиты; действие тратит кредиты только там, где их тратит то же действие в приложении.',
      rows: [
        { plan: 1, covers: 'Вы и 3 коллеги можете подключить каждый своё ИИ-приложение. 3 000 кредитов тарифа идут только на действия, которые тратят кредиты и в приложении.' },
        { plan: 2, covers: 'Вы и 5 коллег можете подключить каждый своё ИИ-приложение. 8 000 кредитов тарифа идут только на действия, которые тратят кредиты и в приложении.' },
        { plan: 3, covers: 'Вы и 10 коллег можете подключить каждый своё ИИ-приложение. 25 000 кредитов тарифа идут только на действия, которые тратят кредиты и в приложении.' },
      ],
      note: 'Тариф Free включает MCP-сервер для вас и одного коллеги, без карты. Подписка на само ИИ-приложение оплачивается отдельно.',
      link: 'Все тарифы',
    },
    proof: {
      eyebrow: 'Что доступно',
      heading: 'На тех же действиях, что и приложение.',
      facts: [
        { value: String(MCP_TOTAL_ACTIONS), label: 'действий, которые может выполнить ИИ-приложение, те же, что выполняет приложение Fineguide' },
        { value: '40', label: 'инструментов в списке по умолчанию, чтобы работали и приложения с ограничением списка' },
        { value: String(MCP_AREA_COUNTS.length), label: 'разделов: CRM, ассистенты, сценарии, Voice QA, кампании, почта и другие' },
        { value: '0', label: 'кредитов на чтение и изменение записей CRM' },
      ],
    },
    fits: {
      eyebrow: 'Часть одной платформы',
      heading: 'Одно подключение открывает все части Fineguide, которыми вы пользуетесь.',
      body: 'ИИ-приложение работает с теми же записями, что команда видит в приложении, и с вашими правами.',
      items: [
        { name: 'CRM', desc: 'Находит, создаёт и обновляет контакты, компании, сделки и задачи, ведёт сделки по этапам и комментирует их.', href: '/crm' },
        { name: 'Автоматизации', desc: 'Показывает, создаёт, тестирует, публикует и приостанавливает сценарии, показывает каждый запуск и причину сбоя.', href: '/automations' },
        { name: 'ИИ-ассистенты', desc: 'Меняет настройки ассистентов, добавляет сайты в их знания и учит их вопросам и ответам.', href: '/ai-assistants' },
      ],
    },
  },
  finalCta: {
    heading: 'Ваше рабочее пространство — в каждом разговоре с ИИ.',
    subtitle: 'Создайте бесплатный аккаунт Fineguide и подключите своё ИИ-приложение за минуту.',
    primary: 'Начать бесплатно',
    secondary: 'Связаться с нами',
  },
};

export const MCP_COPY: Record<Lang, McpCopy> = { en, ro, ru };
