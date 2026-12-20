/**
 * The CRM's landing page (/crm/, /ro/crm/, /ru/crm/), on the shared structure (src/data/landing/types.ts).
 *
 * Claims are the ones the page already made (src/i18n/*.ts, crmPage, audited and corrected) and the CRM FAQ
 * (src/data/product-faq.ts, 'crm'): assistants fill in the CONTACT (the fields they collect land on the contact, marked
 * as their work); deals come from your team, from workflows and from Facebook lead forms (never "assistants fill in
 * deals"); won and lost reasons are optional, from lists you define; an email thread is filed under its sender or the
 * sender's company; tasks sync both ways with Google Calendar; import from CSV, TSV, XLS or XLSX.
 * Checked in the backend (origin/main): a chat's quote request raising a task is the "Quote request from a chat"
 * workflow template (A-1, .claude/rules/workflows.md); Facebook Lead Ads stores each submission as a deal
 * (crm/lead/facebook-lead-ads.service.ts); a processed call goes on the timelines of the contact and deal it is linked
 * to (Voice QA, CLAUDE.md "Calls").
 *
 * Price: the CRM uses no credits (src/i18n/en.ts pricingExplainer, "0 credits ... The CRM"). Seats from
 * pricingPlans: Free "You + 1 teammate", Starter "You + 3", Business "You + 5", Premium "You + 10", extra seats billed
 * monthly per plan (amounts left to the pricing page, which shows them in the visitor's currency). Plan credits 3,000 /
 * 8,000 / 25,000, about one AI reply each (pricingPlans creditsNote).
 *
 * Proof: 1,500+ conversations answered by assistants in November 2026 and 10 channels (src/data/home.ts header);
 * 6 screens is the CRM's own menu (Contacts, Companies, Deals, Tasks, Duplicates, Reports, crmPage.surfaces);
 * 0 credits from the pricing copy above.
 */
import type { Lang } from '../../i18n/utils';
import { guideShot, type LandingCopy } from './types';

const S = {
  record: (alt: string) => guideShot('crm-deal-page', 1600, 1000, alt, { x: 0, y: 0, w: 0.78 }),
  contacts: (alt: string) => guideShot('crm-contacts-list', 1600, 845, alt, { x: 0.17, y: 0.04, w: 0.8 }),
  deals: (alt: string) => guideShot('crm-deal-board', 1600, 900, alt, { x: 0.16, y: 0.06, w: 0.65 }),
  tasks: (alt: string) => guideShot('crm-tasks-board', 1600, 934, alt, { x: 0.17, y: 0.06, w: 0.56 }),
  reports: (alt: string) => guideShot('crm-dashboard', 1600, 1428, alt, { x: 0.17, y: 0.04, w: 0.6 }),
};

