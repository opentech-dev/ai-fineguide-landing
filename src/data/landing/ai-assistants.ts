/**
 * The AI assistants' landing page (/ai-assistants/, /ro/ai-assistants/, /ru/ai-assistants/), on the shared structure
 * (src/data/landing/types.ts). Most visitors arrive from comparison pages about website chatbots
 * (/best/ai-chatbots-for-websites/), so it leads with a business whose customers write on the website and on messaging
 * apps and wait for an answer.
 *
 * Claims are the ones the page already made (src/i18n/*.ts, assistantsPage, audited): it answers from the documents,
 * websites and questions and answers you give it and can be limited to them; persona, role, greeting and custom
 * instructions; actions that call your own systems; it fills in the CONTACT record (it does not create deals); a person
 * takes over the same conversation when the customer asks or the rules say so. Channels: the page's own list, website
 * widget, WhatsApp, Telegram, Instagram, Messenger and Slack (six), plus AmoCRM and Kommo as CRM bridges.
 *
 * Price: an AI reply costs about 1 credit (pricing page, "What a credit buys"); a reply that answers a customer's file
 * (photo, voice note, document, video) costs one credit more (ai-backoffice-api CLAUDE.md, "A reply costs one credit
 * more per customer file", since 2026-11-28). Plan credits and the reply counts are the pricing page's creditsNote:
 * Starter about 3,000 replies, Business about 8,000, Premium about 25,000. Messages and the CRM cost no credits.
 *
 * Proof: 1,500+ conversations answered by assistants in November 2026 and 24 chat languages (src/data/home.ts header;
 * 24 is the website chat widget's languages, src/i18n/en.ts); 6 chat channels, the page's own list above.
 */
import type { Lang } from '../../i18n/utils';
import { guideShot, type LandingCopy } from './types';

/** The sign-up that opens the assistant's setup (the app reads `start`, apps/ai-workspace/src/lib/start-intent.ts). */
export const AI_ASSISTANTS_SIGNUP = 'https://app.fineguide.ai/register?start=assistant';

export interface AssistantsLanding extends LandingCopy {
  /** The contact band's real screen (the band's text stays in src/i18n, assistantsPage.leadAnatomy). */
  contactsShot: LandingCopy['hero']['shot'];
}

const S = {
  // Zoomed on the part that matters, so the screen reads at the width it is shown (16:10 frame).
  inbox: (alt: string) => guideShot('messages-handover-website', 1600, 1412, alt, { x: 0.415, y: 0.045, w: 0.585 }),
  learn: (alt: string) => guideShot('learning-context-websites', 1600, 823, alt, { x: 0.195, y: 0.07, w: 0.78 }),
  persona: (alt: string) => guideShot('assistant-persona', 1600, 1778, alt, { x: 0.195, y: 0.035, w: 0.79 }),
  channels: (alt: string) => guideShot('assistant-connect-apps', 1600, 823, alt, { x: 0.175, y: 0.06, w: 0.81 }),
  handover: (alt: string) => guideShot('messages-handover-instagram', 1600, 1245, alt, { x: 0.415, y: 0.05, w: 0.585 }),
  contacts: (alt: string) => guideShot('crm-contacts-list', 1600, 845, alt, { x: 0.175, y: 0.06, w: 0.82 }),
};

