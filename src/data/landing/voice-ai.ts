/**
 * The AI phone agent's landing page (/voice-ai/, /ro/voice-ai/, /ru/voice-ai/), on the shared structure
 * (src/data/landing/types.ts). It is the best-converting product page on the site (1 Nov to 19 Dec 2026: 29 visits,
 * 7 sign-up clicks), so it leads with the problem a business has on the phone, not the feature.
 *
 * Claims are the ones the page already made and scripts/verify-claims.mjs holds to the voice bridge: 14 languages,
 * transfer to your call-centre number, callback requests as CRM tasks, after-hours handling, greeting known callers by
 * name, campaigns of three kinds. The product does NOT detect voicemail, keep recordings in the app, summarise calls,
 * make warm or outbound transfers, route to teams, click-to-call or clone voices: nothing here may say so.
 *
 * Price: 10 credits a minute (src/i18n/en.ts, pricingPage), counted from the answer, per second, one-minute minimum.
 * Plan credits: Starter 3,000, Business 8,000, Premium 25,000 (the pricing page's creditsNote), so 300, 800 and 2,500
 * minutes when the whole plan goes on calls.
 *
 * Proof: AI phone calls in production, Usage rows with source voice_ai, counted 2026-12-20 (read-only): 1,212 calls and
 * 2,139 minutes from September to 20 December 2026 (Sep 312, Oct 424, Nov 250, Dec 226).
 */
import type { Lang } from '../../i18n/utils';
import { guideShot, type LandingCopy } from './types';

/** The sign-up that starts with the phone agent (the app reads `start`, apps/ai-workspace/src/lib/start-intent.ts). */
export const VOICE_AI_SIGNUP = 'https://app.fineguide.ai/register?start=phone-agent';

const S = {
  // Zoomed on the part each step is about (`crop`, src/data/home.ts), so the screen reads at the width it is shown.
  // The hero is inbound: each of the business's numbers and the AI assistant that answers it.
  answers: (alt: string) => guideShot('number-routing', 1600, 667, alt, { x: 0.18, y: 0.1, w: 0.66 }),
  // Captured from the app's preview (telephony-integration-new) with made-up details, cut above the setup steps.
  connect: (alt: string) => guideShot('telephony-connect-sip', 1600, 672, alt),
  knows: (alt: string) => guideShot('learning-context-documents', 1600, 923, alt, { x: 0.2, y: 0.06, w: 0.78 }),
  tasks: (alt: string) => guideShot('crm-tasks-board', 1600, 934, alt, { x: 0.17, y: 0.1, w: 0.56 }),
  campaign: (alt: string) => guideShot('campaign-report-full', 1600, 1500, alt, { x: 0, y: 0, w: 0.52 }),
};

