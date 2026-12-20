/**
 * Copy for the home page (/, /ro/, /ru/). The made languages are translated from the built English page.
 *
 * The page explains Fineguide as one platform: what it does for a business (the hero and a tour of the product's real
 * screens), how one customer conversation moves through it, which tools it replaces, and what it costs. Every screen
 * shown is a real screenshot of the product from public/images/guide/ (sample data, already public in the guides).
 *
 * Figures are all-time totals, so they only grow and never go stale: no month or date is shown beside them. Counted
 * read-only in production on 2026-12-20, leaving out deleted workspaces and our own and test ones (FineGuide,
 * Fineguide Dev, LM Personal, Tesseract, Meta_Test, opentech demo, Test, My Organization, Northwind Dental Clinic,
 * Impact Academies Demo, Suport Clienti), then rounded down:
 *   - 200,000+ replies: BotSessionMessage rows with role ASSISTANT on those workspaces' assistants (206,325);
 *   - 25,000+ calls: VoiceQaConversation rows TRANSCRIBED or COMPLETED (25,371);
 *   - 200+ companies: workspaces with at least one Usage row (227).
 * How many contacts our clients keep is deliberately not shown (the owner's call, 2026-12-20).
 *   - 135,000+ calls passed through: every VoiceQaConversation row, any status (140,770 on 2026-12-20).
 * Script: homepage-review/totals5.js. Recount only to raise a figure. Plan names and prices come from the pricing page.
 */
import type { Lang } from '../i18n/utils';

/** `crop` shows part of a screenshot, zoomed: its left and top edge and its width, as fractions of the image. */
export type Shot = { src: string; width: number; height: number; alt: string; crop?: { x: number; y: number; w: number } };

const shot = (name: string, width: number, height: number, alt: string, crop?: Shot['crop']): Shot => ({
  src: `/images/guide/${name}`,
  width,
  height,
  alt,
  crop,
});

export interface HomeCopy {
  hero: {
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    note: string;
  };
  tour: { label: string; tabs: { tab: string; caption: string; href: string; link: string; shot: Shot }[] };
  facts: { value: string; label: string }[];
  flow: { heading: string; body: string; steps: { title: string; body: string; shot: Shot }[] };
  replaces: { heading: string; body: string; insteadOf: string; inFineguide: string; rows: { instead: string; part: string; href: string }[] };
  pricing: { heading: string; body: string; perMonth: string; compare: string };
  security: { heading: string; link: string; items: { term: string; desc: string }[] };
  guides: string;
  closing: { heading: string; body: string; ctaPrimary: string; ctaSecondary: string };
}

// Image sizes are the 1600-wide files' own (an 800-wide copy sits beside each).
const S = {
  // The tour's screens are shown whole on a wide screen; `crop` is the part a phone shows, zoomed.
  inbox: (alt: string) => shot('messages-handover-website', 1600, 1412, alt, { x: 0.42, y: 0.15, w: 0.5 }),
  dashboard: (alt: string) => shot('crm-dashboard', 1600, 1428, alt, { x: 0.165, y: 0.04, w: 0.5 }),
  coaching: (alt: string) => shot('voiceqa-reports-coaching', 1600, 1000, alt, { x: 0.14, y: 0.08, w: 0.5 }),
  deepDive: (alt: string) => shot('voiceqa-deep-dive', 1600, 1000, alt, { x: 0.123, y: 0.012, w: 0.56 }),
  campaign: (alt: string) => shot('campaign-calling-live', 1600, 1000, alt, { x: 0, y: 0.15, w: 0.7 }),
  // The story's four pictures are zoomed on the part each step is about.
  instagram: (alt: string) => shot('flow-chat', 1600, 1000, alt, { x: 0, y: 0, w: 1 }),
  deal: (alt: string) => shot('flow-deal', 1600, 1000, alt, { x: 0, y: 0, w: 1 }),
  call: (alt: string) => shot('flow-coaching', 1600, 1000, alt, { x: 0, y: 0, w: 1 }),
  calling: (alt: string) => shot('flow-calling', 1600, 1000, alt, { x: 0, y: 0, w: 1 }),
  // Shown whole, across the full width of the last step.
  workflows: (alt: string) => shot('flow-workflow', 1600, 676, alt),
};

