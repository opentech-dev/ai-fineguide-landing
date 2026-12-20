/**
 * The Workspace landing page (/workspace/, /ro/workspace/, /ru/workspace/), on the shared structure
 * (src/data/landing/types.ts), with two differences the product forces:
 *   - The hero's screen is the one real Workspace screenshot there is, public/images/screenshots/workspace-blocknote
 *     (1600x906 webp, 640 and 1024 copies, 2390x1354 png), drawn by WorkspacePage.astro with a plain <img>: it is not
 *     in public/images/guide/, so the landing Screen component cannot draw it.
 *   - The steps have no screens (none of the tree, a case document with its contacts, or recents and trash exists
 *     yet), so they are text only. Nothing is drawn in code to look like the product.
 *
 * Claims are the ones the page already made (src/i18n/*.ts workspacePage, src/data/product-faq.ts workspace), checked
 * against the code (ai-backoffice-frontend apps/ai-workspace/src/modules/workspace, ai-backoffice-api
 * apps/backoffice-api/src/modules/workspace and rest-api/workspace): blocks (headings, lists, checklists, quotes, code,
 * tables, images and files), "/" for every block, indent to nest, a folder tree with documents dragged between folders,
 * recents, favourites, search by title, trash with restore, and case documents carrying contacts picked from the CRM
 * (CaseMetaPanel.tsx searches agent/contacts) and properties the team names itself (a key and a value).
 * NOT true, so never said here: links between documents, dragging blocks to reorder them.
 * NOT said either: that an AI app reaches documents through MCP. The MCP server has no Workspace action (every
 * /workspace route is an S16 exclusion in apps/agent-runtime/src/assistant/catalog/exclusions.ts, and
 * mcp-catalog.generated.ts names none); the REST API does (/rest/workspace: tree, nodes, content, attachments,
 * contacts, recents, search, trash).
 *
 * Price: the workspace module writes no Usage row (nothing in modules/workspace charges), so it uses no credits.
 * Workspace is on every plan: the module policy migration (20260404130000_add_module_policy) enables `workspace` for
 * every subscription, and new plans clone a legacy plan's policy (pricing-config.ts). Seats are the pricing page's
 * (src/i18n/en.ts pricingPlans): Free you + 1 teammate with no extra seats, Starter you + 3, Business you + 5,
 * Premium you + 10, then each extra person billed monthly. Seat prices are not written here: they differ by
 * currency, and the pricing page shows the right one.
 *
 * Proof: product facts only, each from the code above. No usage figure for Workspace has been counted.
 */
import type { Lang } from '../../i18n/utils';
import type { LandingCopy } from './types';

export interface WorkspaceLanding extends Omit<LandingCopy, 'hero' | 'how'> {
  hero: Omit<LandingCopy['hero'], 'shot'> & { screenshotAlt: string };
  how: { eyebrow: string; heading: string; body?: string; steps: { title: string; body: string }[] };
}

