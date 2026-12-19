/**
 * Copy for the home page (/, /ro/, /ru/). The made languages are translated from the built English page.
 *
 * The page leads with call scoring for sales and service teams of about 10 to 200 people, then the AI phone agent
 * scored the same way, then the rest of the platform as links: call scoring is where clients spend nearly all their
 * usage (growth research, 2026-12-18, ai-fineguide-project docs/marketing/GROWTH-RESEARCH-2026-12.md).
 *
 * Every figure is a fact, read where the comment beside it says. The example call in the hero is marked as an example.
 */
import type { Lang } from '../i18n/utils';

type Rule = { name: string; passed: boolean; comment: string };

export interface HomeCopy {
  hero: { eyebrow: string; title: string; subtitle: string; ctaPrimary: string; ctaSecondary: string };
  example: {
    label: string;
    title: string;
    meta: string;
    score: number;
    /** "out of 100 · 3 of 5 points met" */
    outOf: (met: number, total: number) => string;
    rules: Rule[];
    footnote: string;
    mark: { met: string; missed: string };
  };
  facts: { value: string; label: string }[];
  manager: { eyebrow: string; heading: string; body: string; items: { term: string; desc: string }[]; link: string };
  coaching: { eyebrow: string; heading: string; body: string; link: string; playLabel: string };
  agent: { eyebrow: string; heading: string; body: string; items: { term: string; desc: string }[]; link: string; linkCampaigns: string };
  start: { eyebrow: string; heading: string; body: string; steps: string[]; priceBefore: string; priceAfter: string; priceLink: string };
  more: { eyebrow: string; heading: string; items: { href: string; title: string; desc: string }[] };
  closing: { heading: string; body: string; ctaPrimary: string; ctaSecondary: string };
}