const en: HomeCopy = {
  hero: {
    title: 'Every customer conversation, in one place.',
    subtitle:
      'For sales, support and call-centre teams: AI that answers chats and calls, one inbox, a CRM where every conversation lands, and a score on every call.',
    ctaPrimary: 'Start free',
    ctaSecondary: 'Book a demo',
    note: 'Free plan, no card needed.',
  },
  tour: {
    label: 'What do you want to do first?',
    tabs: [
      {
        tab: 'Run sales',
        caption: 'Contacts, companies, deals and tasks, with every conversation on the customer’s record. Revenue, pipeline and why deals were lost, on one screen.',
        href: '/crm',
        link: 'About the CRM',
        shot: S.dashboard('The CRM dashboard: won revenue, open pipeline by stage, deals won and lost, tasks and deals that need attention'),
      },
      {
        tab: 'Score calls',
        caption: 'Every call scored against your own scorecard. Open one in Deep dive to see where it went wrong and coach the exact moment.',
        href: '/call-scoring',
        link: 'About call scoring',
        shot: S.deepDive('Deep dive on a scored call: the timeline with the customer’s mood and every lost point, the transcript, and coaching notes on the moments that mattered'),
      },
      {
        tab: 'Call with AI',
        caption: 'Your AI agent answers your numbers and calls a list for you: it asks your questions, passes the call to a person when it should, and reports what came of every call.',
        href: '/voice-ai',
        link: 'About AI calls',
        shot: S.campaign('An AI calling campaign in progress: three calls live, finished calls with their length, recording and result, and unanswered numbers waiting to be tried again'),
      },
      {
        tab: 'Answer chats',
        caption:
          'The assistant answers on your website, WhatsApp, Instagram, Telegram and more, and brings in a colleague when a person should take over. One thread, nothing lost.',
        href: '/ai-assistants',
        link: 'About AI assistants',
        shot: S.inbox('The Messages inbox: an assistant answers a customer about a damaged delivery, then hands the chat to a colleague'),
      },
    ],
  },
  facts: [
    { value: '200,000+', label: 'replies our AI assistants have sent to customers' },
    { value: '25,000+', label: 'client calls transcribed and scored' },
    { value: '200+', label: 'companies have put Fineguide to work' },
    { value: '135,000+', label: 'calls have passed through Fineguide' },
  ],
  flow: {
    heading: 'One conversation, from first message to follow-up.',
    body: 'Because it is one platform, what a customer says on Monday is in front of whoever talks to them on Friday.',
    steps: [
      {
        title: 'Answered, day or night',
        body: 'The assistant answers on any channel from your own documents and prices, and hands the thread to a colleague when a person should step in.',
        shot: S.instagram('An Instagram chat: the customer asks for a refund, the assistant passes the chat to a colleague, and she settles it'),
      },
      {
        title: 'Called by your AI agent',
        body: 'Your AI agent works through a call list in each person’s language, tries again when nobody answers, and records what came of every call.',
        shot: S.calling('The calling list: three calls in progress, finished calls, and a number waiting to be tried again'),
      },
      {
        title: 'Recorded in the CRM',
        body: 'The contact and what they asked for go into the CRM, and a workflow can open the deal, so the next person starts from the whole story.',
        shot: S.deal('A deal page: stage, next step, value, probability and what the customer asked for'),
      },
      {
        title: 'Every call checked',
        body: 'Sales and support calls are transcribed and scored against your scorecard, with the lines from the call behind each mark.',
        shot: S.call('A coaching note on a scored call: what the agent did well, with the line from the call'),
      },
      {
        title: 'Followed up on time',
        body: 'Workflows raise the task, route the email or send the follow-up, so nothing waits on somebody remembering.',
        shot: S.workflows('Workflow templates: escalate an unanswered email, follow up after a resolved chat, chase stale deals every weekday morning, and act when a deal is won'),
      },
    ],
  },
  replaces: {
    heading: 'One platform instead of seven tools.',
    body: 'Most teams join these up with exports and copy and paste. In Fineguide they share one customer record and one bill.',
    insteadOf: 'Instead of',
    inFineguide: 'In Fineguide',
    rows: [
      { instead: 'A website chatbot', part: 'AI assistants on 10 channels', href: '/ai-assistants' },
      { instead: 'A shared inbox', part: 'Messages and inbox', href: '/messages' },
      { instead: 'A CRM', part: 'AI CRM', href: '/crm' },
      { instead: 'A call quality tool', part: 'Call scoring and coaching', href: '/call-scoring' },
      { instead: 'An AI voice agent', part: 'AI telephony', href: '/voice-ai' },
      { instead: 'An outbound dialer', part: 'Campaigns', href: '/campaigns' },
      { instead: 'An automation tool', part: 'Automations and MCP connectors', href: '/automations' },
    ],
  },
  pricing: {
    heading: 'One price for the whole platform.',
    body: 'Credits pay for the AI work, chat replies, AI calls and call scoring, and your team shares them. Start free and move up when you need more.',
    perMonth: '/month',
    compare: 'Compare plans',
  },
  security: {
    heading: 'Your customers’ data, handled with care.',
    link: 'Enterprise deployment',
    items: [
      { term: 'Encrypted', desc: 'Every connection is encrypted, and the passwords, tokens and API keys you save are encrypted at rest.' },
      { term: 'Only what each person needs', desc: 'Give each teammate the parts of Fineguide and the departments they work in, and nothing else.' },
      { term: 'GDPR', desc: 'Our privacy terms follow the GDPR and the UK GDPR, and we report a data breach within 72 hours.' },
      { term: 'On your own servers', desc: 'Under an enterprise contract, Fineguide runs on your infrastructure, so you decide what leaves your network.' },
    ],
  },
  guides: 'Software guides and comparisons',
  closing: {
    heading: 'Start with one job. Grow into the rest.',
    body: 'Create a free account, connect one channel or upload a few calls, and see it work on your own customers.',
    ctaPrimary: 'Start free',
    ctaSecondary: 'Book a demo',
  },
};

