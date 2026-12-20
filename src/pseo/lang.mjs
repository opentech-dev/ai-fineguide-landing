// @ts-check
/**
 * The programmatic pages in Romanian and Russian: written natively for readers in Moldova, Romania and the other
 * Russian-reading countries (never machine-translated), one record per page in src/data/pseo/<set>/<lang>/, with the
 * same `slug` as its English twin. A page's address is the English one under the language's prefix
 * (/ro/integrations/whatsapp/), and the twins that pass the gate name each other in hreflang.
 *
 * This file holds what differs by language: which languages a set may be written in, the rules of the quality gate
 * in each language (the "which should you pick" heading, headings that list limits, banned words, prices) and the
 * fixed wording of the pages, hubs and Markdown copies.
 */

/** The languages a programmatic page may be written in. English needs no prefix. */
export const PSEO_LANGS = /** @type {const} */ (['en', 'ro', 'ru']);
/** The sets that may have Romanian and Russian pages. */
export const LOCAL_SETS = ['integrations', 'alternatives', 'vs', 'industries', 'guides'];

/** '/integrations/whatsapp/' in a language: '/ro/integrations/whatsapp/'. @param {string} path @param {string} lang */
export const localPath = (path, lang) => (lang === 'en' ? path : `/${lang}${path}`);
/** The language of an address and the address without its prefix. @param {string} path */
export function splitLang(path) {
  const m = /^\/(ro|ru)(\/.*)$/.exec(path);
  return m ? { lang: m[1], path: m[2] } : { lang: 'en', path };
}

// JavaScript's \b and \w know only ASCII letters, so the Romanian and Russian patterns mark word edges with these
// (a letter on neither side) and match letters with \p{L}, under the u flag.
const S = '(?<![\\p{L}\\p{N}])';
const E = '(?![\\p{L}\\p{N}])';
const re = (/** @type {string} */ src) => new RegExp(src.replaceAll('‹', S).replaceAll('›', E), 'iu');

/** "Which should you pick?" on alternatives and vs pages, per language. */
export const PICK_HEADING = {
  en: /which should you (pick|choose)/i,
  ro: re('‹(pe care|ce|care)›[^?]{0,40}‹(alegeți|alegeţi|alegi)›'),
  ru: re('‹что выбрать›|‹как(ой|ую|ое|ие)› [^?]{0,30}‹выбрать›|‹кому что подойд'),
};

/** Headings that list Fineguide's misses or limits, in Romanian and Russian (the English rule is in gate.mjs). */
export const NEGATIVE_HEADING = {
  ro: re('‹când (să )?nu›|‹nu (este|e) potrivit|‹limit(e|ă|ări|ările|ărilor)›|‹dezavantaj|‹slăbiciun|‹minusuri›|‹pro și contra›|‹puncte(le)? slabe›|‹mai (bun|puternic)› [^?]{0,20}‹decât›'),
  ru: re('‹когда не (стоит|нужно|подходит)›|‹не подход|‹ограничени|‹недостат|‹минус|‹слаб(ые|ое|ая|ости|ость)›|‹плюсы и минусы›|‹сильнее,? чем›|‹лучше,? чем›'),
};

/**
 * Banned in a Romanian or Russian record: [pattern, reason]. On top of the English list in gate.mjs, which runs on
 * every language (other products, +373, the company placed in Moldova, "made with AI" in English).
 */
