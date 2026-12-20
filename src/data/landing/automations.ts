/**
 * The automations' landing page (/automations/, /ro/automations/, /ru/automations/), on the shared structure
 * (src/data/landing/types.ts). It leads with the visual workflow builder (paid plans), with n8n and webhooks after it.
 *
 * Claims are the ones the page already made (src/i18n/*.ts, automationsPage.builder, and src/data/product-faq.ts
 * 'automations', audited), held to ai-backoffice-api origin/main modules/workflow: 12 templates
 * (templates/index.ts WORKFLOW_TEMPLATES, 12 *.template.ts files), each started as the customer's own draft, off until
 * turned on, with notes on its canvas; triggers on chats, email, calls (received, transcribed, scored), CRM records,
 * a schedule and a post to the workflow's own address (webhook); AI steps Classify, Summarize and Extract; tests that
 * write, send and notify nothing (E-17); runs kept 30 days after they finish (WORKFLOW_RUN_RETENTION_DAYS, E-19).
 *
 * Price: every executed step costs 1 credit (E-8, .claude/rules/billing-usage.md; no step type is priced higher in
 * production as of 2026-10-21); a test that writes nothing is charged only for the steps that ask the model. Plan
 * credits Starter 3,000, Business 8,000, Premium 25,000, so up to about 3,000, 8,000 and 25,000 steps a month when the
 * whole plan goes on workflows.
 *
 * Proof: product facts only (12 templates, 3 AI steps, 30 days of run history, 1 credit a step), from the code above.
 *
 * Screens: captured from the app's preview harness (apps/ai-workspace/preview/main.tsx, the Workflows frames, served by
 * vite.preview.config.ts) at twice the pixels: the Orders by email template on the canvas at 100%, the template gallery,
 * a trigger's settings, the list of steps beside the canvas, and a test's result. The people in them are the harness's
 * made-up sample.
 */
import type { Lang } from '../../i18n/utils';
import { guideShot, type LandingCopy } from './types';

export type AutomationsLanding = LandingCopy;

const S = {
  orders: (alt: string) => guideShot('workflow-chat-resolved', 1600, 1130, alt),
  templates: (alt: string) => guideShot('workflow-templates-gallery', 1600, 861, alt),
  trigger: (alt: string) => guideShot('workflow-trigger', 1600, 553, alt),
  steps: (alt: string) => guideShot('workflow-steps', 1600, 1058, alt),
  test: (alt: string) => guideShot('workflow-test', 1600, 900, alt),
};