const ro: HomeCopy = {
  hero: {
    title: 'Fiecare conversație cu clienții, într-un singur loc.',
    subtitle:
      'Pentru echipe de vânzări, suport și call-center: AI care răspunde la chaturi și apeluri, un inbox comun, un CRM în care ajunge fiecare conversație și o notă pentru fiecare apel.',
    ctaPrimary: 'Începeți gratuit',
    ctaSecondary: 'Programați o demonstrație',
    note: 'Plan gratuit, fără card.',
  },
  tour: {
    label: 'Cu ce vreți să începeți?',
    tabs: [
      {
        tab: 'Vânzări',
        caption: 'Contacte, companii, oportunități și sarcini, cu fiecare conversație pe fișa clientului. Venituri, pipeline și motivele pierderilor, pe un singur ecran.',
        href: '/crm',
        link: 'Despre CRM',
        shot: S.dashboard('Panoul CRM: venituri câștigate, pipeline pe etape, oportunități câștigate și pierdute, sarcini'),
      },
      {
        tab: 'Evaluarea apelurilor',
        caption: 'Fiecare apel evaluat după grila dumneavoastră. Deschideți unul în Deep dive ca să vedeți unde a mers prost și să antrenați exact acel moment.',
        href: '/call-scoring',
        link: 'Despre evaluarea apelurilor',
        shot: S.deepDive('Deep dive pe un apel evaluat: cronologia cu starea clientului și fiecare punct pierdut, transcrierea și notițele de antrenament pe momentele importante'),
      },
      {
        tab: 'Apeluri cu AI',
        caption: 'Agentul AI răspunde la numerele dumneavoastră și sună o listă: pune întrebările dumneavoastră, transferă apelul unui om când trebuie și raportează rezultatul fiecărui apel.',
        href: '/voice-ai',
        link: 'Despre apelurile AI',
        shot: S.campaign('O campanie de apeluri AI în desfășurare: trei apeluri în curs, apelurile încheiate cu durata, înregistrarea și rezultatul, și numerele care n-au răspuns, programate din nou'),
      },
      {
        tab: 'Răspunsuri pe chat',
        caption:
          'Asistentul răspunde pe site, WhatsApp, Instagram, Telegram și nu numai și cheamă un coleg când trebuie să preia un om. Un singur fir, nimic pierdut.',
        href: '/ai-assistants',
        link: 'Despre asistenții AI',
        shot: S.inbox('Inboxul Messages: un asistent răspunde unui client despre o livrare deteriorată, apoi predă chatul unui coleg'),
      },
    ],
  },
  facts: [
    { value: '200.000+', label: 'de răspunsuri trimise clienților de asistenții noștri AI' },
    { value: '25.000+', label: 'de apeluri ale clienților transcrise și evaluate' },
    { value: '200+', label: 'de companii lucrează deja cu Fineguide' },
    { value: '135.000+', label: 'de apeluri au trecut prin Fineguide' },
  ],
  flow: {
    heading: 'O conversație, de la primul mesaj până la revenire.',
    body: 'Fiind o singură platformă, ce spune clientul luni este în fața oricui vorbește cu el vineri.',
    steps: [
      {
        title: 'Răspuns zi și noapte',
        body: 'Asistentul răspunde pe orice canal din documentele și prețurile dumneavoastră și predă firul unui coleg când trebuie să intervină un om.',
        shot: S.instagram('Un chat pe Instagram: clientul cere o rambursare, asistentul predă chatul unei colege, iar ea rezolvă cererea'),
      },
      {
        title: 'Sunat de agentul AI',
        body: 'Agentul AI parcurge o listă de apeluri în limba fiecărei persoane, încearcă din nou când nu răspunde nimeni și înregistrează rezultatul fiecărui apel.',
        shot: S.calling('Lista de apeluri: trei apeluri în curs, apeluri încheiate și un număr care așteaptă să fie sunat din nou'),
      },
      {
        title: 'Înregistrat în CRM',
        body: 'Contactul și ce a cerut clientul ajung în CRM, iar un flux automat poate deschide oportunitatea, așa că următorul om pornește de la toată povestea.',
        shot: S.deal('Pagina unei oportunități: etapa, pasul următor, valoarea, probabilitatea și ce a cerut clientul'),
      },
      {
        title: 'Fiecare apel verificat',
        body: 'Apelurile de vânzări și suport sunt transcrise și evaluate după grila dumneavoastră, cu replicile din apel în spatele fiecărei note.',
        shot: S.call('O notiță de antrenament pe un apel evaluat: ce a făcut bine agentul, cu replica din apel'),
      },
      {
        title: 'Revenire la timp',
        body: 'Fluxurile creează sarcina, direcționează emailul sau trimit revenirea, ca nimic să nu depindă de memoria cuiva.',
        shot: S.workflows('Șabloane de fluxuri: escaladarea emailurilor fără răspuns, revenirea după un chat rezolvat, oportunitățile blocate în fiecare dimineață și ce urmează după o vânzare câștigată'),
      },
    ],
  },
  replaces: {
    heading: 'O platformă în loc de șapte instrumente.',
    body: 'Majoritatea echipelor le leagă cu exporturi și copy-paste. În Fineguide au o singură fișă de client și o singură factură.',
    insteadOf: 'În loc de',
    inFineguide: 'În Fineguide',
    rows: [
      { instead: 'Un chatbot pentru site', part: 'Asistenți AI pe 10 canale', href: '/ai-assistants' },
      { instead: 'Un inbox comun', part: 'Mesaje și inbox', href: '/messages' },
      { instead: 'Un CRM', part: 'CRM cu AI', href: '/crm' },
      { instead: 'Un instrument de calitate a apelurilor', part: 'Evaluarea apelurilor și coaching', href: '/call-scoring' },
      { instead: 'Un agent vocal AI', part: 'Telefonie AI', href: '/voice-ai' },
      { instead: 'Un dialer pentru apeluri ieșite', part: 'Campanii', href: '/campaigns' },
      { instead: 'Un instrument de automatizare', part: 'Automatizări și conectori MCP', href: '/automations' },
    ],
  },
  pricing: {
    heading: 'Un singur preț pentru toată platforma.',
    body: 'Creditele plătesc munca AI, răspunsurile pe chat, apelurile AI și evaluarea apelurilor, iar echipa le folosește împreună. Începeți gratuit și treceți mai sus când aveți nevoie.',
    perMonth: '/lună',
    compare: 'Comparați planurile',
  },
  security: {
    heading: 'Datele clienților, tratate cu grijă.',
    link: 'Instalare enterprise',
    items: [
      { term: 'Criptat', desc: 'Fiecare conexiune este criptată, iar parolele, tokenurile și cheile API salvate sunt criptate și în repaus.' },
      { term: 'Doar ce îi trebuie fiecăruia', desc: 'Dați fiecărui coleg doar părțile din Fineguide și departamentele în care lucrează.' },
      { term: 'GDPR', desc: 'Politica noastră de confidențialitate urmează GDPR și GDPR-ul britanic, iar o încălcare a securității datelor o raportăm în 72 de ore.' },
      { term: 'Pe serverele dumneavoastră', desc: 'Printr-un contract enterprise, Fineguide rulează pe infrastructura dumneavoastră și decideți ce iese din rețea.' },
    ],
  },
  guides: 'Ghiduri de software și comparații',
  closing: {
    heading: 'Începeți cu un lucru. Creșteți spre restul.',
    body: 'Creați un cont gratuit, conectați un canal sau încărcați câteva apeluri și vedeți cum funcționează cu clienții dumneavoastră.',
    ctaPrimary: 'Începeți gratuit',
    ctaSecondary: 'Programați o demonstrație',
  },
};