const en: WorkspaceLanding = {
  meta: {
    title: 'Team Workspace: Playbooks and Case Documents Beside Your CRM | Fineguide',
    description:
      'Write playbooks, briefs and case notes in a block editor beside your CRM. Folders, favourites, title search, a trash you can restore from, and case documents that carry their contacts. No credits used.',
  },
  hero: {
    eyebrow: 'Workspace',
    title: 'Stop digging through old chats',
    titleAccent: ' for the latest playbook.',
    subtitle:
      'Write playbooks, briefs and case notes in one place, in the same product as your CRM. Everyone finds the current version, and each customer’s case carries the people it is about.',
    ctaPrimary: 'Start free',
    ctaSecondary: 'Book a demo',
    screenshotAlt: 'A Workspace document with the slash menu open: headings, quote, toggle, numbered, bullet and check lists, paragraph and code block',
  },
  how: {
    eyebrow: 'How it works',
    heading: 'From scattered notes to one place, in an afternoon.',
    body: 'Nothing to install and nothing to connect: Workspace is already in your Fineguide account.',
    steps: [
      {
        title: 'Lay out folders the way your team works',
        body: 'Make a folder per department, team or client, and drag documents between folders as things change.',
      },
      {
        title: 'Write with blocks',
        body: 'Type “/” for any block: headings, lists, checklists, quotes, code and tables. Indent to nest, and drop images and files straight into the page.',
      },
      {
        title: 'Open a case for a customer',
        body: 'A case document carries the contacts it is about, picked from your CRM, and properties you name yourself. Notes, files and decisions about that customer stay together.',
      },
      {
        title: 'Find it again',
        body: 'Recents and favourites keep the documents you use at hand, search finds any document by its title, and a deleted document waits in the trash until you restore it.',
      },
    ],
  },
  price: {
    eyebrow: 'What it costs',
    heading: 'Writing documents never uses credits.',
    body: 'Workspace is on every plan. What a plan sets is how many people can use it:',
    rows: [
      { plan: 1, covers: 'Workspace for you and 3 teammates, and none of the plan’s 3,000 credits spent on it.' },
      { plan: 2, covers: 'Workspace for you and 5 teammates, and none of the plan’s 8,000 credits spent on it.' },
      { plan: 3, covers: 'Workspace for you and 10 teammates, and none of the plan’s 25,000 credits spent on it.' },
    ],
    note: 'The Free plan includes Workspace for you and one teammate, with no card needed. On paid plans, each extra person is billed monthly.',
    link: 'See every plan',
  },
  proof: {
    eyebrow: 'In the product',
    heading: 'What you get, without a separate tool.',
    facts: [
      { value: '0', label: 'credits used to write, read or organise documents' },
      { value: '4 of 4', label: 'plans include Workspace, Free among them' },
      { value: '/', label: 'one key opens every block: headings, lists, checklists, tables, code' },
      { value: 'API', label: 'your own API keys read and write documents, folders, files and case contacts' },
    ],
  },
  fits: {
    eyebrow: 'Part of one platform',
    heading: 'The case and the customer are the same record.',
    body: 'A case document names contacts from your CRM, not a copy of them. Developers can also read and write documents through the REST API with an API key.',
    items: [
      { name: 'CRM', desc: 'Case documents carry the contacts they are about, picked from the same contact list your deals and tasks use.', href: '/crm' },
      { name: 'Messages', desc: 'Chats are filed under those same contacts, so the conversation and the case are about one person.', href: '/messages' },
    ],
  },
  closing: {
    heading: 'Put your team’s know-how in one place.',
    body: 'Start free and write your first playbook today. Workspace is already in the account.',
    ctaPrimary: 'Start free',
    ctaSecondary: 'Book a demo',
  },
};