const en: AutomationsLanding = {
  meta: {
    title: 'Workflow Automation with AI Steps and 12 Templates | Fineguide',
    description:
      'A visual workflow builder that acts on your chats, email, calls and CRM: 12 ready templates, AI steps that classify, summarize and extract, tests that write nothing. Plus n8n and webhooks.',
  },
  hero: {
    eyebrow: 'Automations',
    title: 'The follow-ups nobody gets to,',
    titleAccent: ' done by themselves.',
    subtitle:
      'When an email arrives, a chat ends, a call is scored or a deal stalls, a workflow routes it, raises the task, sends the email and tells the right person. Start from one of 12 ready templates and change it.',
    ctaPrimary: 'Start free',
    ctaSecondary: 'Book a demo',
    shot: S.orders('The After a chat is resolved workflow on the canvas: AI sorts the chat into Answered, Needs follow-up and Complaint; a follow-up waits until 9:00 and emails the visitor, a complaint tags the contact and raises a task for today'),
  },
  how: {
    eyebrow: 'How it works',
    heading: 'One trigger, the steps under it, tested before it runs.',
    body: 'The visual builder is on paid plans. It works on the same contacts, deals, inbox and calls as the rest of Fineguide.',
    steps: [
      {
        title: 'Start from a template',
        body: '12 ready workflows, such as routing a new email, a call summary on the contact or a task for each support request. Each becomes your own draft, off until you turn it on, with notes on the canvas saying what to change.',
        shot: S.templates('The template gallery: four of the ready workflows, each with its trigger, what it does and how many steps it has'),
      },
      {
        title: 'Choose what starts it',
        body: 'A chat started or resolved, an email arriving in a mailbox, a call received, transcribed or scored, a contact, deal, company or task created or changed, a schedule of times and days, or a post from a form or another system to the workflow’s own address.',
        shot: S.trigger('A trigger\'s settings: On chat resolved, which assistant, and the conversation, contact and account every step can read'),
      },
      {
        title: 'Add the steps',
        body: 'Create and update records, raise tasks, send an email or a WhatsApp template, notify a teammate, wait or split the path. Classify, Summarize and Extract read the text of a chat, call or email with AI, and an HTTP request reaches any other system.',
        shot: S.steps('Steps on the canvas beside the list to add from: messaging, the AI steps Classify, Summarize and Extract, and HTTP request'),
      },
      {
        title: 'Test it on a real case, then turn it on',
        body: 'Run it on one of your real chats, calls, email threads or records and read what it would do, step by step. A test writes nothing, sends nothing and notifies nobody. Once it is on, each run is kept for 30 days with what every step did and cost.',
        shot: S.test('A test\'s result: what it would do, tag the contact and create a task, and each step with what it found, nothing written'),
      },
    ],
  },
  price: {
    eyebrow: 'What it costs',
    heading: '1 credit for each step that runs.',
    body: 'Drawing, saving and reading workflows costs nothing; a credit is spent only when a step runs. If the whole plan went on workflows:',
    rows: [
      { plan: 1, covers: 'Up to about 3,000 workflow steps a month.' },
      { plan: 2, covers: 'Up to about 8,000 workflow steps a month.' },
      { plan: 3, covers: 'Up to about 25,000 workflow steps a month.' },
    ],
    note: 'A test that writes nothing is charged only for the steps that ask the AI: Classify, Summarize and Extract. The same credits pay for chat replies and calls, and your team shares them.',
    link: 'See every plan',
  },
  proof: {
    eyebrow: 'In the product today',
    heading: 'Ready to use, not a blank canvas.',
    facts: [
      { value: '12', label: 'ready templates for email, chats, calls and deals' },
      { value: '3', label: 'AI steps: Classify, Summarize and Extract' },
      { value: '30 days', label: 'of run history, with what each step was given and produced' },
      { value: '1', label: 'credit per step that runs, and nothing for drafts' },
    ],
  },
  fits: {
    eyebrow: 'Part of one platform',
    heading: 'Workflows act on what the rest of Fineguide already knows.',
    body: 'A workflow reads the same conversations, calls and records your team works in, so nothing has to be copied into another tool first.',
    items: [
      { name: 'AI assistants', desc: 'A chat started, resolved or a detail the assistant collected starts a workflow.', href: '/ai-assistants' },
      { name: 'Messages and Inbox', desc: 'Route a new email to its department, reply on the thread or remind whoever has it.', href: '/messages' },
      { name: 'CRM', desc: 'Create and update contacts, deals, companies and tasks, or act when one of them changes.', href: '/crm' },
      { name: 'MCP connectors', desc: 'Ask ChatGPT, Claude or Cursor to build, test or publish a workflow and see why a run failed, as you.', href: '/mcp' },
    ],
  },
  closing: {
    heading: 'Turn on your first workflow today.',
    body: 'Start from a template, test it on a real email or chat, and stop doing that part by hand.',
    ctaPrimary: 'Start free',
    ctaSecondary: 'Book a demo',
  },
};