const en: LandingCopy = {
  meta: {
    title: 'AI CRM: One Customer Record Across Chat, Email and Calls | Fineguide',
    description:
      'An AI CRM with one record per customer: assistants fill in the contact as they talk, deals and tasks sit beside it, and the CRM itself uses no credits. Start free.',
  },
  hero: {
    eyebrow: 'AI CRM',
    title: 'Nobody starts from zero',
    titleAccent: ' with a customer.',
    subtitle:
      'One record per customer across chat, email and calls. Assistants fill in the contact while they talk, your deals and tasks sit beside it, and whoever picks up next sees everything that happened.',
    ctaPrimary: 'Start free',
    ctaSecondary: 'Book a demo',
    shot: S.record('A deal page: its stage, value and expected close, the overdue next step, tabs for its tasks, emails and chats, what the customer asked for and the team’s comments'),
  },
  how: {
    eyebrow: 'How it works',
    heading: 'The record fills itself from the conversations you already have.',
    body: 'Your team keeps working the way it does. The CRM collects who the customer is and what happened, so nobody has to copy it across.',
    steps: [
      {
        title: 'Every conversation lands on one contact',
        body: 'Someone who writes on WhatsApp, Telegram, Instagram or Facebook becomes a contact, with that handle stored beside their email and phone numbers. An email thread is filed under its sender or their company, and the fields your assistant collects appear on the contact, marked as its work.',
        shot: S.contacts('The contacts list: each person with their email, phone, company, tags, and how many deals and tasks they have'),
      },
      {
        title: 'Deals on a board you shape',
        body: 'Deals come from your team, from Facebook lead forms and from workflows you turn on. Each stage carries a probability, and you decide how long a deal may sit in one before the board flags it.',
        shot: S.deals('The deal board: open deals in the New, Qualified and Proposal stages, each with its value, owner and date'),
      },
      {
        title: 'Follow-ups nobody forgets',
        body: 'Tasks sit on boards you name yourself, or in a table or a calendar, and sync both ways with Google Calendar. A workflow can raise one when a chat asks for a quote, and every task shows whether a person, an assistant or a conversation created it.',
        shot: S.tasks('The task board: a callback about pricing, a refund request from the website chat and an overdue invoice, each with its priority and due date'),
      },
      {
        title: 'See where the pipeline stands',
        body: 'Open pipeline, weighted forecast, win rate, average days to win, deals by stage and a leaderboard by owner. Won and lost deals can record a reason from your own lists, so the report says more than how many.',
        shot: S.reports('The CRM dashboard: won revenue, open pipeline, weighted forecast and win rate, with won revenue over the last 30 days against the period before'),
      },
    ],
  },
  price: {
    eyebrow: 'What it costs',
    heading: 'The CRM itself uses no credits.',
    body: 'You pay for the people using it. Each plan includes seats, and its credits pay for the assistants that answer customers and fill in contacts.',
    rows: [
      { plan: 1, covers: 'The CRM for you and 3 teammates, and 3,000 credits a month for the assistants: about 3,000 replies.' },
      { plan: 2, covers: 'The CRM for you and 5 teammates, and 8,000 credits a month: about 8,000 replies.' },
      { plan: 3, covers: 'The CRM for you and 10 teammates, and 25,000 credits a month: about 25,000 replies.' },
    ],
    note: 'The Free plan includes the CRM for you and one teammate. On a paid plan you can add more people at any time, billed per seat each month.',
    link: 'See every plan',
  },
  proof: {
    eyebrow: 'In use',
    heading: 'One record, fed by every channel.',
    facts: [
      { value: '1,500+', label: 'conversations answered by our assistants in November 2026' },
      { value: '10', label: 'channels a customer can reach you on, chat, email and phone included' },
      { value: '6', label: 'screens on the same data: contacts, companies, deals, tasks, duplicates and reports' },
      { value: '0', label: 'credits to use the CRM, however much your team works in it' },
    ],
  },
  fits: {
    eyebrow: 'Part of one platform',
    heading: 'The CRM is where everything else writes.',
    body: 'Nothing is synced between separate tools: the assistant, the inbox and the workflows all read and write the same records.',
    items: [
      { name: 'AI assistants', desc: 'Answer customers on chat and the phone, recognise people who wrote or called before, and write what they collect onto the contact.', href: '/ai-assistants' },
      { name: 'Messages', desc: 'One queue for every chat channel and your email, each conversation beside the customer’s record.', href: '/messages' },
      { name: 'Automations', desc: 'Workflows that open deals, raise tasks and route work when a customer writes, calls or a deal changes.', href: '/automations' },
    ],
  },
  closing: {
    heading: 'Give every customer one record.',
    body: 'Start free with you and one teammate, connect a channel, and see the first contacts arrive with their conversations.',
    ctaPrimary: 'Start free',
    ctaSecondary: 'Book a demo',
  },
};

