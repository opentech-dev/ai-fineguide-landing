// Vendors that appear in a software guide (src/data/best) but have no /compare/ page of their own. Same shape as the
// `competitors` of src/data/compare-pages/*.ts; compare.ts adds them to COMPETITORS. (No imports; plain data.)
//
// Help Scout and Gorgias: read on 2026-12-17 on helpscout.com and gorgias.com only (see `sources`). Capabilities only:
// no prices, plans' prices, trials, free plans, discounts or billing terms. A row no page we read states is null.

export const competitors = [
  {
    id: 'help-scout',
    name: 'Help Scout',
    url: 'https://www.helpscout.com/',
    checked: '2026-12-17',
    facts: {
      ai: {
        en: 'Scout, an AI agent that answers on website chat, inside web and mobile apps and on email, from your public and private help centers, websites and Google Docs, in over 50 languages; customers can escalate to your team with the context carried over. The inbox adds unlimited AI drafting backed by your sources.',
        ro: 'Scout, un agent AI care răspunde în chatul de pe site, în aplicațiile web și mobile și pe email, din centrele de ajutor publice și private, din site-uri și din documente Google Docs, în peste 50 de limbi; clientul poate cere echipa, iar contextul merge cu el. Inboxul adaugă redactare cu AI nelimitată, bazată pe sursele dumneavoastră.',
        ru: 'Scout — ИИ-агент, который отвечает в чате на сайте, внутри веб- и мобильных приложений и по почте, опираясь на публичные и закрытые справочные центры, сайты и Google Docs, на 50+ языках; клиент может обратиться к вашей команде, и контекст переходит вместе с ним. В inbox есть неограниченные черновики ответов с ИИ по вашим источникам.',
        src: ['envoy', 'inbox'],
      },
      channels: {
        en: 'Email and live chat, SMS, Instagram, Messenger and WhatsApp in one shared inbox.',
        ro: 'Email și chat live, SMS, Instagram, Messenger și WhatsApp într-un singur inbox comun.',
        ru: 'Почта и онлайн-чат, SMS, Instagram, Messenger и WhatsApp в одном общем inbox.',
        src: ['inbox'],
      },
      phone: {
        en: 'The home page lists voice among the inbox channels and the inbox page says teams manage email, chat, text, social and phone in one place. Neither page describes the AI agent on phone calls.',
        ro: 'Pagina principală listează vocea printre canalele inboxului, iar pagina inboxului spune că echipele gestionează emailul, chatul, SMS-urile, rețelele sociale și telefonul într-un singur loc. Niciuna dintre pagini nu descrie agentul AI la apeluri telefonice.',
        ru: 'На главной странице голос указан среди каналов inbox, а на странице inbox сказано, что команды ведут почту, чат, SMS, соцсети и телефон в одном месте. Ни одна из страниц не описывает ИИ-агента на телефонных звонках.',
        src: ['home', 'inbox'],
      },
      callScoring: null,
      languages: null,
      data: null,
    },
    uiLanguages: null,
    dataLocation: null,
    reviewComplaints: [],
    sources: [
      { id: 'home', title: 'Help Scout: Home (Inbox channels, Scout, Copilot)', url: 'https://www.helpscout.com/' },
      { id: 'inbox', title: 'Help Scout: Inbox (channels, AI drafting)', url: 'https://www.helpscout.com/inbox/' },
      { id: 'envoy', title: 'Help Scout: Envoy and the Scout AI agent (channels, sources, escalation, languages)', url: 'https://www.helpscout.com/envoy/' },
    ],
  },
  {
    id: 'gorgias',
    name: 'Gorgias',
    url: 'https://www.gorgias.com/',
    checked: '2026-12-17',
    facts: {
      ai: {
        en: 'An AI Agent built for ecommerce, trained on your brand: it resolves inquiries automatically, recommends products to shoppers, follows your tone, policies and SOPs with built-in guardrails, and hands off to a person with context.',
        ro: 'Un AI Agent construit pentru comerțul online, antrenat pe brandul dumneavoastră: rezolvă automat solicitările, recomandă produse cumpărătorilor, respectă tonul, politicile și procedurile dumneavoastră cu limite integrate și predă conversația unui om, cu tot contextul.',
        ru: 'AI Agent для интернет-торговли, обученный на вашем бренде: сам решает обращения, рекомендует покупателям товары, соблюдает ваш тон, правила и регламенты со встроенными ограничениями и передаёт разговор человеку с контекстом.',
        src: ['home', 'ai-agent'],
      },
      channels: {
        en: 'Email, chat, SMS, WhatsApp, Instagram and Facebook in one view, with a native Shopify integration that shows orders, customers and products beside the ticket.',
        ro: 'Email, chat, SMS, WhatsApp, Instagram și Facebook într-o singură vedere, cu integrare nativă Shopify care arată comenzile, clienții și produsele lângă tichet.',
        ru: 'Почта, чат, SMS, WhatsApp, Instagram и Facebook в одном окне, со встроенной интеграцией Shopify: заказы, клиенты и товары видны рядом с тикетом.',
        src: ['home'],
      },
      phone: {
        en: 'Gorgias Voice: create phone numbers from inside Gorgias, with IVR, call recordings and AI call summaries and transcripts listed among its features. The AI Agent page lists voice support among the agent’s features without describing it.',
        ro: 'Gorgias Voice: numere de telefon create direct din Gorgias, cu IVR, înregistrarea apelurilor și rezumate și transcrieri ale apelurilor făcute cu AI printre funcții. Pagina AI Agent listează suportul vocal printre funcțiile agentului, fără să-l descrie.',
        ru: 'Gorgias Voice: телефонные номера создаются прямо в Gorgias, среди функций указаны IVR, запись звонков и ИИ-саммари и расшифровки звонков. На странице AI Agent голосовая поддержка указана среди функций агента без описания.',
        src: ['voice', 'ai-agent'],
      },
      callScoring: null,
      languages: null,
      data: null,
    },
    uiLanguages: null,
    dataLocation: null,
    reviewComplaints: [],
    sources: [
      { id: 'home', title: 'Gorgias: Home (AI Agent, channels, Shopify integration)', url: 'https://www.gorgias.com/' },
      { id: 'ai-agent', title: 'Gorgias: AI Agent', url: 'https://www.gorgias.com/ai-agent' },
      { id: 'voice', title: 'Gorgias: Voice', url: 'https://www.gorgias.com/products/voice' },
    ],
  },
];