const ro: AutomationsLanding = {
  meta: {
    title: 'Automatizarea fluxurilor de lucru cu pași AI și 12 șabloane | Fineguide',
    description:
      'Un editor vizual de fluxuri care lucrează cu chaturile, emailurile, apelurile și CRM-ul: 12 șabloane gata făcute, pași AI care clasifică, rezumă și extrag, teste care nu scriu nimic. Plus n8n și webhookuri.',
  },
  hero: {
    eyebrow: 'Automatizări',
    title: 'Revenirile la care nu ajunge nimeni,',
    titleAccent: ' făcute de la sine.',
    subtitle:
      'Când sosește un email, se încheie un chat, un apel primește scorul sau un deal stagnează, un flux îl direcționează, creează sarcina, trimite emailul și anunță persoana potrivită. Porniți de la unul din cele 12 șabloane și adaptați-l.',
    ctaPrimary: 'Începeți gratuit',
    ctaSecondary: 'Programați o demonstrație',
    shot: S.orders('Fluxul După ce un chat e rezolvat pe canvas: AI sortează chatul în Răspuns, Necesită revenire și Reclamație; o revenire așteaptă până la 9:00 și scrie vizitatorului, o reclamație etichetează contactul și creează o sarcină pentru azi'),
  },
  how: {
    eyebrow: 'Cum funcționează',
    heading: 'Un declanșator, pașii de sub el, testat înainte să ruleze.',
    body: 'Editorul vizual este inclus în planurile plătite. Lucrează cu aceleași contacte, dealuri, inbox și apeluri ca restul Fineguide.',
    steps: [
      {
        title: 'Porniți de la un șablon',
        body: '12 fluxuri gata făcute, de exemplu direcționarea unui email nou, rezumatul unui apel pe fișa contactului sau o sarcină pentru fiecare cerere de suport. Fiecare devine ciorna dumneavoastră, oprită până o porniți, cu note pe planșă care spun ce să schimbați.',
        shot: S.templates('Galeria de șabloane: patru dintre fluxurile gata făcute, fiecare cu declanșatorul, ce face și câți pași are'),
      },
      {
        title: 'Alegeți ce îl pornește',
        body: 'Un chat început sau rezolvat, un email sosit într-o căsuță, un apel primit, transcris sau evaluat, un contact, un deal, o companie sau o sarcină creat ori modificat, un program de ore și zile sau o cerere trimisă de un formular ori de alt sistem la adresa proprie a fluxului.',
        shot: S.trigger('Setările unui declanșator: Chat rezolvat, ce asistent, și conversația, contactul și contul pe care le citește fiecare pas'),
      },
      {
        title: 'Adăugați pașii',
        body: 'Creați și actualizați înregistrări, creați sarcini, trimiteți un email sau un șablon WhatsApp, anunțați un coleg, așteptați sau împărțiți drumul. Clasificare, Rezumat și Extragere citesc cu AI textul unui chat, apel sau email, iar o cerere HTTP ajunge la orice alt sistem.',
        shot: S.steps('Pașii pe canvas lângă lista din care se adaugă: mesaje, pașii AI Classify, Summarize și Extract, și cererea HTTP'),
      },
      {
        title: 'Testați-l pe un caz real, apoi porniți-l',
        body: 'Rulați-l pe un chat, apel, fir de email sau înregistrare reală și citiți pas cu pas ce ar face. Un test nu scrie nimic, nu trimite nimic și nu anunță pe nimeni. După pornire, fiecare rulare se păstrează 30 de zile, cu ce a făcut și cât a costat fiecare pas.',
        shot: S.test('Rezultatul unui test: ce ar face, eticheta pe contact și sarcina creată, și fiecare pas cu ce a găsit, fără să scrie nimic'),
      },
    ],
  },
  price: {
    eyebrow: 'Cât costă',
    heading: '1 credit pentru fiecare pas care rulează.',
    body: 'Desenarea, salvarea și citirea fluxurilor nu costă nimic; un credit se consumă doar când rulează un pas. Dacă tot planul ar merge pe fluxuri:',
    rows: [
      { plan: 1, covers: 'Până la aproximativ 3.000 de pași de flux pe lună.' },
      { plan: 2, covers: 'Până la aproximativ 8.000 de pași de flux pe lună.' },
      { plan: 3, covers: 'Până la aproximativ 25.000 de pași de flux pe lună.' },
    ],
    note: 'Un test care nu scrie nimic se taxează doar pentru pașii care întreabă AI-ul: Clasificare, Rezumat și Extragere. Aceleași credite plătesc răspunsurile din chat și apelurile, iar echipa le împarte.',
    link: 'Vedeți toate planurile',
  },
  proof: {
    eyebrow: 'În produs astăzi',
    heading: 'Gata de folosit, nu o planșă goală.',
    facts: [
      { value: '12', label: 'șabloane gata făcute pentru email, chaturi, apeluri și dealuri' },
      { value: '3', label: 'pași AI: Clasificare, Rezumat și Extragere' },
      { value: '30 de zile', label: 'de istoric al rulărilor, cu ce a primit și ce a produs fiecare pas' },
      { value: '1', label: 'credit pentru fiecare pas care rulează, nimic pentru ciorne' },
    ],
  },
  fits: {
    eyebrow: 'Parte dintr-o singură platformă',
    heading: 'Fluxurile lucrează cu ce știe deja restul Fineguide.',
    body: 'Un flux citește aceleași conversații, apeluri și înregistrări cu care lucrează echipa, așa că nimic nu trebuie copiat întâi în alt instrument.',
    items: [
      { name: 'Asistenți AI', desc: 'Un chat început, rezolvat sau o informație colectată de asistent pornește un flux.', href: '/ai-assistants' },
      { name: 'Mesaje și Inbox', desc: 'Direcționați un email nou către departamentul lui, răspundeți pe fir sau reamintiți-i celui care îl are.', href: '/messages' },
      { name: 'CRM', desc: 'Creați și actualizați contacte, dealuri, companii și sarcini sau reacționați când una dintre ele se schimbă.', href: '/crm' },
      { name: 'Conectori MCP', desc: 'Cereți-i lui ChatGPT, Claude sau Cursor să construiască, să testeze sau să publice un flux și vedeți de ce a eșuat o rulare, în numele dumneavoastră.', href: '/mcp' },
    ],
  },
  closing: {
    heading: 'Porniți primul flux chiar azi.',
    body: 'Porniți de la un șablon, testați-l pe un email sau un chat real și nu mai faceți acea parte de mână.',
    ctaPrimary: 'Începeți gratuit',
    ctaSecondary: 'Programați o demonstrație',
  },
};