const en: HomeCopy = {
  hero: {
    eyebrow: 'Call scoring for sales and service teams',
    title: 'Know how every call went.',
    subtitle:
      'For teams of 10 to 200 on the phone. Fineguide scores every call against your scorecard and shows which calls need a manager today.',
    ctaPrimary: 'Score 20 of your calls free',
    ctaSecondary: 'Schedule a demo',
  },
  example: {
    label: 'Example',
    title: 'Inbound sales call',
    meta: '6 min 40 s · scorecard of 5 points',
    score: 72,
    outOf: (met, total) => `out of 100 · ${met} of ${total} points met`,
    rules: [
      { name: 'Greeted the caller and said who they are', passed: true, comment: 'Gave the company name and their own in the first line.' },
      { name: 'Asked what the caller needs before naming a price', passed: true, comment: 'Asked about timing and budget first.' },
      { name: 'Explained the price clearly', passed: true, comment: 'Said what is included and what costs extra.' },
      { name: 'Confirmed how to reach the caller', passed: false, comment: 'Did not check the email the offer goes to.' },
      { name: 'Agreed the next step', passed: false, comment: 'The call ended without a time to follow up.' },
    ],
    footnote: 'Every mark comes with the lines from the call behind it.',
    mark: { met: 'Met', missed: 'Missed' },
  },
  facts: [
    // VoiceQaConversation rows transcribed or scored, production, 2026-12-19: 25,994.
    { value: '26,000+', label: 'client calls transcribed and analysed in Fineguide' },
    // The same figure the old home page gave: languages a call-quality report can be written in.
    { value: '30', label: 'languages for scores and coaching notes' },
    // The sources Voice QA imports from today (src/data/call-scoring.ts, sources). Aircall waits for a real account.
    { value: 'Any recording', label: 'Twilio, 3CX, Asterisk, FreePBX, SIP, the Android app, the API or an upload' },
  ],
  manager: {
    eyebrow: 'What a manager gets',
    heading: 'Every call, scored the same way, every day.',
    body: 'A manager can listen to a few calls a day. Fineguide scores all of them, so you see what really happens on the phone.',
    items: [
      { term: 'Your own scorecard', desc: 'Write what a good call sounds like, in plain words, or start from a ready scorecard for sales or service. Each team has its own.' },
      { term: 'The reason for every mark', desc: 'Each point comes back with the lines from the call that earned it and one suggestion for the agent.' },
      { term: 'What needs attention today', desc: 'Each morning, the calls with a low score or a missed point you care about, so you start there and not at the top of a call log.' },
      { term: 'Where the team loses customers', desc: 'Scores by team, agent and scorecard point, over time, so training goes where it is needed.' },
    ],
    link: 'How call scoring works',
  },
  coaching: {
    eyebrow: 'Then coach',
    heading: 'Coach on the exact moment the call went wrong.',
    body: 'Open any scored call in Deep dive: the whole call on one timeline, every lost point where it was lost, and notes your agent hears on their own call.',
    link: 'How call coaching works',
    playLabel: 'Play the 7-minute tour of Deep dive',
  },
  agent: {
    eyebrow: 'AI phone agent',
    heading: 'Put an AI agent on the calls your team cannot take, and score it like your people.',
    body: 'The same scorecard checks the AI’s calls next to your agents’, with the same evidence, so you know whether it is good enough before customers tell you.',
    items: [
      { term: 'Inbound and outbound', desc: 'Answers on your number over SIP, and calls a list for you in an outbound campaign you can pause at any time.' },
      { term: 'In 14 languages', desc: 'It answers in the caller’s language and hands the call to a person when it should.' },
      { term: 'Scored like a person', desc: 'Its recordings go through the same scorecard and the same Needs attention list as everyone else’s.' },
    ],
    link: 'About the AI phone agent',
    linkCampaigns: 'About outbound campaigns',
  },
  start: {
    eyebrow: 'Start this week',
    heading: 'Twenty of your own calls say more than any demo.',
    body: 'The trial runs on real calls from your team, so what you see is your team.',
    steps: [
      'Create your account. It is free and needs no card.',
      'Pick a ready scorecard for sales or service calls, or write your own.',
      'Add 20 calls in your first 14 days: upload them, or connect your phone system.',
      'Read the scores and the calls Needs attention picks out. Choose a plan only if it helps.',
    ],
    priceBefore: 'Paid plans start at ',
    priceAfter: ' a month.',
    priceLink: 'See all plans',
  },
  more: {
    eyebrow: 'Also in Fineguide',
    heading: 'One account for the rest of your customer work.',
    items: [
      { href: '/ai-assistants', title: 'AI assistants', desc: 'Answer customers on your website, WhatsApp, Telegram, Instagram and Messenger.' },
      { href: '/crm', title: 'AI CRM', desc: 'Contacts, companies, deals and tasks, filled in from calls and chats.' },
      { href: '/messages', title: 'Messages and inbox', desc: 'Chat and email in one team inbox, with routing and departments.' },
      { href: '/campaigns', title: 'Campaigns', desc: 'Outbound calls run by your AI agent over a list you choose.' },
      { href: '/automations', title: 'Automations', desc: 'Workflows, webhooks and n8n, so a scored call can start the next step.' },
      { href: '/mcp', title: 'MCP connectors', desc: 'Work with your calls and your CRM from ChatGPT or Claude.' },
    ],
  },
  closing: {
    heading: 'See your own calls scored.',
    body: '20 calls free in your first 14 days, up to 10 minutes each. The account is free and needs no card.',
    ctaPrimary: 'Score 20 of your calls free',
    ctaSecondary: 'Schedule a demo',
  },
};

