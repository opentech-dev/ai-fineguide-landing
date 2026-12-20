/**
 * The calling campaigns' landing page (/campaigns/, /ro/campaigns/, /ru/campaigns/), on the shared structure
 * (src/data/landing/types.ts). It leads with the job a team does by hand today: working through a call list.
 *
 * Claims are the ones the page already made (src/i18n/*.ts, campaignsPage, and src/data/page-extras.ts 'campaigns',
 * both audited against ai-backoffice-api modules/campaigns): three kinds (outreach, survey, promotion); a test call to
 * your own phone before anybody real is dialled; retries on no answer, busy or a failed call, three tries by default
 * (DEFAULT_CAMPAIGN_RETRY), never after a decline; calling hours per weekday on the campaign's own time zone;
 * pause, resume, stop; transcripts, survey answers and promotion outcomes per call, CSV export; your own carrier or PBX
 * over SIP. Calls at once: "as many as you set, as long as the phone line and our voice servers have room; for hundreds
 * of calls an hour, tell us first" (product-faq.ts, campaigns): there is a shared platform cap, so nothing here promises
 * more. A segment keeps the contacts it was saved with; it is not a live filter.
 *
 * Price: 10 credits per answered minute, one-minute minimum (src/i18n/en.ts pricingPage, the voice-ai page). Plan
 * credits Starter 3,000, Business 8,000, Premium 25,000, so about 300, 800 and 2,500 minutes when the whole plan goes
 * on calls. The credits estimate is what the campaign screen itself shows (campaign-report-full: estimated, spent, one
 * call), worded without promising when it appears.
 *
 * Proof: 1,200+ AI phone calls since September (src/data/landing/voice-ai.ts header: Usage rows with source voice_ai,
 * counted 2026-12-20, inbound and campaign calls together); 14 phone languages (src/data/home.ts header); 3 kinds of
 * campaign and 3 tries by default (product facts above).
 */
import type { Lang } from '../../i18n/utils';
import { guideShot, type LandingCopy } from './types';

const S = {
  // Zoomed on the part each step is about (`crop`, src/data/home.ts), so the screen reads at the width it is shown.
  calling: (alt: string) => guideShot('campaign-contacts', 1600, 1989, alt, { x: 0, y: 0, w: 0.62 }),
  rules: (alt: string) => guideShot('campaign-report-full', 1600, 1500, alt, { x: 0.548, y: 0.483, w: 0.452 }),
  outcomes: (alt: string) => guideShot('campaign-outcome-chart', 1600, 426, alt, { x: 0.29, y: 0, w: 0.426 }),
  answers: (alt: string) => guideShot('campaign-survey-answers', 1600, 800, alt),
};