const ru: AutomationsLanding = {
  meta: {
    title: 'Автоматизация процессов с ИИ-шагами и 12 шаблонами | Fineguide',
    description:
      'Визуальный конструктор сценариев, который работает с чатами, почтой, звонками и CRM: 12 готовых шаблонов, ИИ-шаги для классификации, кратких итогов и извлечения данных, тесты, которые ничего не записывают. А также n8n и вебхуки.',
  },
  hero: {
    eyebrow: 'Автоматизации',
    title: 'Дела, до которых ни у кого не доходят руки,',
    titleAccent: ' делаются сами.',
    subtitle:
      'Пришло письмо, закончился чат, звонок получил оценку или сделка застряла: сценарий направит его, создаст задачу, отправит письмо и сообщит нужному человеку. Начните с одного из 12 готовых шаблонов и измените его под себя.',
    ctaPrimary: 'Начать бесплатно',
    ctaSecondary: 'Записаться на демо',
    shot: S.orders('Сценарий «После закрытия чата» на холсте: ИИ относит чат к «Ответили», «Нужно вернуться» или «Жалоба»; возврат ждёт до 9:00 и пишет посетителю, жалоба помечает контакт и ставит задачу на сегодня'),
  },
  how: {
    eyebrow: 'Как это работает',
    heading: 'Один триггер, шаги под ним и проверка до запуска.',
    body: 'Визуальный конструктор доступен на платных тарифах. Он работает с теми же контактами, сделками, почтой и звонками, что и весь Fineguide.',
    steps: [
      {
        title: 'Начните с шаблона',
        body: '12 готовых сценариев, например распределение нового письма, краткий итог звонка в карточке контакта или задача на каждое обращение в поддержку. Каждый становится вашим черновиком, выключенным, пока вы его не включите, с заметками на холсте о том, что поменять.',
        shot: S.templates('Галерея шаблонов: четыре из готовых сценариев, у каждого запуск, описание и число шагов'),
      },
      {
        title: 'Выберите, что его запускает',
        body: 'Чат начат или решён, письмо пришло в ящик, звонок принят, расшифрован или оценён, контакт, сделка, компания или задача созданы или изменены, расписание по часам и дням или запрос от формы или другой системы на собственный адрес сценария.',
        shot: S.trigger('Настройки запуска: «Чат решён», какой ассистент, а также разговор, контакт и аккаунт, которые читает каждый шаг'),
      },
      {
        title: 'Добавьте шаги',
        body: 'Создавайте и обновляйте записи, ставьте задачи, отправляйте письмо или шаблон WhatsApp, уведомляйте коллегу, ждите или разделяйте путь. Классификация, Краткий итог и Извлечение читают текст чата, звонка или письма с помощью ИИ, а HTTP-запрос дотянется до любой другой системы.',
        shot: S.steps('Шаги на холсте рядом со списком для добавления: сообщения, ИИ-шаги Classify, Summarize и Extract и HTTP-запрос'),
      },
      {
        title: 'Проверьте на реальном случае и включите',
        body: 'Запустите сценарий на одном из ваших настоящих чатов, звонков, писем или записей и прочитайте по шагам, что он сделал бы. Тест ничего не записывает, не отправляет и никого не уведомляет. После включения каждый запуск хранится 30 дней, с тем, что сделал и сколько стоил каждый шаг.',
        shot: S.test('Результат теста: что он сделал бы, метка на контакте и новая задача, и каждый шаг с найденным, ничего не записано'),
      },
    ],
  },
  price: {
    eyebrow: 'Сколько стоит',
    heading: '1 кредит за каждый выполненный шаг.',
    body: 'Рисовать, сохранять и просматривать сценарии бесплатно; кредит тратится, только когда шаг выполняется. Если весь тариф уходит на сценарии:',
    rows: [
      { plan: 1, covers: 'До примерно 3 000 шагов сценариев в месяц.' },
      { plan: 2, covers: 'До примерно 8 000 шагов сценариев в месяц.' },
      { plan: 3, covers: 'До примерно 25 000 шагов сценариев в месяц.' },
    ],
    note: 'Тест, который ничего не записывает, оплачивается только за шаги, обращающиеся к ИИ: Классификация, Краткий итог и Извлечение. Те же кредиты оплачивают ответы в чате и звонки, и команда расходует их вместе.',
    link: 'Все тарифы',
  },
  proof: {
    eyebrow: 'В продукте уже сейчас',
    heading: 'Готово к работе, а не пустой холст.',
    facts: [
      { value: '12', label: 'готовых шаблонов для почты, чатов, звонков и сделок' },
      { value: '3', label: 'ИИ-шага: Классификация, Краткий итог и Извлечение' },
      { value: '30 дней', label: 'истории запусков: что получил и что выдал каждый шаг' },
      { value: '1', label: 'кредит за выполненный шаг, черновики бесплатно' },
    ],
  },
  fits: {
    eyebrow: 'Часть одной платформы',
    heading: 'Сценарии работают с тем, что Fineguide уже знает.',
    body: 'Сценарий читает те же разговоры, звонки и записи, с которыми работает ваша команда, поэтому ничего не нужно сначала копировать в другой инструмент.',
    items: [
      { name: 'ИИ-ассистенты', desc: 'Начатый или решённый чат либо данные, собранные ассистентом, запускают сценарий.', href: '/ai-assistants' },
      { name: 'Сообщения и почта', desc: 'Направьте новое письмо в нужный отдел, ответьте в переписке или напомните тому, у кого оно.', href: '/messages' },
      { name: 'CRM', desc: 'Создавайте и обновляйте контакты, сделки, компании и задачи или реагируйте, когда они меняются.', href: '/crm' },
      { name: 'MCP-коннекторы', desc: 'Попросите ChatGPT, Claude или Cursor собрать, проверить или опубликовать сценарий и узнайте, почему запуск не удался, от вашего имени.', href: '/mcp' },
    ],
  },
  closing: {
    heading: 'Включите первый сценарий уже сегодня.',
    body: 'Начните с шаблона, проверьте его на настоящем письме или чате и перестаньте делать эту часть вручную.',
    ctaPrimary: 'Начать бесплатно',
    ctaSecondary: 'Записаться на демо',
  },
};

export function automationsLanding(lang: Lang): AutomationsLanding {
  return lang === 'ro' ? ro : lang === 'ru' ? ru : en;
}