const ro: HomeCopy = {
  hero: {
    eyebrow: 'Evaluarea apelurilor pentru echipe de vânzări și suport',
    title: 'Aflați cum a decurs fiecare apel.',
    subtitle:
      'Pentru echipe de 10 până la 200 de oameni la telefon. Fineguide evaluează fiecare apel după grila dumneavoastră și arată ce apeluri cer atenția unui manager azi.',
    ctaPrimary: 'Evaluați gratuit 20 de apeluri',
    ctaSecondary: 'Programați o demonstrație',
  },
  example: {
    label: 'Exemplu',
    title: 'Apel de vânzări primit',
    meta: '6 min 40 s · grilă de 5 puncte',
    score: 72,
    outOf: (met, total) => `din 100 · ${met} din ${total} puncte îndeplinite`,
    rules: [
      { name: 'A salutat și s-a prezentat', passed: true, comment: 'A spus numele companiei și pe al său din prima frază.' },
      { name: 'A aflat ce îi trebuie clientului înainte de preț', passed: true, comment: 'A întrebat întâi de termen și buget.' },
      { name: 'A explicat clar prețul', passed: true, comment: 'A spus ce este inclus și ce costă în plus.' },
      { name: 'A confirmat datele de contact', passed: false, comment: 'Nu a verificat adresa de email pentru ofertă.' },
      { name: 'A stabilit pasul următor', passed: false, comment: 'Apelul s-a încheiat fără o oră pentru revenire.' },
    ],
    footnote: 'Fiecare notă vine cu replicile din apel care o justifică.',
    mark: { met: 'Îndeplinit', missed: 'Ratat' },
  },
  facts: [
    { value: '26.000+', label: 'apeluri ale clienților transcrise și analizate în Fineguide' },
    { value: '30', label: 'de limbi pentru evaluări și note de coaching' },
    { value: 'Orice înregistrare', label: 'Twilio, 3CX, Asterisk, FreePBX, SIP, aplicația Android, API-ul sau o încărcare' },
  ],
  manager: {
    eyebrow: 'Ce primește managerul',
    heading: 'Fiecare apel, evaluat la fel, în fiecare zi.',
    body: 'Un manager poate asculta câteva apeluri pe zi. Fineguide le evaluează pe toate, ca să vedeți ce se întâmplă cu adevărat la telefon.',
    items: [
      { term: 'Grila dumneavoastră', desc: 'Scrieți în cuvinte simple cum sună un apel bun sau porniți de la o grilă gata făcută pentru vânzări ori suport. Fiecare echipă are grila ei.' },
      { term: 'Motivul fiecărei note', desc: 'Fiecare punct vine cu replicile din apel care l-au adus și o sugestie pentru operator.' },
      { term: 'Ce cere atenție azi', desc: 'În fiecare dimineață, apelurile cu notă mică sau cu un punct ratat care contează pentru dumneavoastră.' },
      { term: 'Unde pierde echipa clienți', desc: 'Note pe echipă, operator și punct din grilă, în timp, ca instruirea să meargă unde e nevoie.' },
    ],
    link: 'Cum funcționează evaluarea apelurilor',
  },
  coaching: {
    eyebrow: 'Apoi coaching',
    heading: 'Faceți coaching pe momentul exact în care apelul a mers prost.',
    body: 'Deschideți orice apel evaluat în Deep dive: tot apelul pe o linie a timpului, fiecare punct pierdut acolo unde s-a pierdut și note pe care operatorul le aude pe propriul apel.',
    link: 'Cum funcționează coachingul',
    playLabel: 'Porniți turul de 7 minute al Deep dive',
  },
  agent: {
    eyebrow: 'Agent telefonic AI',
    heading: 'Puneți un agent AI pe apelurile la care echipa nu ajunge și evaluați-l ca pe oamenii dumneavoastră.',
    body: 'Aceeași grilă verifică apelurile AI-ului alături de ale operatorilor, cu aceleași dovezi, ca să știți dacă e destul de bun înainte să v-o spună clienții.',
    items: [
      { term: 'Apeluri primite și date', desc: 'Răspunde pe numărul dumneavoastră prin SIP și sună o listă într-o campanie pe care o puteți opri oricând.' },
      { term: 'În 14 limbi', desc: 'Vorbește în limba celui care sună și transferă apelul unui om atunci când trebuie.' },
      { term: 'Evaluat ca un om', desc: 'Înregistrările lui trec prin aceeași grilă și aceeași listă Needs attention ca ale tuturor.' },
    ],
    link: 'Despre agentul telefonic AI',
    linkCampaigns: 'Despre campaniile de apeluri',
  },
  start: {
    eyebrow: 'Începeți săptămâna aceasta',
    heading: 'Douăzeci de apeluri proprii spun mai mult decât orice demonstrație.',
    body: 'Perioada de probă rulează pe apeluri reale ale echipei, deci vedeți echipa dumneavoastră.',
    steps: [
      'Creați contul. Este gratuit și nu cere card.',
      'Alegeți o grilă gata făcută pentru vânzări sau suport, ori scrieți-o pe a dumneavoastră.',
      'Adăugați 20 de apeluri în primele 14 zile: încărcați-le sau conectați centrala telefonică.',
      'Citiți notele și apelurile alese de Needs attention. Alegeți un plan doar dacă vă ajută.',
    ],
    priceBefore: 'Planurile plătite încep de la ',
    priceAfter: ' pe lună.',
    priceLink: 'Vedeți toate planurile',
  },
  more: {
    eyebrow: 'Tot în Fineguide',
    heading: 'Un singur cont pentru restul lucrului cu clienții.',
    items: [
      { href: '/ai-assistants', title: 'Asistenți AI', desc: 'Răspund clienților pe site, WhatsApp, Telegram, Instagram și Messenger.' },
      { href: '/crm', title: 'CRM cu AI', desc: 'Contacte, companii, oportunități și sarcini, completate din apeluri și chaturi.' },
      { href: '/messages', title: 'Mesaje și inbox', desc: 'Chat și email într-un inbox comun, cu rutare și departamente.' },
      { href: '/campaigns', title: 'Campanii', desc: 'Apeluri ieșite făcute de agentul AI pe o listă aleasă de dumneavoastră.' },
      { href: '/automations', title: 'Automatizări', desc: 'Fluxuri, webhookuri și n8n, ca un apel evaluat să pornească pasul următor.' },
      { href: '/mcp', title: 'Conectori MCP', desc: 'Lucrați cu apelurile și CRM-ul din ChatGPT sau Claude.' },
    ],
  },
  closing: {
    heading: 'Vedeți propriile apeluri evaluate.',
    body: '20 de apeluri gratuite în primele 14 zile, de până la 10 minute fiecare. Contul este gratuit și nu cere card.',
    ctaPrimary: 'Evaluați gratuit 20 de apeluri',
    ctaSecondary: 'Programați o demonstrație',
  },
};