const en: LandingCopy = {
  meta: {
    title: 'AI Phone Answering on Your Own Numbers | Fineguide',
    description:
      'An AI phone agent that answers every call on your own numbers in 14 languages, knows callers from your CRM, puts a person on the line and calls whole lists. From €100 a month.',
  },
  hero: {
    eyebrow: 'AI phone agent',
    title: 'Every call answered,',
    titleAccent: ' even when nobody is free.',
    subtitle:
      'An AI agent on the numbers you already have. It answers in 14 languages, knows callers from your CRM, puts a person on the line when the caller asks, and turns every missed chance into a callback task.',
    ctaPrimary: 'Start free',
    ctaSecondary: 'Book a demo',
    shot: S.answers('Number routing: four of the business’s own phone numbers, three answered by an AI assistant'),
  },
  how: {
    eyebrow: 'How it works',
    heading: 'On your phones in an afternoon.',
    body: 'No new numbers, no new phone system. You connect what you have and decide who answers what.',
    steps: [
      {
        title: 'Connect your numbers',
        body: 'Add the SIP account your carrier or PBX already gives you, then give each number to the assistant that should answer it. Your numbers and caller ID stay with your carrier.',
        shot: S.connect('Connecting a phone system: Twilio, Asterisk, FreePBX, 3CX or any SIP account, with its host, port and username'),
      },
      {
        title: 'Teach it your business',
        body: 'Give it your documents, price lists and website. The same assistant answers chat and calls, so you set it up once.',
        shot: S.knows('The documents an assistant answers from: price lists, terms and product sheets'),
      },
      {
        title: 'It answers, and knows when to stop',
        body: 'It answers while the caller speaks and can be interrupted like a person. Asked for a human, it transfers to your call-centre number; out of hours, it takes a callback request that lands on your task board.',
        shot: S.tasks('The task board, with a call-back task for a customer who asked about pricing'),
      },
      {
        title: 'It calls lists for you too',
        body: 'Run a campaign: a list, a script and calling hours. It calls in each person’s language, tries again when nobody answers, and reports what came of every call.',
        shot: S.campaign('A finished survey campaign: 128 people called and the outcome of each call'),
      },
    ],
  },
  price: {
    eyebrow: 'What it costs',
    heading: '10 credits a minute, only while somebody is talking.',
    body: 'Calls are charged from the moment they are answered, never while ringing, per second, with a one-minute minimum. If the whole plan went on calls:',
    rows: [
      { plan: 1, covers: 'About 300 minutes of AI calls a month.' },
      { plan: 2, covers: 'About 800 minutes of AI calls a month.' },
      { plan: 3, covers: 'About 2,500 minutes of AI calls a month.' },
    ],
    note: 'The same credits also pay for chat replies and call scoring, and your team shares them. Your carrier bills the line as it does today.',
    link: 'See every plan',
  },
  proof: {
    eyebrow: 'In use',
    heading: 'Already on real phone lines.',
    facts: [
      { value: '1,200+', label: 'calls answered and made by our AI agents since September' },
      { value: '14', label: 'languages, switching to the one the caller speaks' },
      { value: '3', label: 'kinds of campaign: outreach, survey and promotion' },
      { value: '1 min', label: 'minimum per call, then charged by the second' },
    ],
  },
  fits: {
    eyebrow: 'Part of one platform',
    heading: 'What the call leaves behind is already in the right place.',
    body: 'The agent is the same assistant your website chat runs on, so nothing is set up twice and nothing is copied across.',
    items: [
      { name: 'CRM', desc: 'Known callers are greeted by name, and callback requests become tasks on the caller’s record.', href: '/crm' },
      { name: 'Campaigns', desc: 'Outbound calling to a list, with retries, calling hours and a report per campaign.', href: '/campaigns' },
      { name: 'Call scoring', desc: 'Score the agent’s calls on a scorecard made for AI voice agents, beside your people’s.', href: '/call-scoring' },
    ],
  },
  closing: {
    heading: 'Stop losing the calls nobody could pick up.',
    body: 'Start free, connect a number and call it yourself before any customer does.',
    ctaPrimary: 'Start free',
    ctaSecondary: 'Book a demo',
  },
};

