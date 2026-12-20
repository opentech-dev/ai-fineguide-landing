/**
 * The call-scoring landing page (/call-scoring/, /ro/call-scoring/, /ru/call-scoring/), on the shared structure
 * (src/data/landing/types.ts). English is built from the reviewed copy in src/data/call-scoring.ts (callScoringPage):
 * its headline (owner-pending, kept as written), its meta, the trial's steps and the "Getting calls in" band. Romanian
 * and Russian say the same thing by hand. The word for the list of checks a team defines is "scorecard" in English,
 * "fișă de evaluare" in Romanian and "чек-лист" in Russian, everywhere on the page.
 *
 * Where each claim and figure comes from:
 * - 26,000+ client calls transcribed and analysed: the site's proof figure (src/data/home.ts header).
 * - Eight ready scorecards, one of them for AI voice agents; up to 50 points on a scorecard; every call scored out of
 *   100; the reason, quotes and one suggestion per point; Needs attention; scores in the language you choose:
 *   callScoringPage.what (already audited).
 * - 20 calls free in the first 14 days, up to 10 minutes each, using no credits: callScoringPage.trial, and the backoffice
 *   (voice-qa/voice-qa-trial.ts; .claude/rules/billing-usage.md, "the trial's free scored calls").
 * - Call sources: ONLY upload (MP3, WAV, M4A, MP4, up to 50 MB), Aircall, a custom HTTP connection to a phone system
 *   with an API (Moldcell's virtual PBX has a template), the Fineguide app for Android, and the API
 *   (callScoringPage.sources, checked against phone-systems/presets.ts). 3CX, Asterisk, FreePBX and Twilio are the AI
 *   phone agent's SIP providers, not call sources: never name them here.
 * - Price: 12 credits a scored minute, one-minute minimum, transcription alone half (src/i18n/en.ts pricingPage);
 *   plan credits 3,000 / 8,000 / 25,000, so about 250, 660 and 2,080 scored minutes.
 * - Fits: a scored call on the contact's and the deal's page (backoffice crm/contact/contact-profile.service.ts call
 *   scores, crm/lead/deal-profile.service.ts calls filed under the deal); a workflow on "Call evaluated" raising a
 *   coaching task after a low score (the "Coaching after a low-scoring call" template, workflow templates A-3).
 *
 * No screen of the scorecard editor exists in public/images/guide/, so step 1 shows the scorecard's points as the
 * reports table scores them.
 */
import type { Lang } from '../../i18n/utils';
import { callScoringPage as p } from '../call-scoring';
import { guideShot, type LandingCopy } from './types';

export { CALL_SCORING_SIGNUP } from '../call-scoring';

const S = {
  // Zoomed on the part each picture is about (`crop`, src/data/home.ts), so the screen reads at the width it is shown.
  evaluation: (alt: string) => guideShot('voiceqa-deep-dive', 1600, 1000, alt, { x: 0.123, y: 0.012, w: 0.7 }),
  scorecard: (alt: string) => guideShot('voiceqa-reports-coaching', 1600, 1000, alt, { x: 0.145, y: 0.4, w: 0.55 }),
  upload: (alt: string) => guideShot('voiceqa-upload', 1600, 875, alt, { x: 0, y: 0, w: 0.65 }),
  staff: (alt: string) => guideShot('voiceqa-staff-list', 1600, 1000, alt, { x: 0.145, y: 0.125, w: 0.72 }),
  progress: (alt: string) => guideShot('voiceqa-progress', 1600, 1000, alt, { x: 0.145, y: 0.07, w: 0.6 }),
};

/** The "Getting calls in" band, in each language. English is callScoringPage.sources as reviewed. */
export interface SourcesCopy {
  eyebrow: string;
  heading: string;
  body: string;
  items: { term: string; desc: string }[];
}