const ru: HomeCopy = {
  hero: {
    title: 'Все разговоры с клиентами в одном месте.',
    subtitle:
      'Для отделов продаж, поддержки и колл-центров: ИИ, который отвечает в чатах и на звонки, общий ящик, CRM, куда попадает каждый разговор, и оценка каждого звонка.',
    ctaPrimary: 'Начать бесплатно',
    ctaSecondary: 'Записаться на демо',
    note: 'Бесплатный тариф, карта не нужна.',
  },
  tour: {
    label: 'С чего хотите начать?',
    tabs: [
      {
        tab: 'Вести продажи',
        caption: 'Контакты, компании, сделки и задачи, и каждый разговор в карточке клиента. Выручка, воронка и причины проигрышей на одном экране.',
        href: '/crm',
        link: 'О CRM',
        shot: S.dashboard('Дашборд CRM: выручка, воронка по этапам, выигранные и проигранные сделки, задачи'),
      },
      {
        tab: 'Оценивать звонки',
        caption: 'Каждый звонок оценён по вашему чек-листу. Откройте его в Deep dive, чтобы увидеть, где разговор пошёл не так, и разобрать именно этот момент.',
        href: '/call-scoring',
        link: 'Об оценке звонков',
        shot: S.deepDive('Deep dive по оценённому звонку: шкала с настроением клиента и каждым потерянным баллом, расшифровка и заметки для разбора на важных моментах'),
      },
      {
        tab: 'Звонить с ИИ',
        caption: 'ИИ-агент отвечает на ваши номера и обзванивает список: задаёт ваши вопросы, передаёт звонок человеку, когда нужно, и сообщает итог каждого звонка.',
        href: '/voice-ai',
        link: 'Об ИИ-звонках',
        shot: S.campaign('Обзвон ИИ в процессе: три звонка идут прямо сейчас, завершённые звонки с длительностью, записью и итогом, а неответившие номера ждут повторного звонка'),
      },
      {
        tab: 'Отвечать в чатах',
        caption:
          'Ассистент отвечает на сайте, в WhatsApp, Instagram, Telegram и других каналах и зовёт коллегу, когда нужен человек. Одна переписка, ничего не теряется.',
        href: '/ai-assistants',
        link: 'Об ИИ-ассистентах',
        shot: S.inbox('Общий ящик: ассистент отвечает клиенту о повреждённой доставке и передаёт чат коллеге'),
      },
    ],
  },
  facts: [
    { value: '200 000+', label: 'ответов клиентам отправили наши ИИ-ассистенты' },
    { value: '25 000+', label: 'звонков клиентов расшифровано и оценено' },
    { value: '200+', label: 'компаний уже работают с Fineguide' },
    { value: '135 000+', label: 'звонков прошли через Fineguide' },
  ],
  flow: {
    heading: 'Один разговор, от первого сообщения до следующего шага.',
    body: 'Это одна платформа, поэтому то, что клиент сказал в понедельник, видит любой, кто говорит с ним в пятницу.',
    steps: [
      {
        title: 'Ответ днём и ночью',
        body: 'Ассистент отвечает в любом канале по вашим документам и ценам и передаёт переписку коллеге, когда нужен человек.',
        shot: S.instagram('Чат в Instagram: клиент просит вернуть деньги, ассистент передаёт чат сотруднице, и она всё решает'),
      },
      {
        title: 'Звонок от ИИ-агента',
        body: 'ИИ-агент обзванивает список на языке каждого человека, перезванивает, если никто не ответил, и записывает итог каждого звонка.',
        shot: S.calling('Список обзвона: три звонка идут, завершённые звонки и номер, который ждёт повторного звонка'),
      },
      {
        title: 'Записано в CRM',
        body: 'Контакт и то, что просил клиент, попадают в CRM, автоматизация может открыть сделку, и следующий сотрудник начинает со всей истории.',
        shot: S.deal('Страница сделки: этап, следующий шаг, сумма, вероятность и что просил клиент'),
      },
      {
        title: 'Каждый звонок проверен',
        body: 'Звонки продаж и поддержки расшифровываются и оцениваются по вашему чек-листу, с репликами из звонка за каждой оценкой.',
        shot: S.call('Заметка для разбора оценённого звонка: что сотрудник сделал хорошо, с репликой из звонка'),
      },
      {
        title: 'Следующий шаг вовремя',
        body: 'Сценарии ставят задачу, направляют письмо или отправляют напоминание, и ничего не зависит от чьей-то памяти.',
        shot: S.workflows('Шаблоны сценариев: эскалация писем без ответа, связь после закрытого чата, зависшие сделки каждое утро и действия после выигранной сделки'),
      },
    ],
  },
  replaces: {
    heading: 'Одна платформа вместо семи сервисов.',
    body: 'Обычно их связывают выгрузками и копированием. В Fineguide у них одна карточка клиента и один счёт.',
    insteadOf: 'Вместо',
    inFineguide: 'В Fineguide',
    rows: [
      { instead: 'Чат-бот для сайта', part: 'ИИ-ассистенты в 10 каналах', href: '/ai-assistants' },
      { instead: 'Общий ящик', part: 'Сообщения и общий ящик', href: '/messages' },
      { instead: 'CRM', part: 'CRM с ИИ', href: '/crm' },
      { instead: 'Сервис контроля качества звонков', part: 'Оценка звонков и обучение', href: '/call-scoring' },
      { instead: 'Голосовой ИИ-агент', part: 'ИИ-телефония', href: '/voice-ai' },
      { instead: 'Автообзвон', part: 'Кампании', href: '/campaigns' },
      { instead: 'Сервис автоматизации', part: 'Автоматизации и коннекторы MCP', href: '/automations' },
    ],
  },
  pricing: {
    heading: 'Одна цена за всю платформу.',
    body: 'Кредиты оплачивают работу ИИ: ответы в чатах, ИИ-звонки и оценку звонков, и команда расходует их вместе. Начните бесплатно и переходите выше, когда понадобится.',
    perMonth: '/мес',
    compare: 'Сравнить тарифы',
  },
  security: {
    heading: 'Данные ваших клиентов под защитой.',
    link: 'Развёртывание для enterprise',
    items: [
      { term: 'Шифрование', desc: 'Все соединения зашифрованы, а сохранённые пароли, токены и API-ключи хранятся в зашифрованном виде.' },
      { term: 'Только нужный доступ', desc: 'Каждому сотруднику доступны только те части Fineguide и те отделы, с которыми он работает.' },
      { term: 'GDPR', desc: 'Наша политика конфиденциальности следует GDPR и британскому GDPR, а об утечке данных мы сообщаем в течение 72 часов.' },
      { term: 'На ваших серверах', desc: 'По enterprise-договору Fineguide работает на вашей инфраструктуре, и вы решаете, что покидает вашу сеть.' },
    ],
  },
  guides: 'Обзоры программ и сравнения',
  closing: {
    heading: 'Начните с одной задачи. Добавьте остальное потом.',
    body: 'Создайте бесплатный аккаунт, подключите один канал или загрузите несколько звонков и посмотрите, как это работает с вашими клиентами.',
    ctaPrimary: 'Начать бесплатно',
    ctaSecondary: 'Записаться на демо',
  },
};

export const homeCopy: Record<'en' | 'ro' | 'ru', HomeCopy> = { en, ro, ru };

export function homeFor(lang: Lang): HomeCopy {
  return homeCopy[(lang === 'ro' || lang === 'ru' ? lang : 'en') as 'en' | 'ro' | 'ru'];
}