const ro: LandingCopy = {
  meta: {
    title: 'Răspuns AI la telefon, pe numerele dumneavoastră | Fineguide',
    description:
      'Un agent AI care răspunde la fiecare apel pe numerele dumneavoastră, în 14 limbi, recunoaște apelanții din CRM, face legătura cu un coleg și sună liste întregi. De la 100 € pe lună.',
  },
  hero: {
    eyebrow: 'Agent AI la telefon',
    title: 'Fiecare apel primește răspuns,',
    titleAccent: ' chiar și când nimeni nu e liber.',
    subtitle:
      'Un agent AI pe numerele pe care le aveți deja. Răspunde în 14 limbi, recunoaște apelanții din CRM, face legătura cu un om când apelantul cere și transformă fiecare apel pierdut într-o sarcină de revenire.',
    ctaPrimary: 'Începeți gratuit',
    ctaSecondary: 'Programați o demonstrație',
    shot: S.answers('Rutarea numerelor: patru numere de telefon ale firmei, trei dintre ele preluate de un asistent AI'),
  },
  how: {
    eyebrow: 'Cum funcționează',
    heading: 'Pe telefoanele dumneavoastră într-o după-amiază.',
    body: 'Fără numere noi și fără o centrală nouă. Conectați ce aveți și decideți cine răspunde la ce.',
    steps: [
      {
        title: 'Conectați numerele',
        body: 'Adăugați contul SIP pe care vi-l dă deja operatorul sau centrala, apoi dați fiecare număr asistentului care trebuie să răspundă. Numerele și ID-ul de apelant rămân la operatorul dumneavoastră.',
        shot: S.connect('Conectarea unei centrale telefonice: Twilio, Asterisk, FreePBX, 3CX sau orice cont SIP, cu host, port și utilizator'),
      },
      {
        title: 'Învățați-l afacerea dumneavoastră',
        body: 'Dați-i documentele, listele de prețuri și site-ul. Același asistent răspunde în chat și la telefon, așa că îl configurați o singură dată.',
        shot: S.knows('Documentele din care răspunde un asistent: liste de prețuri, condiții și fișe de produs'),
      },
      {
        title: 'Răspunde și știe când să se oprească',
        body: 'Răspunde în timp ce apelantul vorbește și poate fi întrerupt ca un om. Când i se cere un om, transferă apelul la numărul call centerului; în afara programului, preia o cerere de revenire care ajunge pe panoul de sarcini.',
        shot: S.tasks('Panoul de sarcini, cu o sarcină de revenire pentru un client care a întrebat de preț'),
      },
      {
        title: 'Sună și liste pentru dumneavoastră',
        body: 'Porniți o campanie: o listă, un scenariu și orele de apel. Sună în limba fiecărei persoane, încearcă din nou când nu răspunde nimeni și raportează rezultatul fiecărui apel.',
        shot: S.campaign('O campanie de sondaj încheiată: 128 de persoane sunate și rezultatul fiecărui apel'),
      },
    ],
  },
  price: {
    eyebrow: 'Cât costă',
    heading: '10 credite pe minut, doar cât timp se vorbește.',
    body: 'Apelurile se taxează din momentul în care se răspunde, niciodată cât sună, la secundă, cu minimum un minut. Dacă tot planul ar merge pe apeluri:',
    rows: [
      { plan: 1, covers: 'Aproximativ 300 de minute de apeluri AI pe lună.' },
      { plan: 2, covers: 'Aproximativ 800 de minute de apeluri AI pe lună.' },
      { plan: 3, covers: 'Aproximativ 2.500 de minute de apeluri AI pe lună.' },
    ],
    note: 'Aceleași credite plătesc și răspunsurile din chat și evaluarea apelurilor, iar echipa le împarte. Linia o plătiți operatorului, ca și acum.',
    link: 'Vedeți toate planurile',
  },
  proof: {
    eyebrow: 'În folosință',
    heading: 'Deja pe linii telefonice reale.',
    facts: [
      { value: '1.200+', label: 'apeluri primite și făcute de agenții noștri AI din septembrie' },
      { value: '14', label: 'limbi, trecând la limba în care vorbește apelantul' },
      { value: '3', label: 'tipuri de campanii: contactare, sondaj și promoție' },
      { value: '1 min', label: 'minimum pe apel, apoi taxare la secundă' },
    ],
  },
  fits: {
    eyebrow: 'Parte dintr-o singură platformă',
    heading: 'Ce rămâne după apel e deja la locul potrivit.',
    body: 'Agentul este același asistent pe care rulează chatul de pe site, așa că nimic nu se configurează de două ori și nimic nu se copiază dintr-o parte în alta.',
    items: [
      { name: 'CRM', desc: 'Apelanții cunoscuți sunt salutați pe nume, iar cererile de revenire devin sarcini pe fișa apelantului.', href: '/crm' },
      { name: 'Campanii', desc: 'Apeluri către o listă, cu reîncercări, ore de apel și un raport pentru fiecare campanie.', href: '/campaigns' },
      { name: 'Evaluarea apelurilor', desc: 'Evaluați apelurile agentului cu o fișă făcută pentru agenți vocali AI, alături de ale echipei.', href: '/call-scoring' },
    ],
  },
  closing: {
    heading: 'Nu mai pierdeți apelurile la care nu a putut răspunde nimeni.',
    body: 'Începeți gratuit, conectați un număr și sunați-l chiar dumneavoastră înaintea oricărui client.',
    ctaPrimary: 'Începeți gratuit',
    ctaSecondary: 'Programați o demonstrație',
  },
};