const en: AssistantsLanding = {
  meta: {
    title: 'AI Assistant for Website Chat, WhatsApp & Instagram | Fineguide',
    description:
      'An AI assistant that answers your customers on your website, WhatsApp, Instagram, Messenger and Telegram, from your own documents, and hands the chat to a person when needed. From €100 a month.',
  },
  hero: {
    eyebrow: 'AI assistants',
    title: 'Customers write in and wait.',
    titleAccent: ' Answer them straight away, on every channel.',
    subtitle:
      'On your website, WhatsApp, Instagram, Messenger and Telegram, an AI assistant answers every message at once, from your own documents and website, in your customer’s language. When it needs a person, someone from your team joins the same conversation, with the whole thread in front of them.',
    ctaPrimary: 'Start free',
    ctaSecondary: 'Book a demo',
    shot: S.inbox('A website chat: the assistant answers a customer about a damaged delivery, then a colleague joins the same conversation and opens a claim'),
  },
  how: {
    eyebrow: 'How it works',
    heading: 'Set it up once, answer everywhere.',
    body: 'The same assistant answers on every channel you connect, so you teach it and set its rules in one place.',
    steps: [
      {
        title: 'Teach it from what you already have',
        body: 'Add your website, documents and your own questions and answers. It answers from those, and you can limit it to only what it has learned from you. Keep in sync reads your site again as it changes.',
        shot: S.learn('The assistant’s learning context: four websites it reads, with 224 pages kept in sync'),
      },
      {
        title: 'Decide who it is and what it may do',
        body: 'Give it a name, a role, a welcome message and your own instructions. Actions let it call your own systems in a conversation, such as your booking system.',
        shot: S.persona('The assistant’s persona: its name, the company it speaks for, its role and its welcome message'),
      },
      {
        title: 'Put it on your channels',
        body: 'Add the chat widget to your website and connect WhatsApp, Instagram, Messenger, Telegram or Slack. AmoCRM and Kommo users can connect it there too.',
        shot: S.channels('Connect apps: WhatsApp, Facebook and Instagram connected, with Slack, Discord, Telegram, AmoCRM and Kommo ready to connect'),
      },
      {
        title: 'A person takes over when it matters',
        body: 'When the customer asks for a person, or the assistant reaches the limits you set, a colleague joins the same conversation in Messages and reads everything said before.',
        shot: S.handover('An Instagram conversation in Messages: the assistant passes a refund request to a colleague, who answers in the same thread'),
      },
    ],
  },
  price: {
    eyebrow: 'What it costs',
    heading: 'About 1 credit for each AI reply.',
    body: 'A reply that answers a file the customer sent, such as a photo, a voice note, a document or a video, costs one credit more. If the whole plan went on chat replies:',
    rows: [
      { plan: 1, covers: 'About 3,000 AI replies a month.' },
      { plan: 2, covers: 'About 8,000 AI replies a month.' },
      { plan: 3, covers: 'About 25,000 AI replies a month.' },
    ],
    note: 'Replies that need several actions cost a little more. Your team answering in Messages and using the CRM costs no credits.',
    link: 'See every plan',
  },
  proof: {
    eyebrow: 'In use',
    heading: 'Already answering real customers.',
    facts: [
      { value: '1,500+', label: 'conversations answered by our assistants in November 2026' },
      { value: '24', label: 'languages the website chat comes in' },
      { value: '6', label: 'chat channels: website, WhatsApp, Instagram, Messenger, Telegram and Slack' },
      { value: '1', label: 'credit for a standard AI reply' },
    ],
  },
  fits: {
    eyebrow: 'Part of one platform',
    heading: 'What the customer tells it is already where your team works.',
    body: 'Conversations, contacts and follow-ups live in the same place, so nothing is copied from one tool to another.',
    items: [
      { name: 'Messages', desc: 'Every channel’s conversations in one inbox, where your team takes over from the assistant.', href: '/messages' },
      { name: 'CRM', desc: 'The person becomes a contact, or is matched to the one you have, with the details the assistant collected.', href: '/crm' },
      { name: 'Automations', desc: 'Start a workflow when a chat is resolved or the assistant collects new details, such as a task for your team.', href: '/automations' },
    ],
  },
  closing: {
    heading: 'Answer every customer, on every channel, straight away.',
    body: 'Start free, teach the assistant your website and write to it yourself before any customer does.',
    ctaPrimary: 'Start free',
    ctaSecondary: 'Book a demo',
  },
  contactsShot: S.contacts('The CRM’s contacts: each person with their email, phone, company, tags, deals and tasks'),
};