const ru: HomeCopy = {
  hero: {
    eyebrow: 'Оценка звонков для отделов продаж и поддержки',
    title: 'Знайте, как прошёл каждый звонок.',
    subtitle:
      'Для команд от 10 до 200 человек на телефоне. Fineguide оценивает каждый звонок по вашему чек-листу и показывает, какие звонки руководителю стоит разобрать сегодня.',
    ctaPrimary: 'Оценить 20 звонков бесплатно',
    ctaSecondary: 'Записаться на демо',
  },
  example: {
    label: 'Пример',
    title: 'Входящий звонок отдела продаж',
    meta: '6 мин 40 с · чек-лист из 5 пунктов',
    score: 72,
    outOf: (met, total) => `из 100 · выполнено ${met} из ${total} пунктов`,
    rules: [
      { name: 'Поздоровался и представился', passed: true, comment: 'Назвал компанию и себя в первой фразе.' },
      { name: 'Выяснил потребность до цены', passed: true, comment: 'Сначала спросил о сроках и бюджете.' },
      { name: 'Понятно объяснил цену', passed: true, comment: 'Сказал, что входит в цену и что оплачивается отдельно.' },
      { name: 'Уточнил контакты клиента', passed: false, comment: 'Не проверил email, на который уйдёт предложение.' },
      { name: 'Договорился о следующем шаге', passed: false, comment: 'Звонок закончился без времени следующего контакта.' },
    ],
    footnote: 'За каждой оценкой стоят реплики из звонка.',
    mark: { met: 'Выполнено', missed: 'Не выполнено' },
  },
  facts: [
    { value: '26 000+', label: 'звонков клиентов расшифровано и проанализировано в Fineguide' },
    { value: '30', label: 'языков для оценок и заметок для обучения' },
    { value: 'Любая запись', label: 'Twilio, 3CX, Asterisk, FreePBX, SIP, приложение для Android, API или загрузка файла' },
  ],
  manager: {
    eyebrow: 'Что получает руководитель',
    heading: 'Каждый звонок оценён одинаково, каждый день.',
    body: 'Руководитель успевает прослушать несколько звонков в день. Fineguide оценивает все, и вы видите, что на самом деле происходит на линии.',
    items: [
      { term: 'Ваш чек-лист', desc: 'Опишите простыми словами, каким должен быть хороший звонок, или начните с готового чек-листа для продаж или поддержки. У каждой команды свой.' },
      { term: 'Причина каждой оценки', desc: 'К каждому пункту приложены реплики из звонка и один совет оператору.' },
      { term: 'Что разобрать сегодня', desc: 'Каждое утро звонки с низкой оценкой или с пропущенным важным для вас пунктом.' },
      { term: 'Где команда теряет клиентов', desc: 'Оценки по командам, операторам и пунктам чек-листа во времени, чтобы обучать там, где нужно.' },
    ],
    link: 'Как работает оценка звонков',
  },
  coaching: {
    eyebrow: 'Потом обучение',
    heading: 'Разбирайте именно тот момент, где звонок пошёл не так.',
    body: 'Откройте любой оценённый звонок в Deep dive: весь звонок на одной шкале времени, каждый потерянный балл там, где он потерян, и заметки, которые оператор слышит на своём звонке.',
    link: 'Как работает обучение операторов',
    playLabel: 'Смотреть 7-минутный обзор Deep dive',
  },
  agent: {
    eyebrow: 'ИИ-агент для звонков',
    heading: 'Поставьте ИИ-агента на звонки, до которых не доходит команда, и оценивайте его как сотрудника.',
    body: 'Тот же чек-лист проверяет звонки ИИ рядом со звонками операторов, с теми же доказательствами, и вы знаете, хорош ли он, раньше, чем скажут клиенты.',
    items: [
      { term: 'Входящие и исходящие', desc: 'Отвечает на ваш номер через SIP и обзванивает список в кампании, которую можно остановить в любой момент.' },
      { term: 'На 14 языках', desc: 'Говорит на языке звонящего и передаёт звонок человеку, когда это нужно.' },
      { term: 'Оценивается как человек', desc: 'Его записи проходят тот же чек-лист и тот же список Needs attention, что и у всех.' },
    ],
    link: 'Об ИИ-агенте для звонков',
    linkCampaigns: 'Об исходящих кампаниях',
  },
  start: {
    eyebrow: 'Начните на этой неделе',
    heading: 'Двадцать ваших звонков скажут больше любого демо.',
    body: 'Пробный период идёт на реальных звонках вашей команды, поэтому вы видите свою команду.',
    steps: [
      'Создайте аккаунт. Это бесплатно, карта не нужна.',
      'Выберите готовый чек-лист для продаж или поддержки или напишите свой.',
      'Добавьте 20 звонков за первые 14 дней: загрузите их или подключите АТС.',
      'Прочитайте оценки и звонки из Needs attention. Выбирайте тариф, только если это помогает.',
    ],
    priceBefore: 'Платные тарифы от ',
    priceAfter: ' в месяц.',
    priceLink: 'Все тарифы',
  },
  more: {
    eyebrow: 'Ещё в Fineguide',
    heading: 'Один аккаунт для остальной работы с клиентами.',
    items: [
      { href: '/ai-assistants', title: 'ИИ-ассистенты', desc: 'Отвечают клиентам на сайте, в WhatsApp, Telegram, Instagram и Messenger.' },
      { href: '/crm', title: 'CRM с ИИ', desc: 'Контакты, компании, сделки и задачи, заполненные по звонкам и чатам.' },
      { href: '/messages', title: 'Сообщения и общий ящик', desc: 'Чат и почта в одном ящике команды, с маршрутизацией и отделами.' },
      { href: '/campaigns', title: 'Кампании', desc: 'Исходящие звонки ИИ-агента по выбранному вами списку.' },
      { href: '/automations', title: 'Автоматизации', desc: 'Сценарии, вебхуки и n8n, чтобы оценённый звонок запускал следующий шаг.' },
      { href: '/mcp', title: 'Коннекторы MCP', desc: 'Работайте со звонками и CRM из ChatGPT или Claude.' },
    ],
  },
  closing: {
    heading: 'Посмотрите оценки своих звонков.',
    body: '20 звонков бесплатно за первые 14 дней, до 10 минут каждый. Аккаунт бесплатный, карта не нужна.',
    ctaPrimary: 'Оценить 20 звонков бесплатно',
    ctaSecondary: 'Записаться на демо',
  },
};

export const homeCopy: Record<'en' | 'ro' | 'ru', HomeCopy> = { en, ro, ru };

export function homeFor(lang: Lang): HomeCopy {
  return homeCopy[(lang === 'ro' || lang === 'ru' ? lang : 'en') as 'en' | 'ro' | 'ru'];
}