const ru: LandingCopy = {
  meta: {
    title: 'ИИ отвечает на звонки на ваших номерах | Fineguide',
    description:
      'ИИ-агент отвечает на каждый звонок на ваших номерах на 14 языках, узнаёт звонящих по CRM, соединяет с сотрудником и обзванивает списки. От 100 € в месяц.',
  },
  hero: {
    eyebrow: 'ИИ-агент на телефоне',
    title: 'Ответ на каждый звонок,',
    titleAccent: ' даже когда все заняты.',
    subtitle:
      'ИИ-агент на номерах, которые у вас уже есть. Он отвечает на 14 языках, узнаёт звонящих по CRM, соединяет с сотрудником, когда его просят, и превращает каждый упущенный звонок в задачу перезвонить.',
    ctaPrimary: 'Начать бесплатно',
    ctaSecondary: 'Записаться на демо',
    shot: S.answers('Маршрутизация номеров: четыре собственных номера компании, на три из них отвечает ИИ-ассистент'),
  },
  how: {
    eyebrow: 'Как это работает',
    heading: 'На ваших телефонах за полдня.',
    body: 'Без новых номеров и новой АТС. Подключаете то, что есть, и решаете, кто на что отвечает.',
    steps: [
      {
        title: 'Подключите номера',
        body: 'Добавьте SIP-аккаунт, который уже даёт ваш оператор или АТС, и закрепите каждый номер за ассистентом, который должен на нём отвечать. Номера и определитель остаются у вашего оператора.',
        shot: S.connect('Подключение телефонии: Twilio, Asterisk, FreePBX, 3CX или любой SIP-аккаунт, с хостом, портом и логином'),
      },
      {
        title: 'Расскажите ему о вашем бизнесе',
        body: 'Дайте ему документы, прайс-листы и сайт. Один и тот же ассистент отвечает в чате и по телефону, поэтому настраивается он один раз.',
        shot: S.knows('Документы, по которым отвечает ассистент: прайс-листы, условия и описания товаров'),
      },
      {
        title: 'Отвечает и знает, когда остановиться',
        body: 'Отвечает, пока собеседник говорит, и его можно перебить, как человека. Если просят живого сотрудника, переводит звонок на номер колл-центра; в нерабочее время принимает просьбу перезвонить, и она появляется на доске задач.',
        shot: S.tasks('Доска задач с задачей перезвонить клиенту, который спрашивал о цене'),
      },
      {
        title: 'И обзванивает списки за вас',
        body: 'Запустите кампанию: список, сценарий и часы звонков. Агент звонит каждому на его языке, перезванивает, если не ответили, и показывает результат каждого звонка.',
        shot: S.campaign('Завершённая кампания-опрос: 128 человек обзвонено и результат каждого звонка'),
      },
    ],
  },
  price: {
    eyebrow: 'Сколько стоит',
    heading: '10 кредитов в минуту, только пока идёт разговор.',
    body: 'Звонок оплачивается с момента ответа, никогда за гудки, посекундно, минимум одна минута. Если весь тариф уходит на звонки:',
    rows: [
      { plan: 1, covers: 'Около 300 минут ИИ-звонков в месяц.' },
      { plan: 2, covers: 'Около 800 минут ИИ-звонков в месяц.' },
      { plan: 3, covers: 'Около 2 500 минут ИИ-звонков в месяц.' },
    ],
    note: 'Те же кредиты оплачивают ответы в чате и оценку звонков, и команда расходует их вместе. Линию оплачиваете оператору, как и сейчас.',
    link: 'Все тарифы',
  },
  proof: {
    eyebrow: 'В работе',
    heading: 'Уже на настоящих телефонных линиях.',
    facts: [
      { value: '1 200+', label: 'входящих и исходящих звонков наших ИИ-агентов с сентября' },
      { value: '14', label: 'языков, с переходом на язык звонящего' },
      { value: '3', label: 'вида кампаний: обзвон, опрос и промо' },
      { value: '1 мин', label: 'минимум за звонок, дальше посекундно' },
    ],
  },
  fits: {
    eyebrow: 'Часть одной платформы',
    heading: 'Всё, что остаётся после звонка, уже на своём месте.',
    body: 'Агент — это тот же ассистент, что работает в чате на вашем сайте, поэтому ничего не нужно настраивать дважды или переносить вручную.',
    items: [
      { name: 'CRM', desc: 'Знакомых клиентов приветствует по имени, а просьбы перезвонить становятся задачами в карточке клиента.', href: '/crm' },
      { name: 'Кампании', desc: 'Обзвон списка с повторными попытками, часами звонков и отчётом по каждой кампании.', href: '/campaigns' },
      { name: 'Оценка звонков', desc: 'Оценивайте звонки агента по чек-листу для голосовых ИИ-агентов рядом со звонками сотрудников.', href: '/call-scoring' },
    ],
  },
  closing: {
    heading: 'Хватит терять звонки, на которые некому ответить.',
    body: 'Начните бесплатно, подключите номер и позвоните на него сами раньше любого клиента.',
    ctaPrimary: 'Начать бесплатно',
    ctaSecondary: 'Записаться на демо',
  },
};