const ro: LandingCopy = {
  meta: {
    title: 'CRM cu AI: o singură fișă de client pentru chat, email și apeluri | Fineguide',
    description:
      'Un CRM cu AI cu o singură fișă pentru fiecare client: asistenții completează contactul în timpul conversației, oportunitățile și sarcinile stau alături, iar CRM-ul nu consumă credite. Începeți gratuit.',
  },
  hero: {
    eyebrow: 'CRM cu AI',
    title: 'Nimeni nu mai începe de la zero',
    titleAccent: ' cu un client.',
    subtitle:
      'O singură fișă pentru fiecare client, din chat, email și apeluri. Asistenții completează contactul în timp ce vorbesc, oportunitățile și sarcinile stau alături, iar cine preia următorul vede tot ce s-a întâmplat.',
    ctaPrimary: 'Începeți gratuit',
    ctaSecondary: 'Programați o demonstrație',
    shot: S.record('Pagina unei oportunități: etapa, valoarea și data estimată de închidere, pasul următor întârziat, filele cu sarcini, emailuri și chaturi, ce a cerut clientul și comentariile echipei'),
  },
  how: {
    eyebrow: 'Cum funcționează',
    heading: 'Fișa se completează din conversațiile pe care le aveți deja.',
    body: 'Echipa lucrează ca până acum. CRM-ul adună cine este clientul și ce s-a întâmplat, așa că nimeni nu mai copiază date dintr-un loc în altul.',
    steps: [
      {
        title: 'Fiecare conversație ajunge la un singur contact',
        body: 'Cine scrie pe WhatsApp, Telegram, Instagram sau Facebook devine contact, cu identitatea respectivă salvată lângă email și numerele de telefon. Un fir de email este pus la expeditor sau la compania lui, iar câmpurile colectate de asistent apar pe contact, marcate ca munca lui.',
        shot: S.contacts('Lista de contacte: fiecare persoană cu emailul, telefonul, compania, etichetele și numărul de oportunități și sarcini'),
      },
      {
        title: 'Oportunități pe un panou pe care îl configurați',
        body: 'Oportunitățile vin de la echipa dumneavoastră, din formularele de lead Facebook și din fluxurile de lucru pe care le porniți. Fiecare etapă are o probabilitate, iar dumneavoastră decideți cât poate sta o oportunitate într-o etapă înainte ca panoul să o semnaleze.',
        shot: S.deals('Panoul de oportunități: oportunități deschise în etapele New, Qualified și Proposal, fiecare cu valoarea, responsabilul și data'),
      },
      {
        title: 'Reveniri pe care nu le uită nimeni',
        body: 'Sarcinile stau pe panouri numite de dumneavoastră, într-un tabel sau într-un calendar, și se sincronizează în ambele sensuri cu Google Calendar. Un flux de lucru poate crea una când un client cere o ofertă în chat, iar fiecare sarcină arată dacă a creat-o un om, un asistent sau o conversație.',
        shot: S.tasks('Panoul de sarcini: o revenire despre preț, o cerere de rambursare din chatul site-ului și o factură întârziată, fiecare cu prioritatea și termenul'),
      },
      {
        title: 'Vedeți unde se află vânzările',
        body: 'Oportunități deschise, prognoză ponderată, rata de câștig, numărul mediu de zile până la câștig, oportunități pe etape și un clasament pe responsabili. O oportunitate câștigată sau pierdută poate primi un motiv din listele dumneavoastră, așa că raportul spune mai mult decât câte.',
        shot: S.reports('Panoul CRM: venit câștigat, oportunități deschise, prognoză ponderată și rata de câștig, cu venitul câștigat în ultimele 30 de zile față de perioada anterioară'),
      },
    ],
  },
  price: {
    eyebrow: 'Cât costă',
    heading: 'CRM-ul în sine nu consumă credite.',
    body: 'Plătiți pentru oamenii care îl folosesc. Fiecare plan include locuri, iar creditele lui plătesc asistenții care răspund clienților și completează contactele.',
    rows: [
      { plan: 1, covers: 'CRM-ul pentru dumneavoastră și 3 colegi, plus 3.000 de credite pe lună pentru asistenți: aproximativ 3.000 de răspunsuri.' },
      { plan: 2, covers: 'CRM-ul pentru dumneavoastră și 5 colegi, plus 8.000 de credite pe lună: aproximativ 8.000 de răspunsuri.' },
      { plan: 3, covers: 'CRM-ul pentru dumneavoastră și 10 colegi, plus 25.000 de credite pe lună: aproximativ 25.000 de răspunsuri.' },
    ],
    note: 'Planul Free include CRM-ul pentru dumneavoastră și un coleg. Pe un plan plătit puteți adăuga oricând alți oameni, fiecare loc fiind facturat lunar.',
    link: 'Vedeți toate planurile',
  },
  proof: {
    eyebrow: 'În uz',
    heading: 'O singură fișă, alimentată de fiecare canal.',
    facts: [
      { value: '1.500+', label: 'conversații la care au răspuns asistenții noștri în noiembrie 2026' },
      { value: '10', label: 'canale prin care vă poate contacta un client, inclusiv chat, email și telefon' },
      { value: '6', label: 'ecrane pe aceleași date: contacte, companii, oportunități, sarcini, dubluri și rapoarte' },
      { value: '0', label: 'credite pentru folosirea CRM-ului, oricât ar lucra echipa în el' },
    ],
  },
  fits: {
    eyebrow: 'Parte dintr-o singură platformă',
    heading: 'CRM-ul este locul în care scrie tot restul.',
    body: 'Nimic nu se sincronizează între unelte separate: asistentul, inboxul și fluxurile de lucru citesc și scriu aceleași fișe.',
    items: [
      { name: 'Asistenți AI', desc: 'Răspund clienților în chat și la telefon, recunosc oamenii care au mai scris sau sunat și trec pe contact ce au aflat.', href: '/ai-assistants' },
      { name: 'Mesaje', desc: 'O singură coadă pentru toate canalele de chat și emailul, fiecare conversație lângă fișa clientului.', href: '/messages' },
      { name: 'Automatizări', desc: 'Fluxuri de lucru care deschid oportunități, creează sarcini și distribuie munca atunci când un client scrie, sună sau o oportunitate se schimbă.', href: '/automations' },
    ],
  },
  closing: {
    heading: 'Dați fiecărui client o singură fișă.',
    body: 'Începeți gratuit, dumneavoastră și un coleg, conectați un canal și vedeți primele contacte sosind împreună cu conversațiile lor.',
    ctaPrimary: 'Începeți gratuit',
    ctaSecondary: 'Programați o demonstrație',
  },
};