const en: LandingCopy = {
  meta: p.meta,
  hero: {
    eyebrow: p.hero.eyebrow,
    title: p.hero.title,
    titleAccent: p.hero.titleAccent,
    subtitle: p.hero.subtitle,
    ctaPrimary: p.hero.ctaPrimary,
    ctaSecondary: p.hero.ctaSecondary,
    shot: S.evaluation(
      'A scored call in Deep dive: 63 out of 100, not booked, the customer’s mood over the call, every lost point on the timeline and the coaching notes',
    ),
  },
  how: {
    eyebrow: p.trial.eyebrow,
    heading: p.trial.heading,
    body: p.trial.body,
    steps: [
      {
        title: 'Sign up and choose a scorecard',
        body: 'Create your account: it is free and needs no card. Start from one of eight ready scorecards for your kind of calls, or write your own in plain words. A scorecard holds up to 50 points, and each team can have its own.',
        shot: S.scorecard('The points of a scorecard as columns, Opening & Introduction to Product Knowledge, scored for each agent'),
      },
      {
        title: 'Add your calls',
        body: 'Upload recordings, connect Aircall or another phone system with an API, or record with the Fineguide app for Android, and new calls arrive on their own. Your first 20 calls are free in your first 14 days, up to 10 minutes each.',
        shot: S.upload('Recordings being uploaded, each matched to its agent and client, with a tag'),
      },
      {
        title: 'Read every score, and what needs you',
        body: 'Each call gets a score out of 100, the reason for every point with quotes from the call, and one suggestion for the agent. Each day, Needs attention lists the calls that meet the conditions you set: a low score, a missed point, an outcome you care about.',
        shot: S.staff('Agents by team, each with a score out of 100, the change, the last eight weeks and the point to work on'),
      },
      {
        title: 'See where the team loses customers',
        body: 'Average score by team and agent, the points of the scorecard the team keeps missing, and how scores move week by week. If it helps, choose a plan for your team. If not, you have paid nothing.',
        shot: S.progress('Team progress: average score, calls booked, calls scored, calls under 60 and the average score week by week'),
      },
    ],
  },
  price: {
    eyebrow: 'What it costs',
    heading: '12 credits a scored minute.',
    body: 'Each call is charged by its length, with a one-minute minimum. Transcribing a call without scoring it costs half. If the whole plan went on call scoring:',
    rows: [
      { plan: 1, covers: 'About 250 minutes of scored calls a month.' },
      { plan: 2, covers: 'About 660 minutes of scored calls a month.' },
      { plan: 3, covers: 'About 2,080 minutes of scored calls a month.' },
    ],
    note: 'Your first 20 calls are free in your first 14 days, up to 10 minutes each, and use no credits. The same credits pay for chat replies and AI phone calls, and your team shares them.',
    link: 'See every plan',
  },
  proof: {
    eyebrow: 'In use',
    heading: 'Already scoring real calls.',
    facts: [
      { value: '26,000+', label: 'client calls transcribed and analysed to date' },
      { value: '8', label: 'ready scorecards to start from, one of them for AI voice agents' },
      { value: '50', label: 'points a scorecard can hold, and every call is scored out of 100' },
      { value: '20', label: 'calls free in your first 14 days, up to 10 minutes each' },
    ],
  },
  fits: {
    eyebrow: 'Part of one platform',
    heading: 'A scored call does not stay in a report.',
    body: 'Call scoring is part of Fineguide, so the score reaches the customer’s record and the people who act on it.',
    items: [
      { name: 'AI phone agent', desc: 'If an AI agent answers some of your calls, score them on the ready “AI voice agent” scorecard, beside your people’s.', href: '/voice-ai' },
      { name: 'CRM', desc: 'A scored call shows on the contact’s page and on the page of the deal it is filed under.', href: '/crm' },
      { name: 'Automations', desc: 'A workflow on “Call evaluated” can raise a coaching task when a call scores low.', href: '/automations' },
    ],
  },
  closing: {
    heading: p.closing.heading,
    body: p.closing.body,
    ctaPrimary: p.closing.ctaPrimary,
    ctaSecondary: p.closing.ctaSecondary,
  },
};