const en: LandingCopy = {
  meta: {
    title: 'AI Calling Campaigns: Outbound Calls on Your Own Numbers | Fineguide',
    description:
      'An AI voice agent calls your list on your own phone numbers, inside your calling hours, tries again when nobody answers and records every outcome. Outreach, surveys and promotions.',
  },
  hero: {
    eyebrow: 'Calling campaigns',
    title: 'Every name on your list called,',
    titleAccent: ' without anyone dialling.',
    subtitle:
      'An AI voice agent works through your list on your own phone numbers, only inside the hours you set, tries again when nobody answers and keeps what came of every call: a transcript, survey answers or the outcome of an offer.',
    ctaPrimary: 'Start free',
    ctaSecondary: 'Book a demo',
    shot: S.calling('A campaign calling now: 54 of 128 people called, each with the call’s status, retries scheduled and the recording'),
  },
  how: {
    eyebrow: 'How it works',
    heading: 'A list, a script and the hours you allow.',
    body: 'You decide who is called, what the call is for and when. The agent does the dialling.',
    steps: [
      {
        title: 'Set who it calls and how',
        body: 'Pick the kind of campaign: outreach, survey or promotion. Upload a CSV, pick contacts or a tag from your CRM, or reuse a saved segment, which keeps the contacts it was saved with. Choose the tries per person, the wait after each outcome and how many calls run at once.',
        shot: S.rules('The campaign’s list and calling rules: 128 people from two segments, up to 3 tries, retry delays per outcome, never again after a refusal, 7 calls at once'),
      },
      {
        title: 'Hear it first, then let it call',
        body: 'Place a test call to your own phone and hear what a customer would. Then it dials inside the hours you set for each day of the week, tries again on no answer or busy, and never calls again someone who said no. Pause, resume or stop it at any time.',
        shot: S.outcomes('Part of a campaign’s outcome chart: 18 calls not answered and 4 busy, to be tried again, and 6 rejected and 7 not interested, never called again'),
      },
      {
        title: 'Read the result, not the recordings',
        body: 'Survey answers are pulled out of each call as it ends and added up across the campaign. A promotion counts each outcome, accepted, declined or callback requested. Every call is kept as a transcript, and the results export to CSV.',
        shot: S.answers('Survey results: satisfaction averaging 4.10 out of 5 from 41 answers, and 85% who would recommend the business'),
      },
    ],
  },
  price: {
    eyebrow: 'What it costs',
    heading: '10 credits a minute, only for calls that are answered.',
    body: 'A call is charged from the moment it is answered, never while it rings, per second, with a one-minute minimum. If the whole plan went on campaign calls:',
    rows: [
      { plan: 1, covers: 'About 300 minutes of AI calls a month.' },
      { plan: 2, covers: 'About 800 minutes of AI calls a month.' },
      { plan: 3, covers: 'About 2,500 minutes of AI calls a month.' },
    ],
    note: 'Each campaign shows its estimated credits, from the number of people and the length of one call, beside what it has spent. Your carrier bills the line as it does today.',
    link: 'See every plan',
  },
  proof: {
    eyebrow: 'In use',
    heading: 'Already calling on real phone lines.',
    facts: [
      { value: '1,200+', label: 'calls answered and made by our AI agents since September' },
      { value: '14', label: 'languages, so each person is called in theirs' },
      { value: '3', label: 'kinds of campaign: outreach, survey and promotion' },
      { value: '3', label: 'tries per person by default, with your own wait after each outcome' },
    ],
    note: 'Calls at once: as many as you set, as long as the phone line and our voice servers have room for them. For hundreds of calls an hour, tell us before you start and we plan the capacity with you.',
  },
  fits: {
    eyebrow: 'Part of one platform',
    heading: 'The list comes from your CRM, and the calls go back to it.',
    body: 'A campaign runs on the same assistant, numbers and contacts as the rest of Fineguide, so nothing is exported to a separate dialler.',
    items: [
      { name: 'AI phone agent', desc: 'The same agent answers your incoming calls, transfers to your team and takes callback requests.', href: '/voice-ai' },
      { name: 'CRM', desc: 'Call lists from your contacts and tags, saved as segments for the next campaign.', href: '/crm' },
      { name: 'Call scoring', desc: 'Score the agent’s calls on a scorecard made for AI voice agents, beside your people’s.', href: '/call-scoring' },
    ],
  },
  closing: {
    heading: 'Run your first campaign against your own number.',
    body: 'Start free, build a list and place a test call. Nothing reaches a real contact until you say so.',
    ctaPrimary: 'Start free',
    ctaSecondary: 'Book a demo',
  },
};