export const BANNED_LOCAL = /** @type {Array<[RegExp, string]>} */ ([
  // Fineguide does not support Viber: a page that names it reads as if it did (and never list what we lack).
  [re('‹viber|‹вайбер'), 'names Viber (Fineguide does not connect to Viber; never mention it)'],
  // AI attribution of the page itself.
  [re('‹(pagina|articolul|ghidul|textul|această pagină|acest articol|acest ghid|acest text)› (a fost |este )?(scris|generat|creat)(ă|)? (cu|de) (ai|inteligența artificială|chatgpt|claude)›'), 'AI attribution (RO)'],
  [re('‹(эта страница|эта статья|этот текст|это руководство|страница|статья|текст)› (был|была|было)? ?(написан|написана|создан|создана|сгенерирован|сгенерирована)\\p{L}* (с помощью |при помощи )?(ии|ai|нейросет\\p{L}*|chatgpt|claude|искусственн\\p{L}*)›'), 'AI attribution (RU)'],
  // The company placed in Moldova (its seat is Delaware, USA); a Moldovan contact is the layout's, never a record's.
  [re('‹(cu sediul|sediul|sediu|înregistrat\\p{L}*|companie moldovenească|o firmă moldovenească)›[^.]{0,30}‹(moldova|chi[sș]in[aă]u)›'), 'places the company in Moldova (RO)'],
  [re('‹(штаб-квартир\\p{L}*|головн\\p{L}+ офис\\p{L}*|зарегистрирован\\p{L}*|базиру\\p{L}+|молдавская компания|молдавский сервис)›[^.]{0,30}(молдов|кишин[её]в)'), 'places the company in Moldova (RU)'],
  // Per-user knowledge is a scope, not access control.
  [re('‹(cunoștinț|context)\\p{L}*›[^.]{0,30}‹(privat|securizat|confiden[țt]ial|izolat)\\p{L}*|‹(privat|securizat|confiden[țt]ial|izolat)\\p{L}*›[^.]{0,20}‹(cunoștinț|context)'), 'calls per-user knowledge private or secure (RO)'],
  [re('‹(знани|контекст)\\p{L}*›[^.]{0,30}‹(приватн|защищ[её]нн|конфиденциальн|изолированн)|‹(приватн|защищ[её]нн|конфиденциальн|изолированн)\\p{L}*›[^.]{0,20}‹(знани|контекст)'), 'calls per-user knowledge private or secure (RU)'],
  [re('(răspunde|отвечает|отвечать)[^.]{0,40}whatsapp[^.]{0,40}‹(în|inside|внутри|в)› (kommo|amocrm)'), 'claims Fineguide answers WhatsApp inside Kommo/amoCRM'],
  // Not in the product (features.md "Do not claim", corrected 2026-12-10).
  [re('‹(sms|смс)›'), 'names SMS (not a Fineguide channel)'],
  [re('‹(outlook|microsoft exchange)›'), 'names Microsoft mailboxes or calendars (not supported)'],
  [re('‹(3cx|asterisk|freepbx)›'), 'names 3CX / Asterisk / FreePBX (not confirmed)'],
  [re('‹discord›'), 'names Discord (not promoted yet)'],
  [re('‹(mesageri\\p{L}* vocal\\p{L}*|voicemail|robot de răspuns|автоответчик\\p{L}*|голосов\\p{L}+ почт\\p{L}*)'), 'voicemail / answering machine (not a Fineguide feature)'],
  // Moldovan law or regulator on the site (owner's location rule).
  [re('‹(legea|lege|legii) (nr\\.? ?)?\\d+/\\d{4}|‹закон\\p{L}* (№ ?)?\\d+/\\d{4}|‹(cnpf|нкфр|anrceti|cnpdcp|нцзпд)›'), 'names a Moldovan law or regulator'],
]);

/**
 * "robot telefonic" reads as an answering machine in Romanian (ONSITE.md item 7): a page may use it only when it
 * defines it in the same record, as "robot telefonic AI" = an AI voice agent that answers and makes calls.
 * @param {string} text
 */
export function undefinedRobotTelefonic(text) {
  if (!re('‹robot(ul|i|ii)? telefonic').test(text)) return false;
  return !re('‹robot(ul)? telefonic AI›\\s*(\\(|—|–|-|:|,|\\s(adică|înseamnă|este|e)›)[^.]{0,120}‹agent(ul)? vocal').test(text);
}

/** Money in Romanian or Russian text: a number next to lei, MDL, RON, euro, dollars, rubles. */
export const PRICE_LOCAL = re('\\d[\\d.,\\s]*\\s?(lei|leu|mdl|ron|euro|eur|dolari|usd|руб\\p{L}*|лей|леев|евро|доллар\\p{L}*)›');