const ro: LandingCopy = {
  meta: {
    title: 'Evaluarea apelurilor cu AI: 20 de apeluri gratuit | Fineguide',
    description:
      'Fiecare apel de vânzări și suport, evaluat din 100 după fișa de evaluare a echipei, cu motivele, și o listă zilnică a apelurilor care au nevoie de dumneavoastră. 20 de apeluri gratuit.',
  },
  hero: {
    eyebrow: 'Pentru echipe de vânzări și suport de 10 până la 200 de oameni',
    title: 'Evaluarea apelurilor cu AI:',
    titleAccent: ' știți cum a mers fiecare apel.',
    subtitle:
      'Fineguide ascultă fiecare apel în locul dumneavoastră și îl notează din 100 după fișa de evaluare a echipei: s-a prezentat agentul, a întrebat înainte să spună un preț, a stabilit pasul următor? În fiecare zi vedeți ce apeluri au nevoie de dumneavoastră și de ce.',
    ctaPrimary: 'Evaluați gratuit 20 de apeluri',
    ctaSecondary: 'Programați o demonstrație',
    shot: S.evaluation(
      'Un apel evaluat în Deep dive: 63 din 100, fără rezervare, starea clientului pe parcursul apelului, fiecare punct pierdut pe cronologie și notițele de antrenament',
    ),
  },
  how: {
    eyebrow: 'Cum funcționează perioada de probă',
    heading: 'Apelurile și fișa dumneavoastră, înainte să decideți ceva.',
    body: 'Proba se face pe apeluri reale ale propriei echipe, așa că vedeți echipa dumneavoastră, nu o demonstrație.',
    steps: [
      {
        title: 'Creați contul și alegeți o fișă de evaluare',
        body: 'Contul este gratuit și nu cere card. Porniți de la una din opt fișe de evaluare gata făcute pentru tipul dumneavoastră de apeluri sau scrieți-o pe a dumneavoastră, în cuvinte simple. O fișă are până la 50 de puncte, iar fiecare echipă poate avea fișa ei.',
        shot: S.scorecard('Punctele unei fișe de evaluare pe coloane, de la Opening & Introduction la Product Knowledge, notate pentru fiecare agent'),
      },
      {
        title: 'Adăugați apelurile',
        body: 'Încărcați înregistrări, conectați Aircall sau altă centrală telefonică cu API ori înregistrați cu aplicația Fineguide pentru Android, iar apelurile noi sosesc singure. Primele 20 de apeluri sunt gratuite în primele 14 zile, de până la 10 minute fiecare.',
        shot: S.upload('Înregistrări în curs de încărcare, fiecare cu agentul și clientul ei, și o etichetă'),
      },
      {
        title: 'Citiți fiecare notă și ce are nevoie de dumneavoastră',
        body: 'Fiecare apel primește o notă din 100, motivul fiecărui punct cu citate din apel și o sugestie pentru agent. În fiecare zi, Necesită atenție listează apelurile care îndeplinesc condițiile stabilite de dumneavoastră: o notă mică, un punct ratat, un rezultat care contează.',
        shot: S.staff('Agenții pe echipe, fiecare cu nota din 100, schimbarea, ultimele opt săptămâni și punctul de lucrat'),
      },
      {
        title: 'Vedeți unde pierde echipa clienți',
        body: 'Nota medie pe echipă și pe agent, punctele fișei pe care echipa le ratează des și cum se schimbă notele de la o săptămână la alta. Dacă vă ajută, alegeți un plan pentru echipă. Dacă nu, nu ați plătit nimic.',
        shot: S.progress('Progresul echipei: nota medie, apeluri încheiate cu rezervare, apeluri evaluate, apeluri sub 60 și nota medie pe săptămâni'),
      },
    ],
  },
  price: {
    eyebrow: 'Cât costă',
    heading: '12 credite pe minut evaluat.',
    body: 'Fiecare apel se taxează după durată, cu minimum un minut. Transcrierea fără evaluare costă jumătate. Dacă tot planul ar merge pe evaluarea apelurilor:',
    rows: [
      { plan: 1, covers: 'Aproximativ 250 de minute de apeluri evaluate pe lună.' },
      { plan: 2, covers: 'Aproximativ 660 de minute de apeluri evaluate pe lună.' },
      { plan: 3, covers: 'Aproximativ 2.080 de minute de apeluri evaluate pe lună.' },
    ],
    note: 'Primele 20 de apeluri sunt gratuite în primele 14 zile, de până la 10 minute fiecare, și nu consumă credite. Aceleași credite plătesc răspunsurile din chat și apelurile AI, iar echipa le împarte.',
    link: 'Vedeți toate planurile',
  },
  proof: {
    eyebrow: 'În folosință',
    heading: 'Deja evaluăm apeluri reale.',
    facts: [
      { value: '26.000+', label: 'apeluri ale clienților transcrise și analizate până acum' },
      { value: '8', label: 'fișe de evaluare gata făcute, una dintre ele pentru agenți vocali AI' },
      { value: '50', label: 'de puncte poate avea o fișă, iar fiecare apel primește o notă din 100' },
      { value: '20', label: 'de apeluri gratuite în primele 14 zile, de până la 10 minute fiecare' },
    ],
  },
  fits: {
    eyebrow: 'Parte dintr-o singură platformă',
    heading: 'Un apel evaluat nu rămâne doar într-un raport.',
    body: 'Evaluarea apelurilor face parte din Fineguide, așa că nota ajunge pe fișa clientului și la oamenii care trebuie să facă ceva.',
    items: [
      { name: 'Agent AI la telefon', desc: 'Dacă un agent AI răspunde la o parte din apeluri, evaluați-le cu fișa gata făcută pentru agenți vocali AI, alături de ale echipei.', href: '/voice-ai' },
      { name: 'CRM', desc: 'Un apel evaluat apare pe pagina contactului și pe pagina afacerii la care este legat.', href: '/crm' },
      { name: 'Automatizări', desc: 'Un flux pornit de „Apel evaluat” poate crea o sarcină de coaching când un apel primește o notă mică.', href: '/automations' },
    ],
  },
  closing: {
    heading: 'Vedeți propriile apeluri evaluate.',
    body: 'Apelurile dumneavoastră, evaluate după fișa dumneavoastră: 20 de apeluri gratuite în primele 14 zile, de până la 10 minute fiecare. Contul este gratuit și nu cere card.',
    ctaPrimary: 'Evaluați gratuit 20 de apeluri',
    ctaSecondary: 'Programați o demonstrație',
  },
};