const ro: LandingCopy = {
  meta: {
    title: 'Campanii de apeluri AI pe numerele dumneavoastră | Fineguide',
    description:
      'Un agent vocal AI sună lista dumneavoastră de pe numerele proprii, doar în orele de apel, reîncearcă atunci când nu răspunde nimeni și păstrează rezultatul fiecărui apel. Contactare, sondaje și promoții.',
  },
  hero: {
    eyebrow: 'Campanii de apeluri',
    title: 'Toată lista sunată,',
    titleAccent: ' fără să formeze nimeni vreun număr.',
    subtitle:
      'Un agent vocal AI parcurge lista dumneavoastră de pe numerele proprii, doar în orele pe care le setați, reîncearcă atunci când nu răspunde nimeni și păstrează rezultatul fiecărui apel: transcrierea, răspunsurile la sondaj sau decizia asupra unei oferte.',
    ctaPrimary: 'Începeți gratuit',
    ctaSecondary: 'Programați o demonstrație',
    shot: S.calling('O campanie care sună acum: 54 din 128 de persoane sunate, fiecare cu starea apelului, reîncercările programate și înregistrarea'),
  },
  how: {
    eyebrow: 'Cum funcționează',
    heading: 'O listă, un scenariu și orele în care permiteți apeluri.',
    body: 'Dumneavoastră decideți pe cine sună, pentru ce și când. Agentul formează numerele.',
    steps: [
      {
        title: 'Stabiliți pe cine sună și cum',
        body: 'Alegeți tipul campaniei: contactare, sondaj sau promoție. Încărcați un CSV, alegeți contacte sau o etichetă din CRM ori folosiți un segment salvat, care păstrează contactele cu care a fost salvat. Alegeți încercările pentru fiecare persoană, pauza după fiecare rezultat și câte apeluri rulează simultan.',
        shot: S.rules('Lista și regulile de apel ale campaniei: 128 de persoane din două segmente, până la 3 încercări, pauze de reapelare pentru fiecare rezultat, niciodată după un refuz, 7 apeluri simultan'),
      },
      {
        title: 'Ascultați-l întâi, apoi lăsați-l să sune',
        body: 'Faceți un apel de test pe propriul telefon și auziți ce ar auzi un client. Apoi sună doar în orele setate pentru fiecare zi a săptămânii, reîncearcă atunci când nu se răspunde sau e ocupat și nu mai sună pe cine a spus nu. O puteți pune pe pauză, relua sau opri oricând.',
        shot: S.outcomes('O parte din graficul rezultatelor unei campanii: 18 apeluri fără răspuns și 4 ocupate, de reîncercat, și 6 respinse și 7 neinteresați, care nu mai sunt sunați'),
      },
      {
        title: 'Citiți rezultatul, nu înregistrările',
        body: 'Răspunsurile la sondaj se extrag din fiecare apel imediat ce se termină și se adună pe toată campania. O promoție numără fiecare rezultat: acceptat, refuzat sau cere revenire. Fiecare apel se păstrează ca transcriere, iar rezultatele se exportă în CSV.',
        shot: S.answers('Rezultatele sondajului: satisfacție medie 4,10 din 5 din 41 de răspunsuri și 85% care ar recomanda firma'),
      },
    ],
  },
  price: {
    eyebrow: 'Cât costă',
    heading: '10 credite pe minut, doar pentru apelurile la care se răspunde.',
    body: 'Un apel se taxează din momentul în care se răspunde, niciodată cât sună, la secundă, cu minimum un minut. Dacă tot planul ar merge pe apelurile campaniilor:',
    rows: [
      { plan: 1, covers: 'Aproximativ 300 de minute de apeluri AI pe lună.' },
      { plan: 2, covers: 'Aproximativ 800 de minute de apeluri AI pe lună.' },
      { plan: 3, covers: 'Aproximativ 2.500 de minute de apeluri AI pe lună.' },
    ],
    note: 'Fiecare campanie arată creditele estimate, după numărul de persoane și durata unui apel, alături de cât a cheltuit. Linia o plătiți operatorului, ca și acum.',
    link: 'Vedeți toate planurile',
  },
  proof: {
    eyebrow: 'În folosință',
    heading: 'Sună deja pe linii telefonice reale.',
    facts: [
      { value: '1.200+', label: 'apeluri primite și făcute de agenții noștri AI din septembrie' },
      { value: '14', label: 'limbi, ca fiecare persoană să fie sunată în limba ei' },
      { value: '3', label: 'tipuri de campanii: contactare, sondaj și promoție' },
      { value: '3', label: 'încercări pentru fiecare persoană implicit, cu pauza aleasă după fiecare rezultat' },
    ],
    note: 'Apeluri simultane: câte setați, cât timp linia telefonică și serverele noastre de voce au loc pentru ele. Pentru sute de apeluri pe oră, spuneți-ne înainte de pornire și planificăm capacitatea împreună.',
  },
  fits: {
    eyebrow: 'Parte dintr-o singură platformă',
    heading: 'Lista vine din CRM, iar apelurile se întorc acolo.',
    body: 'O campanie rulează pe același asistent, aceleași numere și aceleași contacte ca restul Fineguide, așa că nimic nu se exportă într-un program de apelare separat.',
    items: [
      { name: 'Agent AI la telefon', desc: 'Același agent răspunde la apelurile primite, face legătura cu echipa și preia cereri de revenire.', href: '/voice-ai' },
      { name: 'CRM', desc: 'Liste de apel din contactele și etichetele dumneavoastră, salvate ca segmente pentru campania următoare.', href: '/crm' },
      { name: 'Evaluarea apelurilor', desc: 'Evaluați apelurile agentului cu o fișă făcută pentru agenți vocali AI, alături de ale echipei.', href: '/call-scoring' },
    ],
  },
  closing: {
    heading: 'Rulați prima campanie pe propriul număr.',
    body: 'Începeți gratuit, construiți o listă și faceți un apel de test. Nimic nu ajunge la un contact real până nu decideți dumneavoastră.',
    ctaPrimary: 'Începeți gratuit',
    ctaSecondary: 'Programați o demonstrație',
  },
};