const ro: WorkspaceLanding = {
  meta: {
    title: 'Workspace: ghiduri și dosare de client lângă CRM | Fineguide',
    description:
      'Scrieți ghiduri, brief-uri și notițe de caz într-un editor pe blocuri, lângă CRM. Foldere, favorite, căutare după titlu, coș din care puteți restaura și dosare de caz legate de contacte. Fără credite.',
  },
  hero: {
    eyebrow: 'Workspace',
    title: 'Nu mai căutați ghidul actual',
    titleAccent: ' prin conversații vechi.',
    subtitle:
      'Scrieți ghiduri, brief-uri și notițe de caz într-un singur loc, în același produs cu CRM-ul. Toată lumea găsește versiunea actuală, iar dosarul fiecărui client arată persoanele la care se referă.',
    ctaPrimary: 'Începeți gratuit',
    ctaSecondary: 'Programați o demonstrație',
    screenshotAlt: 'Un document Workspace cu meniul „/” deschis: titluri, citat, liste pliabile, numerotate, cu puncte și de verificare, paragraf și bloc de cod',
  },
  how: {
    eyebrow: 'Cum funcționează',
    heading: 'De la notițe împrăștiate la un singur loc, într-o după-amiază.',
    body: 'Nimic de instalat și nimic de conectat: Workspace este deja în contul dumneavoastră Fineguide.',
    steps: [
      {
        title: 'Organizați folderele după cum lucrează echipa',
        body: 'Creați câte un folder pentru fiecare departament, echipă sau client și mutați documentele dintr-un folder în altul prin tragere, când se schimbă ceva.',
      },
      {
        title: 'Scrieți cu blocuri',
        body: 'Tastați „/” pentru orice bloc: titluri, liste, liste de verificare, citate, cod și tabele. Indentați pentru a imbrica și adăugați imagini și fișiere direct în pagină.',
      },
      {
        title: 'Deschideți un dosar pentru un client',
        body: 'Un document de caz poartă contactele la care se referă, alese din CRM, și proprietăți pe care le numiți dumneavoastră. Notițele, fișierele și deciziile despre acel client rămân împreună.',
      },
      {
        title: 'Îl găsiți din nou',
        body: 'Recentele și favoritele țin la îndemână documentele folosite, căutarea găsește orice document după titlu, iar un document șters rămâne în coș până îl restaurați.',
      },
    ],
  },
  price: {
    eyebrow: 'Cât costă',
    heading: 'Scrierea documentelor nu folosește niciodată credite.',
    body: 'Workspace este inclus în fiecare plan. Planul stabilește câte persoane îl pot folosi:',
    rows: [
      { plan: 1, covers: 'Workspace pentru dumneavoastră și 3 colegi, fără să consume din cele 3.000 de credite ale planului.' },
      { plan: 2, covers: 'Workspace pentru dumneavoastră și 5 colegi, fără să consume din cele 8.000 de credite ale planului.' },
      { plan: 3, covers: 'Workspace pentru dumneavoastră și 10 colegi, fără să consume din cele 25.000 de credite ale planului.' },
    ],
    note: 'Planul Free include Workspace pentru dumneavoastră și un coleg, fără card. Pe planurile plătite, fiecare persoană în plus se facturează lunar.',
    link: 'Vedeți toate planurile',
  },
  proof: {
    eyebrow: 'În produs',
    heading: 'Ce primiți, fără un instrument separat.',
    facts: [
      { value: '0', label: 'credite folosite pentru a scrie, citi sau organiza documente' },
      { value: '4 din 4', label: 'planuri includ Workspace, inclusiv Free' },
      { value: '/', label: 'o tastă deschide orice bloc: titluri, liste, liste de verificare, tabele, cod' },
      { value: 'API', label: 'cheile dumneavoastră API citesc și scriu documente, foldere, fișiere și contactele dosarelor' },
    ],
  },
  fits: {
    eyebrow: 'Parte dintr-o singură platformă',
    heading: 'Dosarul și clientul sunt aceeași înregistrare.',
    body: 'Un document de caz numește contacte din CRM, nu copii ale lor. Dezvoltatorii pot citi și scrie documente și prin API-ul REST, cu o cheie API.',
    items: [
      { name: 'CRM', desc: 'Documentele de caz poartă contactele la care se referă, alese din aceeași listă de contacte pe care o folosesc tranzacțiile și sarcinile.', href: '/crm' },
      { name: 'Mesaje', desc: 'Conversațiile sunt înregistrate la aceleași contacte, așa că discuția și dosarul se referă la aceeași persoană.', href: '/messages' },
    ],
  },
  closing: {
    heading: 'Adunați cunoștințele echipei într-un singur loc.',
    body: 'Începeți gratuit și scrieți primul ghid chiar azi. Workspace este deja în cont.',
    ctaPrimary: 'Începeți gratuit',
    ctaSecondary: 'Programați o demonstrație',
  },
};

