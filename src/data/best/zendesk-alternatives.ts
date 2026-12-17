import type { BestGuide } from './types';

// Facts per tool come from src/data/compare.ts (vendor pages, dated per tool; Help Scout and Gorgias from
// src/data/best/vendors.ts, read 2026-12-17). This file only says who each tool suits. Zendesk itself is not a pick:
// the copy says what it is, from its own facts (src/data/compare-pages/zendesk.ts).
// Target: "zendesk competitors", "companies like zendesk", "companies similar to zendesk", "best zendesk apps".
// /alternatives/zendesk/ (five help desks, a capability table) and /compare/zendesk/ (Fineguide vs Zendesk) link here.
const guide: BestGuide = {
  slug: 'zendesk-alternatives',
  updated: '2026-12-17',
  rows: ['ai', 'channels', 'phone'],
  picks: [
    {
      id: 'fineguide',
      bestFor: {
        en: 'Small and mid-size teams that want one AI assistant on website chat, messaging apps, email and live inbound and outbound phone calls, with a team inbox, a CRM and call scoring on the same customer record, and that may keep Zendesk for tickets.',
        ro: 'Echipele mici și mijlocii care vor un singur asistent AI pe chatul de pe site, în aplicațiile de mesagerie, pe email și la apeluri în direct, primite și efectuate, cu un inbox de echipă, un CRM și evaluarea apelurilor pe aceeași fișă de client, și care pot păstra Zendesk pentru tichete.',
        ru: 'Малым и средним командам, которым нужен один ИИ-ассистент в чате на сайте, мессенджерах, почте и на живых входящих и исходящих звонках, с общим inbox, CRM и оценкой звонков в одной карточке клиента, — в том числе тем, кто оставляет Zendesk для тикетов.',
      },
    },
    {
      id: 'freshdesk',
      compare: 'freshdesk',
      bestFor: {
        en: 'Support teams that want the closest like-for-like ticketing desk, with Freddy AI agents on chat and email, a self-service portal and a phone line with IVR from the same vendor.',
        ro: 'Echipele de suport care vor cel mai apropiat helpdesk cu tichete de același tip, cu agenți AI Freddy pe chat și email, un portal de autoservire și o linie telefonică cu IVR de la același furnizor.',
        ru: 'Службам поддержки, которым нужен самый близкий аналог хелпдеска с тикетами: ИИ-агенты Freddy в чате и почте, портал самообслуживания и телефония с IVR от того же производителя.',
      },
    },
    {
      id: 'gorgias',
      bestFor: {
        en: 'Online stores on Shopify that want support and sales in one view, with an AI Agent that answers shoppers and recommends products, and order data beside every ticket.',
        ro: 'Magazinele online pe Shopify care vor suportul și vânzările într-o singură vedere, cu un AI Agent care răspunde cumpărătorilor și recomandă produse, și datele comenzii lângă fiecare tichet.',
        ru: 'Интернет-магазинам на Shopify, которым нужны поддержка и продажи в одном окне: AI Agent отвечает покупателям и рекомендует товары, а данные заказа видны рядом с каждым тикетом.',
      },
    },
    {
      id: 'help-scout',
      bestFor: {
        en: 'Small teams that live in email and want a simple shared inbox with chat, SMS and social messages, plus the Scout AI agent on chat and email.',
        ro: 'Echipele mici care lucrează mai ales pe email și vor un inbox comun simplu, cu chat, SMS și mesaje din rețelele sociale, plus agentul AI Scout pe chat și email.',
        ru: 'Небольшим командам, которые живут в почте и хотят простой общий inbox с чатом, SMS и сообщениями из соцсетей, плюс ИИ-агента Scout в чате и почте.',
      },
    },
    {
      id: 'hubspot',
      compare: 'hubspot',
      bestFor: {
        en: 'Companies that already run marketing and sales on HubSpot and want service, live chat and calling in the same CRM, with the Customer Agent across chat, email, forms and calling.',
        ro: 'Companiile care fac deja marketing și vânzări în HubSpot și vor ca serviciul cu clienții, chatul live și apelurile să fie în același CRM, cu Customer Agent pe chat, email, formulare și apeluri.',
        ru: 'Компаниям, которые уже ведут маркетинг и продажи в HubSpot и хотят, чтобы сервис, онлайн-чат и звонки были в той же CRM, с Customer Agent в чате, почте, формах и звонках.',
      },
    },
    {
      id: 'intercom',
      compare: 'intercom',
      bestFor: {
        en: 'Support teams that want an AI agent to answer first on every channel, with Fin on chat, email, WhatsApp, SMS, social and phone, inside a full help desk with ticketing.',
        ro: 'Echipele de suport care vor ca un agent AI să răspundă primul pe toate canalele, cu Fin pe chat, email, WhatsApp, SMS, rețele sociale și telefon, într-un helpdesk complet, cu tichete.',
        ru: 'Службам поддержки, которым нужен ИИ-агент, отвечающий первым во всех каналах: Fin в чате, почте, WhatsApp, SMS, соцсетях и телефоне внутри полноценного хелпдеска с тикетами.',
      },
    },
    {
      id: 'salesforce',
      compare: 'salesforce',
      bestFor: {
        en: 'Large organisations that want service, sales and a contact center on one enterprise platform, with Agentforce AI agents on the web, in apps and on the phone.',
        ro: 'Organizațiile mari care vor serviciul cu clienții, vânzările și un contact center pe o singură platformă enterprise, cu agenți AI Agentforce pe web, în aplicații și la telefon.',
        ru: 'Крупным организациям, которым нужны сервис, продажи и контакт-центр на одной корпоративной платформе, с ИИ-агентами Agentforce на сайте, в приложениях и по телефону.',
      },
    },
    {
      id: 'tidio',
      compare: 'tidio',
      bestFor: {
        en: 'Small businesses and online stores that want live chat, email and messaging apps in one inbox with ticketing, and the Lyro AI agent on chat; Lyro Connect can also add Lyro to an existing Zendesk.',
        ro: 'Firmele mici și magazinele online care vor chat live, email și aplicații de mesagerie într-un singur inbox cu tichete și agentul AI Lyro pe chat; Lyro Connect poate aduce Lyro și într-un Zendesk existent.',
        ru: 'Малому бизнесу и интернет-магазинам, которым нужны онлайн-чат, почта и мессенджеры в одном inbox с тикетами и ИИ-агент Lyro в чате; Lyro Connect может добавить Lyro и в уже работающий Zendesk.',
      },
    },
    {
      id: 'trengo',
      compare: 'respond-io-trengo',
      bestFor: {
        en: 'Small and mid-size teams that talk to customers mostly on WhatsApp and social apps and want an omnichannel inbox rather than a ticket queue, with an AI agent and a voice add-on.',
        ro: 'Echipele mici și mijlocii care vorbesc cu clienții mai ales pe WhatsApp și în rețelele sociale și vor un inbox omnicanal în loc de o coadă de tichete, cu un agent AI și un add-on de voce.',
        ru: 'Малым и средним командам, которые общаются с клиентами в основном в WhatsApp и соцсетях и хотят омниканальный inbox вместо очереди тикетов, с ИИ-агентом и голосовым дополнением.',
      },
    },
  ],
  related: [
    { path: '/alternatives/zendesk', label: { en: 'Zendesk alternatives: five help desks in one table', ro: 'Alternative la Zendesk: cinci helpdeskuri într-un tabel', ru: 'Альтернативы Zendesk: пять хелпдесков в одной таблице' } },
    { path: '/compare/zendesk', label: { en: 'Fineguide vs Zendesk, row by row', ro: 'Fineguide vs Zendesk, rând cu rând', ru: 'Fineguide против Zendesk, строка за строкой' } },
    { path: '/help-desk', label: { en: 'AI help desk and ticketing', ro: 'Helpdesk cu AI și tichete', ru: 'Хелпдеск с ИИ и тикетами' } },
    { path: '/best/ai-customer-service-software', label: { en: 'The best AI customer service software', ro: 'Cel mai bun software de customer service cu AI', ru: 'Лучшие программы для поддержки клиентов с ИИ' } },
    { path: '/messages', label: { en: 'Messages & Inbox: one team inbox for chat and email', ro: 'Mesaje și Inbox: un singur inbox de echipă pentru chat și email', ru: 'Сообщения и Inbox: общий inbox команды для чатов и почты' } },
  ],
  summary: {
    en: 'Zendesk alternatives and competitors: Fineguide, Freshdesk, Gorgias, Help Scout, HubSpot, Intercom, Salesforce, Tidio and Trengo, with their AI agents, channels and phone calls.',
    ro: 'Alternative și concurenți Zendesk: Fineguide, Freshdesk, Gorgias, Help Scout, HubSpot, Intercom, Salesforce, Tidio și Trengo, cu agenții AI, canalele și apelurile fiecăruia.',
    ru: 'Альтернативы и конкуренты Zendesk: Fineguide, Freshdesk, Gorgias, Help Scout, HubSpot, Intercom, Salesforce, Tidio и Trengo — их ИИ-агенты, каналы и звонки.',
  },
  copy: {
    en: {
      meta: {
        title: 'Best Zendesk alternatives and competitors (2026) | Fineguide',
        description: 'Zendesk competitors compared for 2026: Fineguide, Freshdesk, Gorgias, Help Scout, HubSpot, Intercom, Salesforce, Tidio and Trengo, with sourced facts.',
      },
      crumb: 'Best Zendesk alternatives',
      h1: 'Zendesk competitors: the best Zendesk alternatives',
      h1Accent: ' for 2026',
      shortAnswer:
        'Zendesk’s main competitors are Freshdesk, Intercom, Help Scout, HubSpot, Salesforce, Gorgias, Tidio, Trengo and Fineguide. Freshdesk is the closest like-for-like help desk; Intercom leads with an AI agent on every channel; Help Scout suits small email-first teams; Gorgias suits Shopify stores; HubSpot and Salesforce suit teams already on their CRM. Fineguide puts AI on chat, email and live phone calls with a CRM, and can send tickets into Zendesk.',
      definition: {
        heading: 'What is Zendesk, and what makes a company a Zendesk competitor?',
        body:
          'Zendesk is a mature customer service suite: ticketing, help centers that can be localised in 40+ languages, AI agents across messaging, email and voice, Zendesk voice with its own phone numbers and IVR, Zendesk QA as an add-on and more than 1,000 marketplace apps. A Zendesk competitor is any tool a support team can run instead of it for the same job: answering customers on email, chat, messaging apps and the phone from one place, with an AI agent answering first and a person taking over.',
      },
      more: [
        {
          heading: 'Which companies are similar to Zendesk?',
          body:
            'The companies most similar to Zendesk are the other ticket-based help desks: Freshdesk (Freshworks), Help Scout and Zoho Desk. Next come support platforms built around an AI agent and a messenger, such as Intercom; CRMs with a service module, such as HubSpot and Salesforce; tools for one kind of business, such as Gorgias for online stores; and omnichannel inboxes such as Trengo and Tidio. Fineguide sits across these groups: an AI-first platform with a team inbox, a CRM, AI phone calls and call scoring.',
        },
        {
          heading: 'What to check before you switch',
          body:
            'Write down where your customers actually reach you (email, website chat, WhatsApp, Instagram, the phone) and check each tool covers those channels on the plan you would buy. Then check what its AI agent may do on its own (answer only, or also look up orders and take actions), how it hands a conversation to a person, whether it answers live phone calls, and how you export your tickets and contacts. Zendesk exports tickets, users and organisations as JSON, CSV or XML, so moving is mostly a matter of mapping fields.',
        },
      ],
      method: {
        heading: 'How we chose and compared',
        items: [
          { term: 'Who is in it', desc: 'Tools buyers put beside Zendesk for the same job: ticket-based help desks, AI-first support platforms, CRMs with a service module, an ecommerce help desk and omnichannel inboxes. Zoho Desk is named above but not profiled: its official pages could not be read in English from where we checked.' },
          { term: 'What we compared', desc: 'Three things from each vendor’s own pages: what the AI agent does, which channels it covers, and how it handles phone calls. Nothing from review sites, forums or press releases.' },
          { term: 'What we left out', desc: 'Prices, plans’ prices and trials, which change often. Plan names appear only where a vendor ties a feature to one.' },
          { term: 'How current it is', desc: 'Each tool shows the date its facts were read. When a vendor changes its product, write to contact@fineguide.ai and we correct the page.' },
        ],
      },
      listHeading: 'The Zendesk alternatives, one by one',
      glanceHeading: 'Which Zendesk competitor suits whom',
      faq: [
        { q: 'Who are Zendesk’s main competitors?', a: 'The tools most often weighed against Zendesk are Freshdesk, Intercom, Help Scout, Zoho Desk, HubSpot, Salesforce, Gorgias, Tidio and Trengo. Fineguide competes for teams that want AI on chat, email and live phone calls with a CRM in the same product.' },
        { q: 'What is the best Zendesk alternative for a small business?', a: 'Help Scout suits small teams that mostly answer email; Tidio suits small online businesses centred on live chat; Fineguide suits small teams that also take phone calls and want a CRM. Fineguide has a Free plan with 200 credits and no card needed.' },
        { q: 'Which Zendesk alternative answers phone calls with AI?', a: 'Fineguide’s assistants answer and place live calls over your own phone system (SIP) in 14 languages. Intercom (Fin Voice), Salesforce (Agentforce Voice), Trengo (AI Voice Agent) and Freshdesk (voice bots in Freshcaller) also list AI on calls; Zendesk’s own AI agents for voice require Zendesk voice.' },
        { q: 'Can I keep Zendesk and add AI in front of it?', a: 'Yes. On Fineguide’s paid plans an assistant can send each support request raised in a chat to Zendesk as a ticket in the group you choose, with the chat attached. Tidio’s Lyro Connect and Intercom’s Fin, which can answer from Zendesk content, are other ways to add AI to an existing Zendesk.' },
        { q: 'What are the best Zendesk apps?', a: 'Zendesk Marketplace lists more than 1,000 apps, and which ones are best depends on your stack. Common choices connect a CRM, a phone system, an ecommerce store or an AI agent; for example, Fineguide connects to Zendesk so AI-answered chats and calls can hand tickets to your Zendesk team.' },
        { q: 'Which Zendesk alternative is best for an online store?', a: 'Gorgias is built for ecommerce, with a native Shopify integration and an AI Agent that also recommends products. Tidio is also popular with online stores. Fineguide’s assistants can look up orders through custom actions and answer on the website, WhatsApp and the phone.' },
      ],
      closing: { heading: 'Run AI on chats and calls, with or without Zendesk', body: 'Start Fineguide on the Free plan, no card needed, or book a 30-minute walkthrough on your own support conversations.' },
    },
    ro: {
      meta: {
        title: 'Cele mai bune alternative la Zendesk (2026)',
        description: 'Concurenți Zendesk comparați pentru 2026: Fineguide, Freshdesk, Gorgias, Help Scout, HubSpot, Intercom, Salesforce, Tidio și Trengo, cu surse oficiale.',
      },
      crumb: 'Cele mai bune alternative la Zendesk',
      h1: 'Concurenții Zendesk: cele mai bune alternative la Zendesk',
      h1Accent: ' în 2026',
      shortAnswer:
        'Principalii concurenți ai Zendesk sunt Freshdesk, Intercom, Help Scout, HubSpot, Salesforce, Gorgias, Tidio, Trengo și Fineguide. Freshdesk este cel mai apropiat helpdesk de același tip; Intercom pune un agent AI pe toate canalele; Help Scout se potrivește echipelor mici care lucrează pe email; Gorgias, magazinelor pe Shopify; HubSpot și Salesforce, echipelor care au deja CRM-ul lor. Fineguide pune AI pe chat, email și apeluri în direct, cu un CRM, și poate trimite tichete în Zendesk.',
      definition: {
        heading: 'Ce este Zendesk și ce face dintr-o companie un concurent Zendesk?',
        body:
          'Zendesk este o suită matură de customer service: tichete, centre de ajutor care pot fi traduse în peste 40 de limbi, agenți AI pe mesagerie, email și voce, Zendesk voice cu numere de telefon proprii și IVR, Zendesk QA ca add-on și peste 1.000 de aplicații în marketplace. Un concurent Zendesk este orice instrument pe care o echipă de suport îl poate folosi în locul lui pentru aceeași muncă: să răspundă clienților pe email, chat, aplicații de mesagerie și telefon dintr-un singur loc, cu un agent AI care răspunde primul și un om care preia conversația.',
      },
      more: [
        {
          heading: 'Ce companii seamănă cu Zendesk?',
          body:
            'Cele mai asemănătoare cu Zendesk sunt celelalte helpdeskuri bazate pe tichete: Freshdesk (Freshworks), Help Scout și Zoho Desk. Urmează platformele de suport construite în jurul unui agent AI și al unui messenger, cum este Intercom; CRM-urile cu modul de service, cum sunt HubSpot și Salesforce; instrumentele pentru un anumit tip de afacere, cum este Gorgias pentru magazinele online; și inboxurile omnicanal, cum sunt Trengo și Tidio. Fineguide le traversează: o platformă construită pe AI, cu inbox de echipă, CRM, apeluri AI și evaluarea apelurilor.',
        },
        {
          heading: 'Ce să verificați înainte să schimbați',
          body:
            'Notați pe unde vă contactează efectiv clienții (email, chatul de pe site, WhatsApp, Instagram, telefon) și verificați că instrumentul acoperă aceste canale pe planul pe care l-ați cumpăra. Apoi verificați ce poate face singur agentul AI (doar să răspundă sau și să caute comenzi și să execute acțiuni), cum predă conversația unui om, dacă răspunde la apeluri în direct și cum exportați tichetele și contactele. Zendesk exportă tichetele, utilizatorii și organizațiile în JSON, CSV sau XML, așa că mutarea înseamnă mai ales maparea câmpurilor.',
        },
      ],
      method: {
        heading: 'Cum am ales și comparat',
        items: [
          { term: 'Cine este inclus', desc: 'Instrumentele pe care cumpărătorii le pun lângă Zendesk pentru aceeași muncă: helpdeskuri cu tichete, platforme de suport construite pe AI, CRM-uri cu modul de service, un helpdesk pentru comerț online și inboxuri omnicanal. Zoho Desk este menționat mai sus, dar nu are o fișă: paginile lui oficiale nu au putut fi citite în engleză din locul în care am verificat.' },
          { term: 'Ce am comparat', desc: 'Trei lucruri, de pe paginile oficiale ale fiecărui furnizor: ce face agentul AI, ce canale acoperă și cum lucrează cu apelurile telefonice. Nimic de pe site-uri de recenzii, forumuri sau comunicate de presă.' },
          { term: 'Ce am lăsat deoparte', desc: 'Prețurile, prețurile planurilor și perioadele de probă, care se schimbă des. Numele planurilor apar doar acolo unde furnizorul leagă o funcție de un plan.' },
          { term: 'Cât de actual este', desc: 'La fiecare instrument apare data la care au fost citite informațiile. Dacă un furnizor își schimbă produsul, scrieți-ne la contact@fineguide.ai și corectăm pagina.' },
        ],
      },
      listHeading: 'Alternativele la Zendesk, pe rând',
      glanceHeading: 'Cui i se potrivește fiecare concurent Zendesk',
      faq: [
        { q: 'Care sunt principalii concurenți ai Zendesk?', a: 'Instrumentele puse cel mai des lângă Zendesk sunt Freshdesk, Intercom, Help Scout, Zoho Desk, HubSpot, Salesforce, Gorgias, Tidio și Trengo. Fineguide concurează pentru echipele care vor AI pe chat, email și apeluri în direct, cu un CRM în același produs.' },
        { q: 'Care este cea mai bună alternativă la Zendesk pentru o firmă mică?', a: 'Help Scout se potrivește echipelor mici care răspund mai ales pe email; Tidio, afacerilor online mici axate pe chat live; Fineguide, echipelor mici care preiau și apeluri telefonice și vor un CRM. Fineguide are un plan Free cu 200 de credite, fără card.' },
        { q: 'Ce alternativă la Zendesk răspunde la telefon cu AI?', a: 'Asistenții Fineguide răspund și sună în direct prin propria dumneavoastră centrală (SIP), în 14 limbi. Intercom (Fin Voice), Salesforce (Agentforce Voice), Trengo (AI Voice Agent) și Freshdesk (voice bots în Freshcaller) listează și ei AI la apeluri; agenții AI pentru voce ai Zendesk cer Zendesk voice.' },
        { q: 'Pot păstra Zendesk și pune AI în fața lui?', a: 'Da. Pe planurile plătite Fineguide, un asistent poate trimite fiecare cerere de suport dintr-un chat în Zendesk, ca tichet în grupul ales, cu chatul atașat. Lyro Connect de la Tidio și Fin de la Intercom, care poate răspunde din conținutul Zendesk, sunt alte moduri de a adăuga AI unui Zendesk existent.' },
        { q: 'Care sunt cele mai bune aplicații pentru Zendesk?', a: 'Zendesk Marketplace listează peste 1.000 de aplicații, iar cele mai bune depind de instrumentele pe care le folosiți. Cele alese des conectează un CRM, o centrală telefonică, un magazin online sau un agent AI; de exemplu, Fineguide se conectează la Zendesk, astfel încât chaturile și apelurile la care răspunde AI-ul pot preda tichete echipei din Zendesk.' },
        { q: 'Ce alternativă la Zendesk e cea mai bună pentru un magazin online?', a: 'Gorgias este construit pentru comerțul online, cu integrare nativă Shopify și un AI Agent care recomandă și produse. Tidio este și el folosit des de magazinele online. Asistenții Fineguide pot căuta comenzi prin acțiuni personalizate și răspund pe site, pe WhatsApp și la telefon.' },
      ],
      closing: { heading: 'AI pe chaturi și apeluri, cu sau fără Zendesk', body: 'Începeți cu Fineguide pe planul Free, fără card, sau programați o prezentare de 30 de minute pe conversațiile dumneavoastră de suport.' },
    },
    ru: {
      meta: {
        title: 'Лучшие альтернативы Zendesk (2026)',
        description: 'Конкуренты Zendesk в 2026 году: Fineguide, Freshdesk, Gorgias, Help Scout, HubSpot, Intercom, Salesforce, Tidio и Trengo — сравнение по фактам с источниками.',
      },
      crumb: 'Лучшие альтернативы Zendesk',
      h1: 'Конкуренты Zendesk: лучшие альтернативы Zendesk',
      h1Accent: ' в 2026 году',
      shortAnswer:
        'Главные конкуренты Zendesk — Freshdesk, Intercom, Help Scout, HubSpot, Salesforce, Gorgias, Tidio, Trengo и Fineguide. Freshdesk — самый близкий аналог хелпдеска; Intercom ставит ИИ-агента во все каналы; Help Scout подходит небольшим командам, работающим в почте; Gorgias — магазинам на Shopify; HubSpot и Salesforce — тем, кто уже работает в их CRM. Fineguide ставит ИИ в чат, почту и на живые звонки, с CRM, и умеет отправлять тикеты в Zendesk.',
      definition: {
        heading: 'Что такое Zendesk и кого считают его конкурентом?',
        body:
          'Zendesk — зрелый пакет для поддержки клиентов: тикеты, справочные центры с переводом на 40+ языков, ИИ-агенты в мессенджерах, почте и голосе, Zendesk voice со своими номерами и IVR, Zendesk QA как дополнение и более 1 000 приложений в маркетплейсе. Конкурент Zendesk — любой инструмент, которым команда поддержки может заменить его в той же работе: отвечать клиентам в почте, чате, мессенджерах и по телефону из одного места, где первым отвечает ИИ-агент, а потом подключается человек.',
      },
      more: [
        {
          heading: 'Какие компании похожи на Zendesk?',
          body:
            'Ближе всего к Zendesk другие хелпдески на тикетах: Freshdesk (Freshworks), Help Scout и Zoho Desk. Дальше идут платформы поддержки вокруг ИИ-агента и мессенджера, как Intercom; CRM с модулем сервиса, как HubSpot и Salesforce; инструменты для одного типа бизнеса, как Gorgias для интернет-магазинов; и омниканальные inbox, как Trengo и Tidio. Fineguide стоит на стыке этих групп: платформа, построенная вокруг ИИ, с общим inbox, CRM, ИИ-звонками и оценкой звонков.',
        },
        {
          heading: 'Что проверить перед переходом',
          body:
            'Запишите, где клиенты на самом деле к вам обращаются (почта, чат на сайте, WhatsApp, Instagram, телефон), и проверьте, что инструмент покрывает эти каналы на том тарифе, который вы купите. Затем проверьте, что ИИ-агент может делать сам (только отвечать или ещё искать заказы и выполнять действия), как он передаёт разговор человеку, отвечает ли он на живые звонки и как выгрузить тикеты и контакты. Zendesk выгружает тикеты, пользователей и организации в JSON, CSV или XML, так что переезд — это в основном сопоставление полей.',
        },
      ],
      method: {
        heading: 'Как мы выбирали и сравнивали',
        items: [
          { term: 'Кто вошёл в обзор', desc: 'Инструменты, которые ставят рядом с Zendesk для той же работы: хелпдески с тикетами, платформы поддержки вокруг ИИ, CRM с модулем сервиса, хелпдеск для интернет-торговли и омниканальные inbox. Zoho Desk назван выше, но без отдельной карточки: его официальные страницы не открылись на английском оттуда, где мы проверяли.' },
          { term: 'Что сравнивали', desc: 'Три вещи с официальных страниц каждого производителя: что делает ИИ-агент, какие каналы он покрывает и как устроены звонки. Ничего с сайтов отзывов, форумов и пресс-релизов.' },
          { term: 'Что не включали', desc: 'Цены, стоимость тарифов и пробные периоды — они часто меняются. Названия тарифов упоминаются только там, где производитель привязывает к ним функцию.' },
          { term: 'Насколько свежие данные', desc: 'У каждого инструмента указана дата, когда прочитаны факты. Если производитель изменил продукт, напишите на contact@fineguide.ai — мы исправим страницу.' },
        ],
      },
      listHeading: 'Альтернативы Zendesk по порядку',
      glanceHeading: 'Кому подходит каждый конкурент Zendesk',
      faq: [
        { q: 'Кто главные конкуренты Zendesk?', a: 'Чаще всего рядом с Zendesk рассматривают Freshdesk, Intercom, Help Scout, Zoho Desk, HubSpot, Salesforce, Gorgias, Tidio и Trengo. Fineguide конкурирует за команды, которым нужен ИИ в чате, почте и на живых звонках вместе с CRM в одном продукте.' },
        { q: 'Какая альтернатива Zendesk лучше для малого бизнеса?', a: 'Help Scout подходит небольшим командам, которые в основном отвечают по почте; Tidio — небольшому онлайн-бизнесу вокруг онлайн-чата; Fineguide — небольшим командам, которые ещё и принимают звонки и хотят CRM. У Fineguide есть бесплатный тариф: 200 кредитов, без карты.' },
        { q: 'Какая альтернатива Zendesk отвечает на звонки с помощью ИИ?', a: 'Ассистенты Fineguide принимают и совершают живые звонки через вашу телефонию (SIP) на 14 языках. Intercom (Fin Voice), Salesforce (Agentforce Voice), Trengo (AI Voice Agent) и Freshdesk (голосовые боты во Freshcaller) тоже указывают ИИ на звонках; ИИ-агентам Zendesk для голоса нужен Zendesk voice.' },
        { q: 'Можно оставить Zendesk и поставить ИИ перед ним?', a: 'Да. На платных тарифах Fineguide ассистент может отправлять каждое обращение из чата в Zendesk тикетом в выбранную группу, вместе с перепиской. Lyro Connect от Tidio и Fin от Intercom, который умеет отвечать по материалам Zendesk, — другие способы добавить ИИ к работающему Zendesk.' },
        { q: 'Какие приложения для Zendesk лучшие?', a: 'В Zendesk Marketplace более 1 000 приложений, и лучшие зависят от ваших инструментов. Чаще всего подключают CRM, телефонию, интернет-магазин или ИИ-агента; например, Fineguide подключается к Zendesk, и чаты и звонки, на которые ответил ИИ, могут передавать тикеты вашей команде в Zendesk.' },
        { q: 'Какая альтернатива Zendesk лучше для интернет-магазина?', a: 'Gorgias создан для интернет-торговли: встроенная интеграция с Shopify и AI Agent, который ещё и рекомендует товары. Tidio тоже часто выбирают интернет-магазины. Ассистенты Fineguide умеют искать заказы через собственные действия и отвечают на сайте, в WhatsApp и по телефону.' },
      ],
      closing: { heading: 'ИИ в чатах и на звонках — с Zendesk или без', body: 'Начните с Fineguide на бесплатном тарифе без карты или запишитесь на 30-минутную демонстрацию на ваших обращениях в поддержку.' },
    },
  },
};

export default guide;