const ro: AssistantsLanding = {
  meta: {
    title: 'Asistent AI pentru chatul de pe site, WhatsApp și Instagram | Fineguide',
    description:
      'Un asistent AI care răspunde clienților pe site, WhatsApp, Instagram, Messenger și Telegram, din documentele dumneavoastră, și predă conversația unui om când e nevoie. De la 100 € pe lună.',
  },
  hero: {
    eyebrow: 'Asistenți AI',
    title: 'Clienții vă scriu și așteaptă.',
    titleAccent: ' Răspundeți-le imediat, pe fiecare canal.',
    subtitle:
      'Pe site, WhatsApp, Instagram, Messenger și Telegram, un asistent AI răspunde imediat la fiecare mesaj, din documentele și site-ul dumneavoastră, în limba clientului. Când e nevoie de un om, un coleg intră în aceeași conversație și vede tot ce s-a spus.',
    ctaPrimary: 'Începeți gratuit',
    ctaSecondary: 'Programați o demonstrație',
    shot: S.inbox('Un chat de pe site: asistentul îi răspunde unei cliente despre o livrare deteriorată, apoi o colegă intră în aceeași conversație și deschide o reclamație'),
  },
  how: {
    eyebrow: 'Cum funcționează',
    heading: 'Îl configurați o dată, răspunde peste tot.',
    body: 'Același asistent răspunde pe fiecare canal pe care îl conectați, așa că îl învățați și îi stabiliți regulile într-un singur loc.',
    steps: [
      {
        title: 'Învățați-l din ce aveți deja',
        body: 'Adăugați site-ul, documentele și propriile întrebări și răspunsuri. Răspunde din acestea și îl puteți limita doar la ce a învățat de la dumneavoastră. Sincronizarea recitește site-ul când acesta se schimbă.',
        shot: S.learn('Contextul de învățare al asistentului: patru site-uri pe care le citește, cu 224 de pagini sincronizate'),
      },
      {
        title: 'Decideți cine este și ce poate face',
        body: 'Dați-i un nume, un rol, un mesaj de bun venit și instrucțiunile dumneavoastră. Prin acțiuni poate apela propriile sisteme în timpul conversației, de exemplu sistemul de programări.',
        shot: S.persona('Persona asistentului: numele, compania în numele căreia vorbește, rolul și mesajul de bun venit'),
      },
      {
        title: 'Puneți-l pe canalele dumneavoastră',
        body: 'Adăugați widgetul de chat pe site și conectați WhatsApp, Instagram, Messenger, Telegram sau Slack. Dacă lucrați în AmoCRM sau Kommo, îl puteți conecta și acolo.',
        shot: S.channels('Conectarea aplicațiilor: WhatsApp, Facebook și Instagram conectate, iar Slack, Discord, Telegram, AmoCRM și Kommo gata de conectat'),
      },
      {
        title: 'Un om preia când contează',
        body: 'Când clientul cere un om sau asistentul ajunge la limitele stabilite de dumneavoastră, un coleg intră în aceeași conversație în Mesaje și citește tot ce s-a spus înainte.',
        shot: S.handover('O conversație de pe Instagram în Mesaje: asistentul predă o cerere de rambursare unei colege, care răspunde în același fir'),
      },
    ],
  },
  price: {
    eyebrow: 'Cât costă',
    heading: 'Aproximativ 1 credit pentru fiecare răspuns AI.',
    body: 'Un răspuns la un fișier trimis de client, cum ar fi o fotografie, un mesaj vocal, un document sau un video, costă un credit în plus. Dacă tot planul ar merge pe răspunsuri în chat:',
    rows: [
      { plan: 1, covers: 'Aproximativ 3.000 de răspunsuri AI pe lună.' },
      { plan: 2, covers: 'Aproximativ 8.000 de răspunsuri AI pe lună.' },
      { plan: 3, covers: 'Aproximativ 25.000 de răspunsuri AI pe lună.' },
    ],
    note: 'Răspunsurile care cer mai multe acțiuni costă puțin mai mult. Când echipa răspunde în Mesaje și lucrează în CRM, nu se consumă credite.',
    link: 'Vedeți toate planurile',
  },
  proof: {
    eyebrow: 'În folosință',
    heading: 'Răspunde deja clienților reali.',
    facts: [
      { value: '1.500+', label: 'conversații la care au răspuns asistenții noștri în noiembrie 2026' },
      { value: '24', label: 'limbi în care este disponibil chatul de pe site' },
      { value: '6', label: 'canale de chat: site, WhatsApp, Instagram, Messenger, Telegram și Slack' },
      { value: '1', label: 'credit pentru un răspuns AI obișnuit' },
    ],
  },
  fits: {
    eyebrow: 'Parte dintr-o singură platformă',
    heading: 'Ce îi spune clientul ajunge deja acolo unde lucrează echipa.',
    body: 'Conversațiile, contactele și sarcinile sunt în același loc, așa că nimic nu se copiază dintr-un instrument în altul.',
    items: [
      { name: 'Mesaje', desc: 'Conversațiile de pe toate canalele într-o singură căsuță, unde echipa preia de la asistent.', href: '/messages' },
      { name: 'CRM', desc: 'Persoana devine contact sau este asociată cu contactul existent, cu detaliile adunate de asistent.', href: '/crm' },
      { name: 'Automatizări', desc: 'Porniți un flux de lucru când un chat este rezolvat sau asistentul adună detalii noi, de exemplu o sarcină pentru echipă.', href: '/automations' },
    ],
  },
  closing: {
    heading: 'Răspundeți fiecărui client, pe fiecare canal, imediat.',
    body: 'Începeți gratuit, învățați asistentul din site-ul dumneavoastră și scrieți-i chiar dumneavoastră înaintea oricărui client.',
    ctaPrimary: 'Începeți gratuit',
    ctaSecondary: 'Programați o demonstrație',
  },
  contactsShot: S.contacts('Contactele din CRM: fiecare persoană cu emailul, telefonul, compania, etichetele, tranzacțiile și sarcinile ei'),
};