const ru: LandingCopy = {
  meta: {
    title: 'Оценка звонков с ИИ: 20 звонков бесплатно | Fineguide',
    description:
      'Каждый звонок отдела продаж и поддержки оценивается по 100-балльной шкале по чек-листу вашей команды, с причинами, и каждый день вы видите звонки, которым нужно ваше внимание. 20 звонков бесплатно.',
  },
  hero: {
    eyebrow: 'Для команд продаж и поддержки от 10 до 200 человек',
    title: 'Оценка звонков с ИИ:',
    titleAccent: ' знайте, как прошёл каждый звонок.',
    subtitle:
      'Fineguide слушает каждый звонок вместо вас и оценивает его по 100-балльной шкале по чек-листу вашей команды: представился ли сотрудник, спросил ли о потребностях до того, как назвать цену, договорился ли о следующем шаге? Каждый день вы видите, каким звонкам нужно ваше внимание и почему.',
    ctaPrimary: 'Оценить 20 звонков бесплатно',
    ctaSecondary: 'Записаться на демо',
    shot: S.evaluation(
      'Оценённый звонок в Deep dive: 63 из 100, без бронирования, настроение клиента по ходу звонка, каждый потерянный балл на шкале и заметки для разбора',
    ),
  },
  how: {
    eyebrow: 'Как устроен пробный период',
    heading: 'Ваши звонки и ваш чек-лист, ещё до любого решения.',
    body: 'Проба идёт на настоящих звонках вашей команды, поэтому вы видите свою команду, а не демонстрацию.',
    steps: [
      {
        title: 'Зарегистрируйтесь и выберите чек-лист',
        body: 'Аккаунт бесплатный, карта не нужна. Начните с одного из восьми готовых чек-листов для ваших звонков или напишите свой простыми словами. В чек-листе может быть до 50 пунктов, и у каждой команды может быть свой.',
        shot: S.scorecard('Пункты чек-листа по столбцам, от Opening & Introduction до Product Knowledge, с оценкой каждого сотрудника'),
      },
      {
        title: 'Добавьте звонки',
        body: 'Загрузите записи, подключите Aircall или другую АТС с API либо записывайте звонки приложением Fineguide для Android, и новые звонки будут приходить сами. Первые 20 звонков бесплатны в первые 14 дней, до 10 минут каждый.',
        shot: S.upload('Записи загружаются, у каждой свой сотрудник, клиент и метка'),
      },
      {
        title: 'Читайте каждую оценку и то, что требует вашего внимания',
        body: 'Каждый звонок получает оценку из 100, причину по каждому пункту с цитатами из разговора и одну рекомендацию сотруднику. Каждый день раздел «Требует внимания» показывает звонки, подходящие под заданные вами условия: низкая оценка, пропущенный пункт, важный для вас итог.',
        shot: S.staff('Сотрудники по отделам: оценка из 100, изменение, последние восемь недель и пункт, над которым нужно работать'),
      },
      {
        title: 'Смотрите, где команда теряет клиентов',
        body: 'Средняя оценка по команде и по сотруднику, пункты чек-листа, которые команда чаще всего пропускает, и как оценки меняются от недели к неделе. Если это помогает, выберите тариф для команды. Если нет, вы ничего не заплатили.',
        shot: S.progress('Прогресс команды: средняя оценка, доля бронирований, оценённые звонки, звонки ниже 60 и средняя оценка по неделям'),
      },
    ],
  },
  price: {
    eyebrow: 'Сколько стоит',
    heading: '12 кредитов за оценённую минуту.',
    body: 'Каждый звонок оплачивается по длительности, минимум одна минута. Расшифровка без оценки стоит вдвое меньше. Если весь тариф уходит на оценку звонков:',
    rows: [
      { plan: 1, covers: 'Около 250 минут оценённых звонков в месяц.' },
      { plan: 2, covers: 'Около 660 минут оценённых звонков в месяц.' },
      { plan: 3, covers: 'Около 2 080 минут оценённых звонков в месяц.' },
    ],
    note: 'Первые 20 звонков бесплатны в первые 14 дней, до 10 минут каждый, и не расходуют кредиты. Те же кредиты оплачивают ответы в чате и ИИ-звонки, и команда расходует их вместе.',
    link: 'Все тарифы',
  },
  proof: {
    eyebrow: 'В работе',
    heading: 'Уже оцениваем настоящие звонки.',
    facts: [
      { value: '26 000+', label: 'звонков клиентов расшифровано и проанализировано на сегодня' },
      { value: '8', label: 'готовых чек-листов для старта, один из них для голосовых ИИ-агентов' },
      { value: '50', label: 'пунктов может быть в чек-листе, а каждый звонок получает оценку из 100' },
      { value: '20', label: 'звонков бесплатно в первые 14 дней, до 10 минут каждый' },
    ],
  },
  fits: {
    eyebrow: 'Часть одной платформы',
    heading: 'Оценённый звонок не остаётся только в отчёте.',
    body: 'Оценка звонков входит в Fineguide, поэтому оценка попадает в карточку клиента и к тем, кто должен действовать.',
    items: [
      { name: 'ИИ-агент на телефоне', desc: 'Если часть звонков принимает ИИ-агент, оценивайте их по готовому чек-листу для голосовых ИИ-агентов рядом со звонками сотрудников.', href: '/voice-ai' },
      { name: 'CRM', desc: 'Оценённый звонок виден на странице контакта и на странице сделки, к которой он привязан.', href: '/crm' },
      { name: 'Автоматизации', desc: 'Сценарий на событие «Звонок оценён» может создать задачу на коучинг, если звонок получил низкую оценку.', href: '/automations' },
    ],
  },
  closing: {
    heading: 'Посмотрите на свои звонки с оценкой.',
    body: 'Ваши звонки, оценённые по вашему чек-листу: 20 звонков бесплатно в первые 14 дней, до 10 минут каждый. Аккаунт бесплатный, карта не нужна.',
    ctaPrimary: 'Оценить 20 звонков бесплатно',
    ctaSecondary: 'Записаться на демо',
  },
};

