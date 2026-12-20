import type { BestGuide } from './types';

// Facts per tool come from src/data/compare.ts (vendor pages, dated per tool). This file only says who each tool suits.
const guide: BestGuide = {
  slug: 'omnichannel-chatbot-platforms',
  updated: '2026-12-17',
  rows: ['ai', 'channels', 'phone'],
  picks: [
    {
      id: 'fineguide',
      bestFor: {
        en: 'Teams that want one AI assistant on website chat, WhatsApp, Telegram, Instagram, Messenger, email and live phone calls, with the CRM and call scoring on the same customer record.',
        ro: 'Echipele care vor un singur asistent AI pe chatul de pe site, WhatsApp, Telegram, Instagram, Messenger, email și apeluri telefonice în direct, cu CRM-ul și evaluarea apelurilor pe aceeași fișă de client.',
        ru: 'Командам, которым нужен один ИИ-ассистент в чате на сайте, WhatsApp, Telegram, Instagram, Messenger, почте и на живых звонках, с CRM и оценкой звонков в одной карточке клиента.',
      },
    },
    {
      id: 'freshdesk',
      compare: 'freshdesk',
      bestFor: {
        en: 'Support teams that want a ticketing help desk with email, web chat, WhatsApp, Facebook and Instagram in one inbox, and a separate cloud phone product beside it.',
        ro: 'Echipele de suport care vor un helpdesk cu tichete, cu email, chat web, WhatsApp, Facebook și Instagram într-un singur inbox, și un produs separat de telefonie în cloud alături.',
        ru: 'Командам поддержки, которым нужен хелпдеск с тикетами: почта, веб-чат, WhatsApp, Facebook и Instagram в одном inbox, а рядом — отдельный облачный телефон.',
      },
    },
    {
      id: 'intercom',
      compare: 'intercom',
      bestFor: {
        en: 'Larger support teams that want a mature AI agent (Fin) across chat, email, WhatsApp, SMS, social channels and phone, inside a full help desk.',
        ro: 'Echipele de suport mai mari care vor un agent AI matur (Fin) pe chat, email, WhatsApp, SMS, rețele sociale și telefon, într-un helpdesk complet.',
        ru: 'Крупным командам поддержки, которым нужен зрелый ИИ-агент (Fin) в чате, почте, WhatsApp, SMS, соцсетях и телефоне внутри полноценного хелпдеска.',
      },
    },
    {
      id: 'jivo',
      compare: 'jivochat',
      bestFor: {
        en: 'Small teams that want website live chat plus messaging apps such as WhatsApp, Telegram, Instagram and Viber in one operator app, with an AI agent module.',
        ro: 'Echipele mici care vor chat live pe site și aplicații de mesagerie ca WhatsApp, Telegram, Instagram și Viber într-o singură aplicație pentru operatori, cu un modul de agent AI.',
        ru: 'Небольшим командам, которым нужен онлайн-чат на сайте и мессенджеры — WhatsApp, Telegram, Instagram, Viber — в одном приложении оператора, с модулем ИИ-агента.',
      },
    },
    {
      id: 'kommo',
      compare: 'kommo-amocrm',
      bestFor: {
        en: 'Sales teams that sell in messengers and want WhatsApp, Instagram, TikTok, Messenger and Telegram feeding a sales pipeline, with AI agents that reply to incoming messages.',
        ro: 'Echipele de vânzări care vând prin mesagerie și vor ca WhatsApp, Instagram, TikTok, Messenger și Telegram să alimenteze un pipeline de vânzări, cu agenți AI care răspund la mesajele primite.',
        ru: 'Отделам продаж, которые продают в мессенджерах и хотят, чтобы WhatsApp, Instagram, TikTok, Messenger и Telegram вели в воронку, а ИИ-агенты отвечали на входящие.',
      },
    },
    {
      id: 'respond-io',
      compare: 'respond-io-trengo',
      bestFor: {
        en: 'Messaging-heavy teams that want WhatsApp, Instagram, Messenger, Telegram, TikTok, Viber, LINE, WeChat, SMS, email and website chat in one inbox, with AI agents that qualify leads and book appointments.',
        ro: 'Echipele care lucrează mult prin mesagerie și vor WhatsApp, Instagram, Messenger, Telegram, TikTok, Viber, LINE, WeChat, SMS, email și chat pe site într-un singur inbox, cu agenți AI care califică lead-uri și programează întâlniri.',
        ru: 'Командам, которые много работают в мессенджерах и хотят WhatsApp, Instagram, Messenger, Telegram, TikTok, Viber, LINE, WeChat, SMS, почту и чат на сайте в одном inbox, с ИИ-агентами, которые квалифицируют лиды и записывают на встречи.',
      },
    },
    {
      id: 'trengo',
      compare: 'respond-io-trengo',
      bestFor: {
        en: 'Small and mid-size teams that want one omnichannel inbox for WhatsApp, Instagram, Facebook, Telegram, email and website chat, with an AI agent that escalates by their rules and a voice add-on.',
        ro: 'Echipele mici și mijlocii care vor un singur inbox omnicanal pentru WhatsApp, Instagram, Facebook, Telegram, email și chat pe site, cu un agent AI care predă conversația după regulile lor și un add-on de voce.',
        ru: 'Малым и средним командам, которым нужен один омниканальный inbox для WhatsApp, Instagram, Facebook, Telegram, почты и чата на сайте, с ИИ-агентом, который передаёт диалог по их правилам, и голосовым дополнением.',
      },
    },
    {
      id: 'tidio',
      compare: 'tidio',
      bestFor: {
        en: 'Online stores and small businesses that want live chat, email, Instagram, Messenger and WhatsApp in one shared inbox, with the Lyro AI agent answering on chat.',
        ro: 'Magazinele online și firmele mici care vor chat live, email, Instagram, Messenger și WhatsApp într-un singur inbox comun, cu agentul AI Lyro care răspunde pe chat.',
        ru: 'Интернет-магазинам и малому бизнесу, которым нужны онлайн-чат, почта, Instagram, Messenger и WhatsApp в общем inbox, с ИИ-агентом Lyro в чатах.',
      },
    },
    {
      id: 'zendesk',
      compare: 'zendesk',
      bestFor: {
        en: 'Established support organisations that want AI agents on messaging, email and voice in one suite, with ticketing, quality review and many interface languages.',
        ro: 'Organizațiile de suport consacrate care vor agenți AI pe mesagerie, email și voce într-o singură suită, cu tichete, evaluarea calității și multe limbi de interfață.',
        ru: 'Зрелым службам поддержки, которым нужны ИИ-агенты в мессенджерах, почте и голосе в одном пакете, с тикетами, контролем качества и многими языками интерфейса.',
      },
    },
  ],
  fineguidePage: '/messages',
  related: [
    { path: '/omnichannel-chatbot', label: { en: 'Omnichannel AI chatbot: how Fineguide works on every channel', ro: 'Chatbot AI omnicanal: cum funcționează Fineguide pe fiecare canal', ru: 'Омниканальный ИИ-чат-бот: как Fineguide работает во всех каналах' } },
    { path: '/messages', label: { en: 'Messages & Inbox: one team inbox for chat and email', ro: 'Mesaje și Inbox: un singur inbox de echipă pentru chat și email', ru: 'Сообщения и Inbox: общий inbox команды для чатов и почты' } },
    { path: '/ai-assistants', label: { en: 'AI Assistants', ro: 'Asistenți AI', ru: 'ИИ-ассистенты' } },
    { path: '/whatsapp-ai-chatbot', label: { en: 'WhatsApp AI chatbot', ro: 'Chatbot AI pentru WhatsApp', ru: 'ИИ-чат-бот для WhatsApp' } },
  ],
  summary: {
    en: 'Fineguide, Freshdesk, Intercom, JivoChat, Kommo, respond.io, Tidio, Trengo and Zendesk: which channels each covers, where its AI answers and whether it takes calls.',
    ro: 'Fineguide, Freshdesk, Intercom, JivoChat, Kommo, respond.io, Tidio, Trengo și Zendesk: ce canale acoperă fiecare, unde răspunde AI-ul și dacă preia apeluri.',
    ru: 'Fineguide, Freshdesk, Intercom, JivoChat, Kommo, respond.io, Tidio, Trengo и Zendesk: какие каналы покрывает каждый, где отвечает ИИ и есть ли звонки.',
  },
  copy: {
    en: {
      meta: {
        title: 'Best omnichannel chatbot platforms (2026) | Fineguide',
        description: 'Omnichannel chatbot platforms compared for 2026: Fineguide, Freshdesk, Intercom, JivoChat, Kommo, respond.io, Tidio, Trengo and Zendesk, with sources.',
      },
      crumb: 'Best omnichannel chatbot platforms',
      h1: 'Omnichannel chatbot platforms compared:',
      h1Accent: ' nine AI chat tools for 2026',
      shortAnswer:
        'A chatbot platform is omnichannel when one AI assistant answers on your website chat, messaging apps and email from one customer record. The omnichannel chatbot platforms businesses compare most are Fineguide, Freshdesk, Intercom, JivoChat, Kommo, respond.io, Tidio, Trengo and Zendesk. Intercom and Zendesk suit large support teams; respond.io and Trengo suit messaging-heavy teams; Tidio and JivoChat suit small live-chat teams; Kommo suits selling in messengers. In Fineguide one AI assistant answers on website chat, messaging apps and live phone calls, with a CRM on the same record.',
      definition: {
        heading: 'What is an omnichannel chatbot platform?',
        body:
          'An omnichannel chatbot platform is software that runs one AI assistant to answer customers on every channel a business uses (website chat, WhatsApp, Instagram, Messenger, Telegram, email and often phone calls) and keeps one conversation history per customer, so a person who takes over sees everything said before. The difference from a multichannel bot is that one record and one set of rules sit behind all the channels.',
      },
      more: [
        {
          heading: 'What is omnichannel chat?',
          body:
            'Omnichannel chat means customers can write to a business on whichever channel they like (the chat on its website, WhatsApp, Instagram, Messenger, Telegram or email) and the team answers all of it from one place, with one conversation history per customer. When a customer moves from the website to WhatsApp, the AI assistant and the person who takes over still see everything said before, instead of starting again.',
          link: { path: '/messages', label: 'How one team inbox holds every chat and email' },
        },
        {
          heading: 'What is omnichannel conversational AI?',
          body:
            'Omnichannel conversational AI is an AI that holds real conversations, not button menus, on every channel at once: it understands questions in the customer’s own words, answers from the business’s knowledge, asks for missing details and hands over to a person when needed. Some platforms also put it on phone calls, so the same assistant answers in chat and by voice.',
          link: { path: '/omnichannel-chatbot', label: 'See how Fineguide’s omnichannel chatbot works' },
        },
      ],
      method: {
        heading: 'How we chose and compared',
        items: [
          { term: 'Who is in it', desc: 'Platforms buyers put side by side when they look for one AI assistant across chat, messaging apps and email: support suites, live-chat tools and messenger-first CRMs.' },
          { term: 'What we compared', desc: 'Three things from each vendor’s own pages: what the AI agent does, which messaging channels it covers, and whether it handles phone calls. Nothing from review sites, forums or press releases.' },
          { term: 'What we left out', desc: 'Prices, plans’ prices and trials, which change often. Plan names appear only where a vendor ties a feature to one.' },
          { term: 'How current it is', desc: 'Each tool shows the date its facts were read. When a vendor changes its product, write to contact@fineguide.ai and we correct the page.' },
        ],
      },
      listHeading: 'The platforms, one by one',
      glanceHeading: 'Which platform suits whom',
      faq: [
        { q: 'What is the best omnichannel chatbot platform?', a: 'It depends on the team. For a large support operation, Intercom or Zendesk; for a messaging-heavy team, respond.io or Trengo; for a small business centred on website chat, Tidio or JivoChat; for selling in messengers, Kommo; for one AI assistant on chat, messaging apps, email and phone calls with a CRM on the same record, Fineguide.' },
        { q: 'Which omnichannel chatbot also answers phone calls?', a: 'Fineguide’s assistants answer and place live calls over your own phone system (SIP) in 14 languages. Intercom (Fin Voice) and Zendesk (AI agents with Zendesk voice) also put AI on calls; respond.io’s Voice AI Agent answers inbound WhatsApp, Messenger and VoIP calls, and Trengo’s AI Voice Agent answers inbound calls. Freshdesk has voice bots in its separate Freshcaller product.' },
        { q: 'What is the difference between omnichannel and multichannel chat?', a: 'A multichannel tool connects several channels. An omnichannel one also keeps one customer record and one conversation history across them, so the AI and the person who takes over both see what was said on every channel.' },
        { q: 'Which platforms put WhatsApp, Instagram, Messenger and Telegram in one inbox?', a: 'Fineguide, Kommo, JivoChat, respond.io and Trengo list all four; Intercom lists Telegram on its channels page beside WhatsApp, Instagram and Messenger. Tidio, Freshdesk and Zendesk list WhatsApp, Instagram and Messenger.' },
        { q: 'Can an omnichannel chatbot hand the conversation to a person?', a: 'Yes. Intercom, Zendesk, Freshdesk, Tidio, JivoChat, respond.io and Trengo say on their own pages that their AI agents hand the conversation to your team. In Fineguide the hand-over follows rules you set or the customer’s request, and the person sees the whole history on the customer’s record.' },
        { q: 'Is there a free omnichannel chatbot?', a: 'Several platforms have free plans or trials; check each vendor’s pricing page, since terms change often. Fineguide has a Free plan with 200 credits and no card needed.' },
      ],
      closing: { heading: 'One assistant, every channel, one record', body: 'Start Fineguide on the Free plan, no card needed, or book a 30-minute walkthrough on your own channels.' },
    },
    ro: {
      meta: {
        title: 'Cele mai bune platforme de chatbot omnicanal (2026)',
        description: 'Platforme de chatbot omnicanal în 2026: Fineguide, Freshdesk, Intercom, JivoChat, Kommo, respond.io, Tidio, Trengo și Zendesk, cu surse.',
      },
      crumb: 'Cele mai bune platforme de chatbot omnicanal',
      h1: 'Platforme de chatbot omnicanal comparate:',
      h1Accent: ' nouă instrumente de chat AI pentru 2026',
      shortAnswer:
        'O platformă de chatbot este omnicanală când un singur asistent AI răspunde pe chatul de pe site, în aplicațiile de mesagerie și pe email, de pe o singură fișă de client. Platformele de chatbot omnicanal pe care le compară cel mai des firmele sunt Fineguide, Freshdesk, Intercom, JivoChat, Kommo, respond.io, Tidio, Trengo și Zendesk. Intercom și Zendesk se potrivesc echipelor mari de suport; respond.io și Trengo, echipelor care lucrează mult prin mesagerie; Tidio și JivoChat, echipelor mici de chat live; Kommo, vânzărilor prin mesagerie. În Fineguide un singur asistent AI răspunde pe chatul de pe site, în mesagerie și la telefon, cu un CRM pe aceeași fișă.',
      definition: {
        heading: 'Ce este o platformă de chatbot omnicanal?',
        body:
          'O platformă de chatbot omnicanal este un software care rulează un singur asistent AI care răspunde clienților pe fiecare canal folosit de firmă (chat pe site, WhatsApp, Instagram, Messenger, Telegram, email și adesea telefon) și păstrează un singur istoric de conversație pentru fiecare client, astfel încât omul care preia vede tot ce s-a spus înainte. Diferența față de un bot multicanal: în spatele tuturor canalelor stau aceeași fișă și aceleași reguli.',
      },
      more: [
        {
          heading: 'Ce este chatul omnicanal?',
          body:
            'Chatul omnicanal înseamnă că clienții pot scrie unei firme pe canalul pe care îl preferă (chatul de pe site, WhatsApp, Instagram, Messenger, Telegram sau email), iar echipa răspunde la toate dintr-un singur loc, cu un singur istoric de conversație pentru fiecare client. Când un client trece de pe site pe WhatsApp, asistentul AI și omul care preia conversația văd în continuare tot ce s-a spus, fără să o ia de la capăt.',
          link: { path: '/messages', label: 'Cum ține un singur inbox de echipă toate chaturile și emailurile' },
        },
        {
          heading: 'Ce este AI-ul conversațional omnicanal?',
          body:
            'AI-ul conversațional omnicanal este un AI care poartă conversații reale, nu meniuri cu butoane, pe toate canalele deodată: înțelege întrebările spuse cu vorbele clientului, răspunde din cunoștințele firmei, cere detaliile care lipsesc și predă conversația unui om când e nevoie. Unele platforme îl pun și pe apelurile telefonice, astfel încât același asistent răspunde în chat și prin voce.',
          link: { path: '/omnichannel-chatbot', label: 'Vedeți cum funcționează chatbotul omnicanal Fineguide' },
        },
      ],
      method: {
        heading: 'Cum am ales și comparat',
        items: [
          { term: 'Cine este inclus', desc: 'Platformele pe care cumpărătorii le pun alături când caută un singur asistent AI pe chat, mesagerie și email: suite de suport, instrumente de chat live și CRM-uri construite în jurul mesageriei.' },
          { term: 'Ce am comparat', desc: 'Trei lucruri, de pe paginile oficiale ale fiecărui furnizor: ce face agentul AI, ce canale de mesagerie acoperă și dacă preia apeluri telefonice. Nimic de pe site-uri de recenzii, forumuri sau comunicate de presă.' },
          { term: 'Ce am lăsat deoparte', desc: 'Prețurile, prețurile planurilor și perioadele de probă, care se schimbă des. Numele planurilor apar doar acolo unde furnizorul leagă o funcție de un plan.' },
          { term: 'Cât de actual este', desc: 'La fiecare instrument apare data la care au fost citite informațiile. Dacă un furnizor își schimbă produsul, scrieți-ne la contact@fineguide.ai și corectăm pagina.' },
        ],
      },
      listHeading: 'Platformele, pe rând',
      glanceHeading: 'Cui i se potrivește fiecare platformă',
      faq: [
        { q: 'Care este cea mai bună platformă de chatbot omnicanal?', a: 'Depinde de echipă. Pentru o operațiune mare de suport, Intercom sau Zendesk; pentru o echipă care lucrează mult prin mesagerie, respond.io sau Trengo; pentru o firmă mică axată pe chatul de pe site, Tidio sau JivoChat; pentru vânzări prin mesagerie, Kommo; pentru un singur asistent AI pe chat, mesagerie, email și telefon, cu un CRM pe aceeași fișă, Fineguide.' },
        { q: 'Ce chatbot omnicanal răspunde și la telefon?', a: 'Asistenții Fineguide răspund și sună în direct prin propria dumneavoastră centrală telefonică (SIP), în 14 limbi. Intercom (Fin Voice) și Zendesk (agenți AI cu Zendesk voice) pun și ei AI pe apeluri; Voice AI Agent de la respond.io răspunde la apelurile primite pe WhatsApp, Messenger și VoIP, iar AI Voice Agent de la Trengo răspunde la apelurile primite. Freshdesk are boți vocali în produsul separat Freshcaller.' },
        { q: 'Care este diferența dintre chat omnicanal și multicanal?', a: 'Un instrument multicanal conectează mai multe canale. Unul omnicanal păstrează în plus o singură fișă de client și un singur istoric pe toate, așa că AI-ul și omul care preia văd ce s-a spus pe fiecare canal.' },
        { q: 'Ce platforme pun WhatsApp, Instagram, Messenger și Telegram într-un singur inbox?', a: 'Fineguide, Kommo, JivoChat, respond.io și Trengo le listează pe toate patru; Intercom listează Telegram pe pagina canalelor, lângă WhatsApp, Instagram și Messenger. Tidio, Freshdesk și Zendesk listează WhatsApp, Instagram și Messenger.' },
        { q: 'Poate un chatbot omnicanal să predea conversația unui om?', a: 'Da. Intercom, Zendesk, Freshdesk, Tidio, JivoChat, respond.io și Trengo spun pe paginile lor că agenții AI predau conversația echipei. În Fineguide predarea urmează regulile dumneavoastră sau cererea clientului, iar omul vede tot istoricul pe fișa clientului.' },
        { q: 'Există un chatbot omnicanal gratuit?', a: 'Mai multe platforme au planuri gratuite sau perioade de probă; verificați pagina de prețuri a fiecărui furnizor, pentru că condițiile se schimbă des. Fineguide are un plan Free cu 200 de credite, fără card.' },
      ],
      closing: { heading: 'Un asistent, toate canalele, o singură fișă', body: 'Începeți cu Fineguide pe planul Free, fără card, sau programați o prezentare de 30 de minute pe canalele dumneavoastră.' },
    },
    ru: {
      meta: {
        title: 'Лучшие омниканальные платформы чат-ботов (2026)',
        description: 'Омниканальные платформы чат-ботов 2026: Fineguide, Freshdesk, Intercom, JivoChat, Kommo, respond.io, Tidio, Trengo и Zendesk — с источниками.',
      },
      crumb: 'Лучшие омниканальные платформы чат-ботов',
      h1: 'Омниканальные платформы чат-ботов в сравнении:',
      h1Accent: ' девять ИИ-инструментов для чата в 2026 году',
      shortAnswer:
        'Платформа чат-ботов омниканальна, когда один ИИ-ассистент отвечает в чате на сайте, мессенджерах и почте из одной карточки клиента. Чаще всего сравнивают такие омниканальные платформы чат-ботов: Fineguide, Freshdesk, Intercom, JivoChat, Kommo, respond.io, Tidio, Trengo и Zendesk. Intercom и Zendesk подходят крупным службам поддержки; respond.io и Trengo — командам, которые много работают в мессенджерах; Tidio и JivoChat — небольшим командам онлайн-чата; Kommo — продажам в мессенджерах. В Fineguide один ИИ-ассистент отвечает в чате на сайте, мессенджерах и на живых звонках, а CRM работает с той же карточкой.',
      definition: {
        heading: 'Что такое омниканальная платформа чат-ботов?',
        body:
          'Омниканальная платформа чат-ботов — это программа, в которой один ИИ-ассистент отвечает клиентам во всех каналах компании (чат на сайте, WhatsApp, Instagram, Messenger, Telegram, почта, часто и телефон) и ведёт одну историю диалога на клиента, так что сотрудник, который подключается, видит всё сказанное раньше. Отличие от мультиканального бота: за всеми каналами стоят одна карточка и одни правила.',
      },
      more: [
        {
          heading: 'Что такое омниканальный чат?',
          body:
            'Омниканальный чат — это когда клиент пишет компании в любом удобном канале (чат на сайте, WhatsApp, Instagram, Messenger, Telegram или почта), а команда отвечает на всё из одного места, с одной историей диалога на клиента. Если клиент перешёл с сайта в WhatsApp, ИИ-ассистент и сотрудник, который подключился, по-прежнему видят всё сказанное раньше и не начинают заново.',
          link: { path: '/messages', label: 'Как один inbox команды собирает все чаты и письма' },
        },
        {
          heading: 'Что такое омниканальный разговорный ИИ?',
          body:
            'Омниканальный разговорный ИИ — это ИИ, который ведёт настоящий разговор, а не меню из кнопок, сразу во всех каналах: понимает вопросы, заданные своими словами, отвечает по знаниям компании, уточняет недостающее и передаёт разговор человеку, когда нужно. Некоторые платформы ставят его и на телефонные звонки, и тогда один и тот же ассистент отвечает и в чате, и голосом.',
          link: { path: '/omnichannel-chatbot', label: 'Как работает омниканальный чат-бот Fineguide' },
        },
      ],
      method: {
        heading: 'Как мы выбирали и сравнивали',
        items: [
          { term: 'Кто вошёл в обзор', desc: 'Платформы, которые сравнивают, когда ищут одного ИИ-ассистента для чата, мессенджеров и почты: пакеты для поддержки, сервисы онлайн-чата и CRM для продаж в мессенджерах.' },
          { term: 'Что сравнивали', desc: 'Три вещи с официальных страниц каждого производителя: что делает ИИ-агент, какие мессенджеры подключаются и есть ли звонки. Ничего с сайтов отзывов, форумов и пресс-релизов.' },
          { term: 'Что не включали', desc: 'Цены, стоимость тарифов и пробные периоды — они часто меняются. Названия тарифов упоминаются только там, где производитель привязывает к ним функцию.' },
          { term: 'Насколько свежие данные', desc: 'У каждого инструмента указана дата, когда прочитаны факты. Если производитель изменил продукт, напишите на contact@fineguide.ai — мы исправим страницу.' },
        ],
      },
      listHeading: 'Платформы по порядку',
      glanceHeading: 'Кому подходит каждая платформа',
      faq: [
        { q: 'Какая омниканальная платформа чат-ботов лучше?', a: 'Зависит от команды. Для крупной поддержки — Intercom или Zendesk; для команды, которая много работает в мессенджерах, — respond.io или Trengo; для малого бизнеса вокруг чата на сайте — Tidio или JivoChat; для продаж в мессенджерах — Kommo; для одного ИИ-ассистента в чатах, мессенджерах, почте и звонках с CRM в той же карточке — Fineguide.' },
        { q: 'Какой омниканальный чат-бот отвечает и на звонки?', a: 'Ассистенты Fineguide принимают и совершают живые звонки через вашу телефонию (SIP) на 14 языках. Intercom (Fin Voice) и Zendesk (ИИ-агенты с Zendesk voice) тоже ставят ИИ на звонки; Voice AI Agent от respond.io отвечает на входящие звонки в WhatsApp, Messenger и VoIP, а AI Voice Agent от Trengo — на входящие звонки. У Freshdesk голосовые боты — в отдельном продукте Freshcaller.' },
        { q: 'Чем омниканальный чат отличается от мультиканального?', a: 'Мультиканальный сервис подключает несколько каналов. Омниканальный ещё и ведёт одну карточку клиента и одну историю во всех каналах, поэтому ИИ и подключившийся сотрудник видят сказанное везде.' },
        { q: 'Какие платформы собирают WhatsApp, Instagram, Messenger и Telegram в одном inbox?', a: 'Fineguide, Kommo, JivoChat, respond.io и Trengo указывают все четыре; Intercom указывает Telegram на странице каналов рядом с WhatsApp, Instagram и Messenger. Tidio, Freshdesk и Zendesk указывают WhatsApp, Instagram и Messenger.' },
        { q: 'Может ли омниканальный чат-бот передать диалог человеку?', a: 'Да. Intercom, Zendesk, Freshdesk, Tidio, JivoChat, respond.io и Trengo пишут на своих страницах, что их ИИ-агенты передают диалог команде. В Fineguide передача идёт по вашим правилам или по просьбе клиента, и сотрудник видит всю историю в карточке клиента.' },
        { q: 'Есть ли бесплатный омниканальный чат-бот?', a: 'У нескольких платформ есть бесплатные тарифы или пробные периоды; условия часто меняются, смотрите страницу цен производителя. У Fineguide есть бесплатный тариф: 200 кредитов, без карты.' },
      ],
      closing: { heading: 'Один ассистент, все каналы, одна карточка', body: 'Начните с Fineguide на бесплатном тарифе без карты или запишитесь на 30-минутную демонстрацию на ваших каналах.' },
    },
  },
};

export default guide;