const ru: AssistantsLanding = {
  meta: {
    title: 'ИИ-ассистент для чата на сайте, WhatsApp и Instagram | Fineguide',
    description:
      'ИИ-ассистент отвечает вашим клиентам на сайте, в WhatsApp, Instagram, Messenger и Telegram по вашим документам и передаёт разговор сотруднику, когда это нужно. От 100 € в месяц.',
  },
  hero: {
    eyebrow: 'ИИ-ассистенты',
    title: 'Клиенты пишут и ждут.',
    titleAccent: ' Отвечайте им сразу, в каждом канале.',
    subtitle:
      'На сайте, в WhatsApp, Instagram, Messenger и Telegram ИИ-ассистент сразу отвечает на каждое сообщение по вашим документам и сайту, на языке клиента. Когда нужен человек, сотрудник подключается к тому же разговору и видит всю переписку.',
    ctaPrimary: 'Начать бесплатно',
    ctaSecondary: 'Записаться на демо',
    shot: S.inbox('Чат на сайте: ассистент отвечает клиентке о повреждённой доставке, затем сотрудница подключается к тому же разговору и открывает претензию'),
  },
  how: {
    eyebrow: 'Как это работает',
    heading: 'Настраиваете один раз, отвечает везде.',
    body: 'Один и тот же ассистент отвечает во всех подключённых каналах, поэтому вы обучаете его и задаёте правила в одном месте.',
    steps: [
      {
        title: 'Обучите его тому, что у вас уже есть',
        body: 'Добавьте сайт, документы и свои вопросы и ответы. Он отвечает по ним, и его можно ограничить только тем, что он узнал от вас. Синхронизация перечитывает сайт, когда тот меняется.',
        shot: S.learn('Обучающий контекст ассистента: четыре сайта, которые он читает, 224 страницы синхронизируются'),
      },
      {
        title: 'Решите, кто он и что ему можно',
        body: 'Дайте ему имя, роль, приветствие и свои инструкции. С помощью действий он может обращаться к вашим системам прямо в разговоре, например к системе записи.',
        shot: S.persona('Персона ассистента: имя, компания, от имени которой он говорит, роль и приветствие'),
      },
      {
        title: 'Подключите его к своим каналам',
        body: 'Добавьте виджет чата на сайт и подключите WhatsApp, Instagram, Messenger, Telegram или Slack. Если вы работаете в AmoCRM или Kommo, его можно подключить и туда.',
        shot: S.channels('Подключение приложений: WhatsApp, Facebook и Instagram подключены, Slack, Discord, Telegram, AmoCRM и Kommo готовы к подключению'),
      },
      {
        title: 'Человек подключается, когда это важно',
        body: 'Когда клиент просит живого сотрудника или ассистент доходит до заданных вами границ, коллега подключается к тому же разговору в Сообщениях и видит всё, что было сказано раньше.',
        shot: S.handover('Разговор из Instagram в Сообщениях: ассистент передаёт запрос на возврат сотруднице, и она отвечает в той же переписке'),
      },
    ],
  },
  price: {
    eyebrow: 'Сколько стоит',
    heading: 'Около 1 кредита за каждый ответ ИИ.',
    body: 'Ответ на файл, который прислал клиент, например фото, голосовое сообщение, документ или видео, стоит на один кредит больше. Если весь тариф уходит на ответы в чате:',
    rows: [
      { plan: 1, covers: 'Около 3 000 ответов ИИ в месяц.' },
      { plan: 2, covers: 'Около 8 000 ответов ИИ в месяц.' },
      { plan: 3, covers: 'Около 25 000 ответов ИИ в месяц.' },
    ],
    note: 'Ответы, которым нужно несколько действий, стоят немного больше. Ответы команды в Сообщениях и работа в CRM кредитов не расходуют.',
    link: 'Все тарифы',
  },
  proof: {
    eyebrow: 'В работе',
    heading: 'Уже отвечает настоящим клиентам.',
    facts: [
      { value: '1 500+', label: 'разговоров, на которые ответили наши ассистенты в ноябре 2026' },
      { value: '24', label: 'языка, на которых работает чат на сайте' },
      { value: '6', label: 'каналов чата: сайт, WhatsApp, Instagram, Messenger, Telegram и Slack' },
      { value: '1', label: 'кредит за обычный ответ ИИ' },
    ],
  },
  fits: {
    eyebrow: 'Часть одной платформы',
    heading: 'Всё, что рассказал клиент, уже там, где работает команда.',
    body: 'Разговоры, контакты и задачи находятся в одном месте, поэтому ничего не нужно переносить из одного инструмента в другой.',
    items: [
      { name: 'Сообщения', desc: 'Разговоры из всех каналов в одном окне, где команда подхватывает разговор у ассистента.', href: '/messages' },
      { name: 'CRM', desc: 'Человек становится контактом или связывается с уже существующим, вместе с данными, которые собрал ассистент.', href: '/crm' },
      { name: 'Автоматизации', desc: 'Запускайте сценарий, когда чат решён или ассистент собрал новые данные, например задачу для команды.', href: '/automations' },
    ],
  },
  closing: {
    heading: 'Отвечайте каждому клиенту, в каждом канале, сразу.',
    body: 'Начните бесплатно, обучите ассистента по своему сайту и напишите ему сами раньше любого клиента.',
    ctaPrimary: 'Начать бесплатно',
    ctaSecondary: 'Записаться на демо',
  },
  contactsShot: S.contacts('Контакты в CRM: у каждого человека email, телефон, компания, теги, сделки и задачи'),
};

export function aiAssistantsLanding(lang: Lang): AssistantsLanding {
  return lang === 'ro' ? ro : lang === 'ru' ? ru : en;
}