const sourcesEn: SourcesCopy = {
  eyebrow: p.sources.eyebrow,
  heading: p.sources.heading,
  body: p.sources.body,
  items: p.sources.items.map((i) => ({ term: i.term, desc: i.desc })),
};

const sourcesRo: SourcesCopy = {
  eyebrow: 'Cum ajung apelurile',
  heading: 'Le încărcați, conectați centrala telefonică sau le trimiteți prin API.',
  body: 'Nimic nu se evaluează până nu cereți, sau până nu porniți evaluarea automată pentru o echipă.',
  items: [
    { term: 'Încărcare', desc: 'Adăugați o înregistrare sau mai multe deodată: MP3, WAV, M4A sau MP4, de până la 50 MB fiecare.' },
    { term: 'Centrala dumneavoastră', desc: 'Conectați Aircall sau orice centrală telefonică ce vă lasă să citiți istoricul apelurilor și înregistrările printr-un API (centrala virtuală Moldcell are un șablon gata făcut), iar apelurile noi sosesc singure. Folosiți altceva? Întrebați-ne înainte să vă înregistrați.' },
    { term: 'Telefoane mobile', desc: 'Echipele care sună de pe telefoanele proprii înregistrează cu aplicația Fineguide pentru Android, iar apelurile sosesc la fel.' },
    { term: 'API', desc: 'Trimiteți o înregistrare, un link către ea sau o transcriere pe care o aveți deja, și citiți înapoi notele și transcrierile.' },
  ],
};