export function voiceAiLanding(lang: Lang): LandingCopy {
  return lang === 'ro' ? ro : lang === 'ru' ? ru : en;
}

/**
 * The hero's call card (src/components/landing/CallCard.astro): one after-hours call, drawn, not a screenshot. It shows
 * only what the hero says the agent does: it answers when nobody is free, knows the caller from the CRM and leaves a
 * callback task. It books nothing and promises no time, since the agent does not read anybody's calendar.
 */
export interface CallCardCopy {
  label: string;
  status: string;
  number: string;
  when: string;
  answering: string;
  initials: string;
  caller: string;
  callerShort: string;
  known: string;
  aiName: string;
  lines: { ai: boolean; text: string }[];
  taskTitle: string;
  taskDetail: string;
}

const callEn: CallCardCopy = {
  label: 'Illustration of a call: after hours, the AI agent answers, knows the caller from the CRM and leaves a callback task',
  status: 'Incoming call',
  number: '+44 20 7946 0321',
  when: '21:42, office closed',
  answering: 'AI agent answering',
  initials: 'DP',
  caller: 'Daniel Price',
  callerShort: 'Daniel',
  known: 'Known from your CRM · customer since 2025',
  aiName: 'AI agent',
  lines: [
    { ai: true, text: 'Good evening, Bellmont Dental. How can I help?' },
    { ai: false, text: 'Hi, I need to move my appointment on Thursday.' },
    { ai: true, text: 'Of course, Daniel. I’ll ask the clinic to call you tomorrow morning with a new time. Is this number best?' },
    { ai: false, text: 'Yes, this one. Thank you.' },
  ],
  taskTitle: 'Callback task created',
  taskDetail: 'Call Daniel Price to move Thursday’s appointment · due tomorrow, 09:00',
};

const callRo: CallCardCopy = {
  label: 'Ilustrația unui apel: după program, agentul AI răspunde, recunoaște apelantul din CRM și lasă o sarcină de revenire',
  status: 'Apel primit',
  number: '+44 20 7946 0321',
  when: '21:42, după program',
  answering: 'Răspunde agentul AI',
  initials: 'DP',
  caller: 'Daniel Price',
  callerShort: 'Daniel',
  known: 'Cunoscut din CRM · client din 2025',
  aiName: 'Agent AI',
  lines: [
    { ai: true, text: 'Bună seara, Bellmont Dental. Cu ce vă pot ajuta?' },
    { ai: false, text: 'Bună, aș vrea să mut programarea de joi.' },
    { ai: true, text: 'Desigur, Daniel. Rog clinica să vă sune mâine dimineață cu o oră nouă. Vă sunăm la acest număr?' },
    { ai: false, text: 'Da, la acesta. Mulțumesc.' },
  ],
  taskTitle: 'Sarcină de revenire creată',
  taskDetail: 'Sunați-l pe Daniel Price pentru a muta programarea de joi · termen mâine, 09:00',
};

const callRu: CallCardCopy = {
  label: 'Иллюстрация звонка: в нерабочее время ИИ-агент отвечает, узнаёт звонящего по CRM и создаёт задачу перезвонить',
  status: 'Входящий звонок',
  number: '+44 20 7946 0321',
  when: '21:42, офис закрыт',
  answering: 'Отвечает ИИ-агент',
  initials: 'DP',
  caller: 'Daniel Price',
  callerShort: 'Daniel',
  known: 'Известен по CRM · клиент с 2025 года',
  aiName: 'ИИ-агент',
  lines: [
    { ai: true, text: 'Добрый вечер, Bellmont Dental. Чем могу помочь?' },
    { ai: false, text: 'Здравствуйте, мне нужно перенести запись на четверг.' },
    { ai: true, text: 'Конечно, Дэниел. Попрошу клинику перезвонить вам завтра утром и предложить новое время. Звонить на этот номер?' },
    { ai: false, text: 'Да, на этот. Спасибо.' },
  ],
  taskTitle: 'Задача перезвонить создана',
  taskDetail: 'Позвонить Daniel Price, перенести запись на четверг · срок завтра, 09:00',
};

export function voiceAiCall(lang: Lang): CallCardCopy {
  return lang === 'ro' ? callRo : lang === 'ru' ? callRu : callEn;
}