/** Fixed wording of the programmatic pages, per language. */
export const UI = {
  en: null, // the English pages keep their own wording (PseoPage.astro, PseoHub.astro, markdown.ts)
  ro: {
    locale: 'ro-RO',
    updated: 'Actualizat',
    factsChecked: 'Fapte verificate',
    shortAnswer: 'Pe scurt',
    tableNote: 'Faptele despre alte produse vin din paginile lor oficiale, listate la',
    tableNoteSources: 'Surse',
    tableNotePrices: 'cu data la care a fost citită fiecare. Fără prețuri: vedeți',
    tableNotePricing: 'prețurile Fineguide',
    steps: 'Pas cu pas',
    inApp: 'În aplicație',
    template: 'Șablonul',
    copy: 'Copiați ca text',
    copied: 'Copiat',
    faq: 'Întrebări frecvente',
    keepReading: 'Citiți mai departe',
    all: (label) => `Toate: ${label.toLowerCase()}`,
    pricing: 'Prețuri Fineguide',
    sources: 'Surse',
    read: 'citit',
    checked: 'verificat',
    changedSince: 's-a schimbat între timp',
    underReview: 'în revizuire',
    weekly: 'Recitim fiecare sursă în fiecare săptămână; „verificat” este ultima dată la care pagina spunea același lucru.',
    howWeCheck: 'Cum verificăm',
    correction: 'Ați găsit ceva depășit? Scrieți-ne la contact@fineguide.ai și corectăm.',
    asMarkdown: 'Pagina în format Markdown:',
    ctaHeading: 'Încercați pe clienții dumneavoastră',
    ctaBody: 'Începeți gratuit, fără card, sau programați o prezentare de 30 de minute a Fineguide pe afacerea dumneavoastră.',
    ctaPrimary: 'Începeți gratuit',
    ctaSecondary: 'Programați o demonstrație',
    hubCta: 'Încercați Fineguide pe clienții dumneavoastră',
    filter: 'Filtrați lista',
    filterPlaceholder: 'Căutați după nume…',
    more: 'Mai mult',
    mdPage: 'pagină',
    mdShort: 'Pe scurt',
    mdTakeaways: 'Pe scurt, în puncte',
    mdQuestions: 'Întrebări frecvente',
    mdRelated: 'Citiți și',
    mdAllPages: 'toate paginile',
    mdPricing: 'Prețuri Fineguide',
    llmsHeading: 'Pagini în limba română: integrări, industrii, alternative, comparații și ghiduri',
    llmsIntro:
      'Pagini scrise în română pentru firmele din Moldova și România (nu traduceri automate), fiecare cu geamănul ei în engleză. Fiecare pagină există și ca Markdown simplu la adresa ei urmată de `index.md`.',
  },
  ru: {
    locale: 'ru-RU',
    updated: 'Обновлено',
    factsChecked: 'Факты проверены',
    shortAnswer: 'Коротко',
    tableNote: 'Факты о других продуктах взяты с их официальных страниц, перечисленных в разделе',
    tableNoteSources: 'Источники',
    tableNotePrices: 'с датой, когда каждая была прочитана. Без цен: смотрите',
    tableNotePricing: 'тарифы Fineguide',
    steps: 'Пошагово',
    inApp: 'В приложении',
    template: 'Шаблон',
    copy: 'Скопировать как текст',
    copied: 'Скопировано',
    faq: 'Частые вопросы',
    keepReading: 'Читайте также',
    all: (label) => `Все: ${label.toLowerCase()}`,
    pricing: 'Тарифы Fineguide',
    sources: 'Источники',
    read: 'прочитано',
    checked: 'проверено',
    changedSince: 'с тех пор изменилось',
    underReview: 'на проверке',
    weekly: 'Мы перечитываем каждый источник каждую неделю; «проверено» — последняя дата, когда страница говорила то же самое.',
    howWeCheck: 'Как мы проверяем',
    correction: 'Нашли что-то устаревшее? Напишите на contact@fineguide.ai, и мы исправим.',
    asMarkdown: 'Эта страница в Markdown:',
    ctaHeading: 'Попробуйте на своих клиентах',
    ctaBody: 'Начните бесплатно, без карты, или запишитесь на 30-минутную демонстрацию Fineguide на ваших процессах.',
    ctaPrimary: 'Начать бесплатно',
    ctaSecondary: 'Записаться на демо',
    hubCta: 'Попробуйте Fineguide на своих клиентах',
    filter: 'Фильтр списка',
    filterPlaceholder: 'Искать по названию…',
    more: 'Ещё',
    mdPage: 'страница',
    mdShort: 'Коротко',
    mdTakeaways: 'Главное',
    mdQuestions: 'Частые вопросы',
    mdRelated: 'Читайте также',
    mdAllPages: 'все страницы',
    mdPricing: 'Тарифы Fineguide',
    llmsHeading: 'Страницы на русском: интеграции, отрасли, альтернативы, сравнения и руководства',
    llmsIntro:
      'Страницы, написанные по-русски для бизнеса в Молдове и других странах (не машинный перевод), у каждой есть английская пара. Каждая страница также доступна как простой Markdown по её адресу с `index.md` на конце.',
  },
};