const ru: WorkspaceLanding = {
  meta: {
    title: 'Workspace: регламенты и дела клиентов рядом с CRM | Fineguide',
    description:
      'Пишите регламенты, брифы и заметки по делам в блочном редакторе рядом с CRM. Папки, избранное, поиск по названию, корзина с восстановлением и документы по делу, связанные с контактами. Без кредитов.',
  },
  hero: {
    eyebrow: 'Workspace',
    title: 'Хватит искать актуальный регламент',
    titleAccent: ' в старых чатах.',
    subtitle:
      'Пишите регламенты, брифы и заметки по делам в одном месте, в том же продукте, что и CRM. Все находят актуальную версию, а дело каждого клиента показывает, о ком оно.',
    ctaPrimary: 'Начать бесплатно',
    ctaSecondary: 'Записаться на демо',
    screenshotAlt: 'Документ Workspace с открытым меню «/»: заголовки, цитата, раскрывающийся, нумерованный, маркированный списки и чек-лист, абзац и блок кода',
  },
  how: {
    eyebrow: 'Как это работает',
    heading: 'От разрозненных заметок к одному месту за один день.',
    body: 'Ничего не нужно устанавливать и подключать: Workspace уже есть в вашем аккаунте Fineguide.',
    steps: [
      {
        title: 'Разложите папки так, как работает команда',
        body: 'Создайте папку для каждого отдела, команды или клиента и перетаскивайте документы между папками, когда что-то меняется.',
      },
      {
        title: 'Пишите блоками',
        body: 'Наберите «/», чтобы добавить любой блок: заголовки, списки, чек-листы, цитаты, код и таблицы. Делайте отступ, чтобы вложить блок, и добавляйте изображения и файлы прямо на страницу.',
      },
      {
        title: 'Заведите дело клиента',
        body: 'Документ по делу содержит контакты, к которым он относится, выбранные из CRM, и свойства, которые вы называете сами. Заметки, файлы и решения по клиенту хранятся вместе.',
      },
      {
        title: 'Находите снова',
        body: 'Недавние и избранное держат под рукой документы, с которыми вы работаете, поиск находит любой документ по названию, а удалённый документ ждёт в корзине, пока вы его не восстановите.',
      },
    ],
  },
  price: {
    eyebrow: 'Сколько стоит',
    heading: 'Работа с документами никогда не тратит кредиты.',
    body: 'Workspace входит во все тарифы. Тариф определяет, сколько человек могут им пользоваться:',
    rows: [
      { plan: 1, covers: 'Workspace для вас и 3 коллег, без расхода 3 000 кредитов тарифа.' },
      { plan: 2, covers: 'Workspace для вас и 5 коллег, без расхода 8 000 кредитов тарифа.' },
      { plan: 3, covers: 'Workspace для вас и 10 коллег, без расхода 25 000 кредитов тарифа.' },
    ],
    note: 'Тариф Free включает Workspace для вас и одного коллеги, без карты. На платных тарифах каждый дополнительный человек оплачивается помесячно.',
    link: 'Все тарифы',
  },
  proof: {
    eyebrow: 'В продукте',
    heading: 'Что вы получаете без отдельного сервиса.',
    facts: [
      { value: '0', label: 'кредитов на то, чтобы писать, читать и упорядочивать документы' },
      { value: '4 из 4', label: 'тарифов включают Workspace, в том числе Free' },
      { value: '/', label: 'одна клавиша открывает любой блок: заголовки, списки, чек-листы, таблицы, код' },
      { value: 'API', label: 'ваши API-ключи читают и изменяют документы, папки, файлы и контакты дел' },
    ],
  },
  fits: {
    eyebrow: 'Часть одной платформы',
    heading: 'Дело и клиент: одна и та же запись.',
    body: 'Документ по делу ссылается на контакты из CRM, а не на их копии. Разработчики также могут читать и изменять документы через REST API с API-ключом.',
    items: [
      { name: 'CRM', desc: 'Документы по делу содержат контакты, выбранные из того же списка, которым пользуются сделки и задачи.', href: '/crm' },
      { name: 'Сообщения', desc: 'Чаты привязаны к тем же контактам, поэтому переписка и дело касаются одного человека.', href: '/messages' },
    ],
  },
  closing: {
    heading: 'Соберите знания команды в одном месте.',
    body: 'Начните бесплатно и напишите первый регламент уже сегодня. Workspace уже есть в аккаунте.',
    ctaPrimary: 'Начать бесплатно',
    ctaSecondary: 'Записаться на демо',
  },
};

export function workspaceLanding(lang: Lang): WorkspaceLanding {
  return lang === 'ro' ? ro : lang === 'ru' ? ru : en;
}