const sourcesRu: SourcesCopy = {
  eyebrow: 'Как звонки попадают в Fineguide',
  heading: 'Загрузите их, подключите АТС или отправьте через API.',
  body: 'Ничего не оценивается, пока вы не попросите или пока не включите автоматическую оценку для команды.',
  items: [
    { term: 'Загрузка', desc: 'Добавьте одну запись или сразу несколько: MP3, WAV, M4A или MP4, до 50 МБ каждая.' },
    { term: 'Ваша АТС', desc: 'Подключите Aircall или любую АТС, которая позволяет читать историю звонков и записи через API (для виртуальной АТС Moldcell есть готовый шаблон), и новые звонки будут приходить сами. У вас другая система? Спросите нас до регистрации.' },
    { term: 'Мобильные телефоны', desc: 'Команды, которые звонят со своих телефонов, записывают звонки приложением Fineguide для Android, и звонки приходят так же.' },
    { term: 'API', desc: 'Отправьте запись, ссылку на неё или уже готовую расшифровку и получите обратно оценки и расшифровки.' },
  ],
};

export function callScoringLanding(lang: Lang): LandingCopy {
  return lang === 'ro' ? ro : lang === 'ru' ? ru : en;
}

export function callScoringSources(lang: Lang): SourcesCopy {
  return lang === 'ro' ? sourcesRo : lang === 'ru' ? sourcesRu : sourcesEn;
}