/** The sets as their hubs and breadcrumbs name them, with each hub's own copy, per language. */
export const SET_COPY = {
  ro: {
    integrations: {
      label: 'Integrări',
      singular: 'Integrare',
      title: 'Integrări Fineguide: canale, CRM-uri și unelte',
      description: 'Canalele și uneltele la care se conectează Fineguide, câte o pagină: ce face conexiunea, cum o configurați în aplicație și ce face asistentul AI acolo.',
      h1: 'Integrări:',
      h1Accent: ' canalele și uneltele la care se conectează Fineguide',
      intro: 'Câte o pagină pentru fiecare conexiune care există azi în aplicația Fineguide: ce face, pașii de configurare cu denumirile din aplicație, ce face asistentul AI pe acel canal și întrebările pe care și le pun firmele înainte să-l conecteze.',
      groupBy: 'Tipul conexiunii',
    },
    alternatives: {
      label: 'Alternative',
      singular: 'Alternative',
      title: 'Alternative la CRM-uri și chaturi, comparate cu surse',
      description: 'Alternative la CRM-urile și chaturile folosite de firmele din Moldova: ce face bine fiecare, cui i se potrivește, fiecare fapt cu link și dată.',
      h1: 'Alternative:',
      h1Accent: ' ce altceva merită văzut și cui i se potrivește',
      intro: 'Fiecare pagină pornește de la un produs pe care îl folosiți deja sau îl luați în calcul, spune ce face bine și pune alături alte variante, printre ele Fineguide, cu un tabel de funcții și cui i se potrivește fiecare. Fiecare fapt despre alt produs are link la pagina oficială și data citirii. Fără prețuri: se schimbă prea des.',
      groupBy: 'Categorie',
    },
    vs: {
      label: 'Comparații',
      singular: 'Comparație',
      title: 'X vs Y: două unelte față în față, cu surse',
      description: 'Două unelte pe care firmele le compară des, una lângă alta: ce face bine fiecare, un tabel de funcții și cui i se potrivește, cu surse datate.',
      h1: 'X vs Y:',
      h1Accent: ' două unelte față în față, apoi a treia variantă',
      intro: 'Comparații directe între unelte puse des una lângă alta: un tabel de funcții din paginile oficiale ale fiecăreia, cui i se potrivește fiecare și Fineguide ca a treia variantă la final.',
      groupBy: 'Categorie',
    },
    industries: {
      label: 'Industrii',
      singular: 'Industrie',
      title: 'Fineguide pe industrii: recepționer AI, chat, CRM',
      description: 'Cum folosesc Fineguide clinicile, agențiile imobiliare, saloanele, magazinele online și alte afaceri: recepționer AI, chatbot, WhatsApp, CRM și evaluarea apelurilor.',
      h1: 'Industrii:',
      h1Accent: ' ce face Fineguide pentru afacerea dumneavoastră',
      intro: 'Pentru fiecare industrie, soluțiile care i se potrivesc: întrebările clienților, un set de răspunsuri, reguli de evaluare a apelurilor, un flux de lucru și cifrele de urmărit, cu exemple din Moldova.',
      groupBy: 'Industrie',
    },
    guides: {
      label: 'Ghiduri',
      singular: 'Ghid',
      title: 'Ghiduri Fineguide: câte o sarcină, pas cu pas',
      description: 'Cum faci câte o sarcină în Fineguide, pas cu pas, cu ecranele aplicației: WhatsApp, apeluri, evaluarea apelurilor, CRM, importul din Excel.',
      h1: 'Ghiduri:',
      h1Accent: ' câte o sarcină, pas cu pas în aplicație',
      intro: 'Fiecare ghid ia o singură sarcină, de exemplu răspunsul automat pe WhatsApp sau evaluarea fiecărui apel de vânzări, și o parcurge în aplicația Fineguide cu denumirile din meniu și capturi reale, apoi un exemplu lucrat și greșelile de evitat.',
      groupBy: 'Domeniu',
    },
  },
  ru: {
    integrations: {
      label: 'Интеграции',
      singular: 'Интеграция',
      title: 'Интеграции Fineguide: каналы, CRM и сервисы',
      description: 'Каналы и сервисы, к которым подключается Fineguide, по странице на каждый: что даёт подключение, как настроить его в приложении и что там делает ИИ-ассистент.',
      h1: 'Интеграции:',
      h1Accent: ' каналы и сервисы, к которым подключается Fineguide',
      intro: 'По странице на каждое подключение, которое уже есть в приложении Fineguide: что оно делает, шаги настройки с названиями из приложения, что ИИ-ассистент делает в этом канале и вопросы, которые задают перед подключением.',
      groupBy: 'Тип подключения',
    },
    alternatives: {
      label: 'Альтернативы',
      singular: 'Альтернативы',
      title: 'Альтернативы CRM и чатам: сравнение с источниками',
      description: 'Альтернативы CRM и онлайн-чатам, которыми пользуется бизнес: что каждый делает хорошо, кому подходит, каждый факт со ссылкой и датой.',
      h1: 'Альтернативы:',
      h1Accent: ' что ещё посмотреть и кому что подойдёт',
      intro: 'Каждая страница начинается с продукта, которым вы уже пользуетесь или который рассматриваете, говорит, что он делает хорошо, и ставит рядом другие варианты, среди них Fineguide, с таблицей возможностей и тем, кому подходит каждый. Каждый факт о другом продукте — со ссылкой на его официальную страницу и датой. Без цен: они слишком часто меняются.',
      groupBy: 'Категория',
    },
    vs: {
      label: 'Сравнения',
      singular: 'Сравнение',
      title: 'X или Y: два сервиса бок о бок, с источниками',
      description: 'Два сервиса, которые часто сравнивают, бок о бок: что каждый делает хорошо, таблица возможностей и кому что выбрать, с датированными источниками.',
      h1: 'X или Y:',
      h1Accent: ' два сервиса бок о бок и третий вариант',
      intro: 'Прямые сравнения сервисов, которые часто ставят рядом: таблица возможностей по их официальным страницам, кому подходит каждый и Fineguide как третий вариант в конце.',
      groupBy: 'Категория',
    },
    industries: {
      label: 'Отрасли',
      singular: 'Отрасль',
      title: 'Fineguide по отраслям: ИИ-администратор, чат, CRM',
      description: 'Как Fineguide работает в клиниках, агентствах недвижимости, салонах, интернет-магазинах и другом бизнесе: ИИ-администратор, чат-бот, WhatsApp, CRM и оценка звонков.',
      h1: 'Отрасли:',
      h1Accent: ' что Fineguide делает для вашего бизнеса',
      intro: 'Для каждой отрасли — подходящие решения: вопросы клиентов, готовый набор ответов, правила оценки звонков, сценарий работы и цифры, за которыми стоит следить, с примерами из Молдовы.',
      groupBy: 'Отрасль',
    },
    guides: {
      label: 'Руководства',
      singular: 'Руководство',
      title: 'Руководства Fineguide: одна задача, пошагово',
      description: 'Как решить одну задачу в Fineguide пошагово, с экранами приложения: WhatsApp, звонки, оценка звонков, CRM, перенос клиентов из Excel.',
      h1: 'Руководства:',
      h1Accent: ' одна задача, пошагово в приложении',
      intro: 'Каждое руководство берёт одну задачу, например автоответы в WhatsApp или оценку каждого звонка отдела продаж, и проходит её в приложении Fineguide с названиями из меню и настоящими скриншотами, затем разбирает пример и ошибки, которых стоит избегать.',
      groupBy: 'Раздел',
    },
  },
};