const ru: LandingCopy = {
  meta: {
    title: 'ИИ-обзвон с ваших номеров: кампании звонков | Fineguide',
    description:
      'Голосовой ИИ-агент обзванивает ваш список с ваших номеров, только в часы звонков, перезванивает, если не ответили, и сохраняет результат каждого звонка. Обзвон, опросы и промо.',
  },
  hero: {
    eyebrow: 'Кампании звонков',
    title: 'Весь список обзвонен,',
    titleAccent: ' и никто не набирал номера.',
    subtitle:
      'Голосовой ИИ-агент проходит ваш список с ваших же номеров, только в часы, которые вы задали, перезванивает, если не ответили, и сохраняет результат каждого звонка: расшифровку, ответы на опрос или решение по предложению.',
    ctaPrimary: 'Начать бесплатно',
    ctaSecondary: 'Записаться на демо',
    shot: S.calling('Кампания в процессе: 54 из 128 человек обзвонено, у каждого статус звонка, запланированные повторы и запись'),
  },
  how: {
    eyebrow: 'Как это работает',
    heading: 'Список, сценарий и часы, когда можно звонить.',
    body: 'Вы решаете, кому звонить, зачем и когда. Набирает номера агент.',
    steps: [
      {
        title: 'Задайте, кому и как звонить',
        body: 'Выберите вид кампании: обзвон, опрос или промо. Загрузите CSV, выберите контакты или тег из CRM либо возьмите сохранённый сегмент, в котором остаются контакты на момент сохранения. Задайте число попыток на человека, паузу после каждого исхода и сколько звонков идёт одновременно.',
        shot: S.rules('Список и правила кампании: 128 человек из двух сегментов, до 3 попыток, паузы перед повтором для каждого исхода, никогда после отказа, 7 звонков одновременно'),
      },
      {
        title: 'Сначала послушайте, потом запускайте',
        body: 'Сделайте тестовый звонок на свой телефон и услышьте то же, что клиент. Затем агент звонит только в часы, заданные для каждого дня недели, перезванивает, если не ответили или занято, и больше не звонит тому, кто отказался. Кампанию можно приостановить, продолжить или остановить в любой момент.',
        shot: S.outcomes('Часть графика исходов кампании: 18 звонков без ответа и 4 занято, им перезвонят, и 6 отклонённых и 7 не заинтересованных, им больше не звонят'),
      },
      {
        title: 'Читайте результат, а не записи',
        body: 'Ответы на опрос извлекаются из каждого звонка сразу после него и сводятся по всей кампании. Промо считает каждый исход: принято, отказ или просьба перезвонить. Каждый звонок сохраняется как расшифровка, а результаты выгружаются в CSV.',
        shot: S.answers('Результаты опроса: средняя удовлетворённость 4,10 из 5 по 41 ответу и 85% готовы рекомендовать компанию'),
      },
    ],
  },
  price: {
    eyebrow: 'Сколько стоит',
    heading: '10 кредитов в минуту, только за отвеченные звонки.',
    body: 'Звонок оплачивается с момента ответа, никогда за гудки, посекундно, минимум одна минута. Если весь тариф уходит на звонки кампаний:',
    rows: [
      { plan: 1, covers: 'Около 300 минут ИИ-звонков в месяц.' },
      { plan: 2, covers: 'Около 800 минут ИИ-звонков в месяц.' },
      { plan: 3, covers: 'Около 2 500 минут ИИ-звонков в месяц.' },
    ],
    note: 'Каждая кампания показывает оценку кредитов по числу людей и длительности одного звонка, рядом с тем, сколько уже потрачено. Линию оплачиваете оператору, как и сейчас.',
    link: 'Все тарифы',
  },
  proof: {
    eyebrow: 'В работе',
    heading: 'Уже звонит по настоящим телефонным линиям.',
    facts: [
      { value: '1 200+', label: 'входящих и исходящих звонков наших ИИ-агентов с сентября' },
      { value: '14', label: 'языков, чтобы каждому звонить на его языке' },
      { value: '3', label: 'вида кампаний: обзвон, опрос и промо' },
      { value: '3', label: 'попытки на человека по умолчанию, с вашей паузой после каждого исхода' },
    ],
    note: 'Звонков одновременно: сколько вы зададите, пока у телефонной линии и наших голосовых серверов есть место. Если нужны сотни звонков в час, напишите нам до запуска, и мы спланируем мощность вместе.',
  },
  fits: {
    eyebrow: 'Часть одной платформы',
    heading: 'Список берётся из CRM, и звонки возвращаются туда же.',
    body: 'Кампания работает на том же ассистенте, тех же номерах и контактах, что и весь Fineguide, поэтому ничего не нужно выгружать в отдельную звонилку.',
    items: [
      { name: 'ИИ-агент на телефоне', desc: 'Тот же агент отвечает на входящие, соединяет с командой и принимает просьбы перезвонить.', href: '/voice-ai' },
      { name: 'CRM', desc: 'Списки для звонков из ваших контактов и тегов, сохранённые как сегменты для следующей кампании.', href: '/crm' },
      { name: 'Оценка звонков', desc: 'Оценивайте звонки агента по чек-листу для голосовых ИИ-агентов рядом со звонками сотрудников.', href: '/call-scoring' },
    ],
  },
  closing: {
    heading: 'Запустите первую кампанию на свой номер.',
    body: 'Начните бесплатно, соберите список и сделайте тестовый звонок. Ни один настоящий контакт не получит звонка, пока вы не решите.',
    ctaPrimary: 'Начать бесплатно',
    ctaSecondary: 'Записаться на демо',
  },
};

export function campaignsLanding(lang: Lang): LandingCopy {
  return lang === 'ro' ? ro : lang === 'ru' ? ru : en;
}