const ru: LandingCopy = {
  meta: {
    title: 'CRM с ИИ: одна карточка клиента для чата, почты и звонков | Fineguide',
    description:
      'CRM с ИИ, где у каждого клиента одна карточка: ассистенты заполняют контакт по ходу разговора, сделки и задачи рядом, а сама CRM не тратит кредиты. Начните бесплатно.',
  },
  hero: {
    eyebrow: 'CRM с ИИ',
    title: 'Никто не начинает',
    titleAccent: ' с клиентом с нуля.',
    subtitle:
      'Одна карточка на клиента для чата, почты и звонков. Ассистенты заполняют контакт прямо в разговоре, сделки и задачи лежат рядом, а тот, кто подхватывает клиента следующим, видит всё, что было.',
    ctaPrimary: 'Начать бесплатно',
    ctaSecondary: 'Записаться на демо',
    shot: S.record('Страница сделки: этап, сумма и ожидаемая дата закрытия, просроченный следующий шаг, вкладки с задачами, письмами и чатами, что просил клиент и комментарии команды'),
  },
  how: {
    eyebrow: 'Как это работает',
    heading: 'Карточка заполняется из разговоров, которые у вас уже идут.',
    body: 'Команда работает как раньше. CRM сама собирает, кто клиент и что произошло, поэтому никому не нужно ничего переносить вручную.',
    steps: [
      {
        title: 'Каждый разговор попадает в один контакт',
        body: 'Тот, кто пишет в WhatsApp, Telegram, Instagram или Facebook, становится контактом, и этот аккаунт сохраняется рядом с его почтой и номерами телефона. Цепочка писем привязывается к отправителю или его компании, а поля, которые собрал ассистент, появляются в контакте с отметкой, что это его работа.',
        shot: S.contacts('Список контактов: у каждого человека почта, телефон, компания, теги и число сделок и задач'),
      },
      {
        title: 'Сделки на доске, которую настраиваете вы',
        body: 'Сделки создаёт ваша команда, они приходят из лид-форм Facebook и из сценариев, которые вы включаете. У каждого этапа своя вероятность, и вы решаете, сколько сделка может стоять на этапе, прежде чем доска её отметит.',
        shot: S.deals('Доска сделок: открытые сделки на этапах New, Qualified и Proposal, у каждой сумма, ответственный и дата'),
      },
      {
        title: 'Повторные контакты, о которых никто не забудет',
        body: 'Задачи лежат на досках, которые вы называете сами, в таблице или в календаре и синхронизируются с Google Календарём в обе стороны. Сценарий может создать задачу, когда клиент просит в чате расчёт, а у каждой задачи видно, кто её создал: человек, ассистент или разговор.',
        shot: S.tasks('Доска задач: перезвонить по поводу цены, запрос на возврат из чата на сайте и просроченный счёт, у каждой приоритет и срок'),
      },
      {
        title: 'Видно, как идут продажи',
        body: 'Сделки в работе, взвешенный прогноз, доля выигранных сделок, среднее число дней до победы, сделки по этапам и рейтинг ответственных. Выигранной или проигранной сделке можно указать причину из ваших списков, и отчёт говорит больше, чем просто количество.',
        shot: S.reports('Панель CRM: выигранная выручка, сделки в работе, взвешенный прогноз и доля выигранных, а также выручка за последние 30 дней в сравнении с прошлым периодом'),
      },
    ],
  },
  price: {
    eyebrow: 'Сколько стоит',
    heading: 'Сама CRM не тратит кредиты.',
    body: 'Вы платите за людей, которые в ней работают. В каждый тариф входят места, а кредиты тарифа оплачивают ассистентов, которые отвечают клиентам и заполняют контакты.',
    rows: [
      { plan: 1, covers: 'CRM для вас и 3 коллег, плюс 3 000 кредитов в месяц для ассистентов: примерно 3 000 ответов.' },
      { plan: 2, covers: 'CRM для вас и 5 коллег, плюс 8 000 кредитов в месяц: примерно 8 000 ответов.' },
      { plan: 3, covers: 'CRM для вас и 10 коллег, плюс 25 000 кредитов в месяц: примерно 25 000 ответов.' },
    ],
    note: 'Бесплатный тариф включает CRM для вас и одного коллеги. На платном тарифе вы в любой момент можете добавить людей, каждое место оплачивается помесячно.',
    link: 'Все тарифы',
  },
  proof: {
    eyebrow: 'В работе',
    heading: 'Одна карточка, которую наполняет каждый канал.',
    facts: [
      { value: '1 500+', label: 'разговоров, на которые ответили наши ассистенты в ноябре 2026' },
      { value: '10', label: 'каналов, по которым с вами может связаться клиент, включая чат, почту и телефон' },
      { value: '6', label: 'экранов на одних данных: контакты, компании, сделки, задачи, дубли и отчёты' },
      { value: '0', label: 'кредитов за работу в CRM, сколько бы команда в ней ни работала' },
    ],
  },
  fits: {
    eyebrow: 'Часть одной платформы',
    heading: 'CRM: место, куда пишет всё остальное.',
    body: 'Между отдельными инструментами ничего не синхронизируется: ассистент, входящие и сценарии читают и пишут одни и те же карточки.',
    items: [
      { name: 'ИИ-ассистенты', desc: 'Отвечают клиентам в чате и по телефону, узнают тех, кто уже писал или звонил, и записывают собранное в контакт.', href: '/ai-assistants' },
      { name: 'Сообщения', desc: 'Одна очередь для всех каналов чата и почты, каждый разговор рядом с карточкой клиента.', href: '/messages' },
      { name: 'Автоматизация', desc: 'Сценарии, которые открывают сделки, создают задачи и распределяют работу, когда клиент пишет, звонит или меняется сделка.', href: '/automations' },
    ],
  },
  closing: {
    heading: 'Дайте каждому клиенту одну карточку.',
    body: 'Начните бесплатно вдвоём с коллегой, подключите канал и посмотрите, как появляются первые контакты вместе с их разговорами.',
    ctaPrimary: 'Начать бесплатно',
    ctaSecondary: 'Записаться на демо',
  },
};

export function crmLanding(lang: Lang): LandingCopy {
  return lang === 'ro' ? ro : lang === 'ru' ? ru : en;
}