/** The hubs' group names (src/pseo/config.mjs categoryOf, GUIDE_AREAS, the industries) in Romanian and Russian. */
export const GROUP_NAMES = {
  ro: {
    'Messaging channels': 'Canale de mesagerie',
    'Phone systems and calls': 'Telefonie și apeluri',
    'CRMs, help desks and calendars': 'CRM-uri, help desk și calendare',
    'AI apps (MCP)': 'Aplicații AI (MCP)',
    'Developers and automation': 'Dezvoltatori și automatizare',
    'Chat and chatbots': 'Chat și chatboți',
    'Help desks': 'Help desk',
    CRMs: 'CRM-uri',
    Automation: 'Automatizare',
    'Voice AI and call centers': 'Voce AI și call center',
    'Website chat': 'Chat pe site',
    'Knowledge and answers': 'Cunoștințe și răspunsuri',
    'Messaging and the team': 'Mesagerie și echipă',
    Phone: 'Telefon',
    'Call scoring': 'Evaluarea apelurilor',
    CRM: 'CRM',
    'Automation and developers': 'Automatizare și dezvoltatori',
    More: 'Altele',
    'Dental clinics': 'Clinici stomatologice',
    'Medical clinics': 'Clinici medicale',
    'Real estate': 'Imobiliare',
    'Car dealerships': 'Dealeri auto',
    'Auto repair': 'Service auto',
    'Beauty salons': 'Saloane de frumusețe',
    Education: 'Educație',
    'Language schools': 'Școli de limbi străine',
    Ecommerce: 'Magazine online',
    Restaurants: 'Restaurante',
    Hotels: 'Hoteluri',
    Logistics: 'Logistică',
    'Banks lenders': 'Bănci și creditori',
    'Call centers': 'Call centere',
  },
  ru: {
    'Messaging channels': 'Мессенджеры',
    'Phone systems and calls': 'Телефония и звонки',
    'CRMs, help desks and calendars': 'CRM, хелпдески и календари',
    'AI apps (MCP)': 'ИИ-приложения (MCP)',
    'Developers and automation': 'Разработчикам и автоматизация',
    'Chat and chatbots': 'Чаты и чат-боты',
    'Help desks': 'Хелпдески',
    CRMs: 'CRM',
    Automation: 'Автоматизация',
    'Voice AI and call centers': 'Голосовой ИИ и колл-центры',
    'Website chat': 'Чат на сайте',
    'Knowledge and answers': 'Знания и ответы',
    'Messaging and the team': 'Мессенджеры и команда',
    Phone: 'Телефон',
    'Call scoring': 'Оценка звонков',
    CRM: 'CRM',
    'Automation and developers': 'Автоматизация и разработчикам',
    More: 'Другое',
    'Dental clinics': 'Стоматологии',
    'Medical clinics': 'Медицинские клиники',
    'Real estate': 'Недвижимость',
    'Car dealerships': 'Автосалоны',
    'Auto repair': 'Автосервисы',
    'Beauty salons': 'Салоны красоты',
    Education: 'Образование',
    'Language schools': 'Языковые школы',
    Ecommerce: 'Интернет-магазины',
    Restaurants: 'Рестораны',
    Hotels: 'Отели',
    Logistics: 'Логистика',
    'Banks lenders': 'Банки и кредиторы',
    'Call centers': 'Колл-центры',
  },
};
