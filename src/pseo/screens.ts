/**
 * What each app screenshot shows, in the page's language: the alt text and caption of the "In the app" gallery on the
 * programmatic pages. Without an entry a screenshot is named after its file ("Crm deal board"), which reads as English
 * on a Romanian or Russian page, so every screenshot a Romanian or Russian record names needs one (the build stops
 * otherwise). Labels the app itself shows in English (Human Handoff, Actions, the stage names of the demo pipeline)
 * stay as the app shows them.
 */
import { humanize } from './config.mjs';
import type { PseoLang } from './site';

type Caption = Record<PseoLang, string>;

const CAPTIONS: Record<string, Caption> = {
  'assistant-action-edit': {
    en: 'An assistant action being edited: what it does, the request with its address and headers, and the test',
    ro: 'Editarea unei acțiuni a asistentului: ce face, cererea cu adresa și antetele ei și testul',
    ru: 'Редактирование действия ассистента: что оно делает, запрос с адресом и заголовками и проверка',
  },
  'assistant-actions': {
    en: 'An assistant’s Actions page: four actions, three switched on, with the Test, Connect n8n and From a cURL command buttons',
    ro: 'Pagina Actions a unui asistent: patru acțiuni, trei pornite, cu butoanele Test, Connect n8n și From a cURL command',
    ru: 'Страница Actions ассистента: четыре действия, три включены, кнопки Test, Connect n8n и From a cURL command',
  },
  'assistant-analytics': {
    en: 'An assistant’s Analytics page: average score by month, sessions analysed, satisfaction and sentiment',
    ro: 'Pagina Analytics a unui asistent: scorul mediu pe luni, sesiunile analizate, satisfacția și sentimentul',
    ru: 'Страница Analytics ассистента: средняя оценка по месяцам, проанализированные сессии, удовлетворённость и тональность',
  },
  'assistant-connect-apps': {
    en: 'An assistant’s Connect Apps page with Slack, WhatsApp, Telegram, Facebook, Instagram, amoCRM and Kommo',
    ro: 'Pagina Conectează aplicații a unui asistent Fineguide, cu Slack, WhatsApp, Telegram, Facebook, Instagram, amoCRM și Kommo',
    ru: 'Страница подключения приложений ассистента Fineguide: Slack, WhatsApp, Telegram, Facebook, Instagram, amoCRM и Kommo',
  },
  'assistant-connect-facebook': {
    en: 'Facebook connected to an assistant: the connected page and the switches for Messenger conversations and comments',
    ro: 'Facebook conectat la un asistent: pagina conectată și comutatoarele pentru conversațiile din Messenger și comentarii',
    ru: 'Facebook, подключённый к ассистенту: подключённая страница и переключатели для разговоров в Messenger и комментариев',
  },
  'assistant-connect-instagram': {
    en: 'Instagram connected to an assistant: the connected account and the switches for direct messages and comments',
    ro: 'Instagram conectat la un asistent: contul conectat și comutatoarele pentru mesajele directe și comentarii',
    ru: 'Instagram, подключённый к ассистенту: подключённый аккаунт и переключатели для личных сообщений и комментариев',
  },
  'assistant-human-handoff': {
    en: 'The Human Handoff page: when the assistant hands a conversation over, the message for the visitor and when the assistant answers again',
    ro: 'Pagina Human Handoff: când predă asistentul conversația, mesajul pentru vizitator și când răspunde din nou asistentul',
    ru: 'Страница Human Handoff: когда ассистент передаёт разговор, сообщение для посетителя и когда ассистент отвечает снова',
  },
  'assistant-persona': {
    en: 'An assistant’s Persona page: its picture, name and company, role and welcome message, manner of speaking and custom instructions',
    ro: 'Pagina Persona a unui asistent: imaginea, numele și compania, rolul și mesajul de bun venit, felul de a vorbi și instrucțiunile proprii',
    ru: 'Страница Persona ассистента: аватар, имя и компания, роль и приветствие, манера речи и собственные инструкции',
  },
  'campaign-contacts': {
    en: 'A survey call campaign in progress: its contacts with phone, call status, retries and outcome',
    ro: 'O campanie de apeluri de sondaj în desfășurare: contactele ei, cu telefon, starea apelului, reîncercări și rezultat',
    ru: 'Кампания обзвона с опросом в процессе: её контакты с телефоном, статусом звонка, повторами и итогом',
  },
  'campaign-outcome-chart': {
    en: 'A campaign’s outcome breakdown: how many calls were completed, not answered, busy, rejected, not interested, failed or skipped',
    ro: 'Rezultatele unei campanii pe categorii: câte apeluri au fost finalizate, fără răspuns, ocupate, respinse, fără interes, eșuate sau omise',
    ru: 'Итоги кампании по исходам: сколько звонков завершено, без ответа, занято, отклонено, без интереса, с ошибкой или пропущено',
  },
  'campaign-report-full': {
    en: 'A completed survey campaign: its steps, schedule, call outcome chart, questions and calling rules',
    ro: 'Pagina unei campanii de sondaj finalizate în Fineguide: pașii campaniei, programul, graficul rezultatelor, întrebările și regulile de apelare',
    ru: 'Страница завершённой кампании-опроса в Fineguide: шаги кампании, расписание, график итогов звонков, вопросы и правила обзвона',
  },
  'campaign-survey-answers': {
    en: 'A phone survey report: a rating-scale question with its average and a yes / no question with its percentage',
    ro: 'Raportul unui sondaj telefonic în Fineguide: o întrebare cu scală de notare și media ei și o întrebare da / nu cu procentul',
    ru: 'Отчёт телефонного опроса в Fineguide: вопрос со шкалой оценки и средним баллом и вопрос «да / нет» с процентом',
  },
  'crm-contacts-list': {
    en: 'The CRM contact list with name, email, phones, company, tags, deals and tasks',
    ro: 'Lista de contacte din Fineguide cu nume, email, telefoane, companie, etichete, oportunități și sarcini',
    ru: 'Список контактов в Fineguide с именем, почтой, телефонами, компанией, тегами, сделками и задачами',
  },
  'crm-dashboard': {
    en: 'The CRM dashboard with won revenue, open pipeline, weighted forecast, win rate and loss reasons',
    ro: 'Tabloul de bord CRM din Fineguide cu venit câștigat, pâlnie deschisă, prognoză ponderată, rată de câștig și motivele pierderilor',
    ru: 'Панель управления CRM в Fineguide с выручкой, открытой воронкой, взвешенным прогнозом и причинами проигрыша',
  },
  'crm-deal-board': {
    en: 'The deal board with the stages New, Qualified, Proposal, Negotiation and Won and the deal cards',
    ro: 'Tabla de oportunități din Fineguide, cu etapele New, Qualified, Proposal, Negotiation și Won și cardurile oportunităților',
    ru: 'Доска сделок в Fineguide с этапами New, Qualified, Proposal, Negotiation и Won и карточками сделок',
  },
  'crm-deal-page': {
    en: 'A deal’s page with the stage bar, next step, value, probability and the timeline, tasks, emails and chats tabs',
    ro: 'Pagina unei oportunități în Fineguide, cu bara de etape, pasul următor, valoarea, probabilitatea și filele Cronologie, Sarcini, Emailuri și Chaturi',
    ru: 'Страница сделки в Fineguide со шкалой этапов, следующим шагом, суммой, вероятностью и вкладками истории',
  },
  'crm-tasks-board': {
    en: 'The CRM task board with To do, In progress and Done columns, and a priority and due date on each card',
    ro: 'Tabla de sarcini din CRM-ul Fineguide, cu coloanele De făcut, În lucru și Gata, cu prioritate și termen pe fiecare card',
    ru: 'Доска задач в CRM Fineguide с колонками «К выполнению», «В работе» и «Готово», приоритетом и сроком на каждой карточке',
  },
  'get-started': {
    en: 'The Get started screen: the field for your website address and the Create my assistant button',
    ro: 'Ecranul Get started: câmpul pentru adresa site-ului și butonul Create my assistant',
    ru: 'Экран Get started: поле для адреса сайта и кнопка Create my assistant',
  },
  'learning-context-documents': {
    en: 'An assistant’s learning context, Documents tab, with six files ready to use',
    ro: 'Pagina Context de învățare a unui asistent Fineguide, fila Documente, cu șase fișiere gata de folosit',
    ru: 'Страница контекста обучения ассистента Fineguide, вкладка «Документы» с шестью готовыми файлами',
  },
  'learning-context-faq': {
    en: 'The Questions and answers tab of a learning context: five exact answers, each with an edit button',
    ro: 'Fila Questions and answers: cinci răspunsuri exacte, fiecare cu buton de editare',
    ru: 'Вкладка Questions and answers: пять точных ответов с кнопками редактирования',
  },
  'learning-context-websites': {
    en: 'The Websites tab of a learning context: the sites the assistant reads, how many pages each has and when it was last read',
    ro: 'Fila Websites din contextul de învățare: site-urile citite de asistent, câte pagini are fiecare și când au fost citite ultima dată',
    ru: 'Вкладка Websites в контексте обучения: сайты, которые читает ассистент, число страниц и время последнего чтения',
  },
  'shared-inbox': {
    en: 'The team inbox: conversations grouped by department (Support, Sales, Billing) with their status, waiting time and an internal note that mentions a colleague',
    ro: 'Inboxul echipei: conversațiile grupate pe departamente (Support, Sales, Billing), cu starea, timpul de așteptare și o notă internă care menționează o colegă',
    ru: 'Общий ящик команды: обращения по отделам (Support, Sales, Billing) со статусом, временем ожидания и внутренней заметкой с упоминанием коллеги',
  },
  'messages-handover-instagram': {
    en: 'Messages: an Instagram conversation handed over to a colleague, and a Facebook chat waiting in the list',
    ro: 'Mesaje: o conversație de pe Instagram predată unei colege și un chat de pe Facebook în așteptare',
    ru: 'Сообщения: разговор из Instagram передан сотруднице, а чат из Facebook ждёт в списке',
  },
  'messages-handover-website': {
    en: 'A website chat the assistant handed over to a colleague, with her replies and an internal note',
    ro: 'Un chat de pe site predat de asistent unei colege, cu mesajele ei și o notă internă',
    ru: 'Чат с сайта, переданный ассистентом сотруднице, с её ответами и внутренней заметкой',
  },
  'number-routing': {
    en: 'The Number Routing page: four numbers, three routed to assistants and one not routed',
    ro: 'Pagina Rutarea numerelor din Fineguide: patru numere, trei rutate către asistenți și unul nerutat',
    ru: 'Страница маршрутизации номеров в Fineguide: четыре номера, три закреплены за ассистентами, один без маршрута',
  },
  'voiceqa-deep-dive': {
    en: 'A scored call in Voice QA’s Deep dive: the score, the customer’s mood over the call, every lost point on the timeline, the transcript and the coaching notes',
    ro: 'Un apel evaluat în Deep dive din Voice QA: scorul, starea clientului pe parcursul apelului, fiecare punct pierdut pe cronologie, transcrierea și notițele de antrenament',
    ru: 'Оценённый звонок в Deep dive в Voice QA: балл, настроение клиента по ходу звонка, каждый потерянный балл на шкале, расшифровка и заметки для разбора',
  },
  'voiceqa-call-evaluation': {
    en: 'A call’s evaluation in Voice QA: quality score, whether it was booked and why not, sentiment, satisfaction and the recording',
    ro: 'Evaluarea unui apel în Voice QA: scorul de calitate, dacă s-a făcut rezervarea și de ce nu, sentimentul, satisfacția și înregistrarea',
    ru: 'Оценка звонка в Voice QA: балл качества, состоялась ли запись и почему нет, тональность, удовлетворённость и запись разговора',
  },
  'voiceqa-calls-list': {
    en: 'The Voice QA call list: staff member, client, tags, the recording, score, sentiment and status of each call',
    ro: 'Lista de apeluri din Voice QA: angajatul, clientul, etichetele, înregistrarea, scorul, sentimentul și starea fiecărui apel',
    ru: 'Список звонков в Voice QA: сотрудник, клиент, теги, запись разговора, балл, тональность и статус каждого звонка',
  },
  'voiceqa-calls-list-full': {
    en: 'The Voice QA call list with every filter and column: department, staff member, time, status, sentiment, type and tag',
    ro: 'Lista de apeluri din Voice QA, cu toate filtrele și coloanele: departament, angajat, perioadă, stare, sentiment, tip și etichetă',
    ru: 'Список звонков в Voice QA со всеми фильтрами и колонками: отдел, сотрудник, период, статус, тональность, тип и тег',
  },
  'voiceqa-dashboard': {
    en: 'The Voice QA overview: average performance, evaluations, scores by category and the rules that need attention',
    ro: 'Prezentarea generală Voice QA: performanța medie, evaluările, scorurile pe categorii și regulile care cer atenție',
    ru: 'Обзор Voice QA: средняя оценка, число проверок, баллы по категориям и правила, которым нужно внимание',
  },
  'voiceqa-not-booked': {
    en: 'The Voice QA report on calls that did not end in a booking: the reasons, such as price, and the calls behind them',
    ro: 'Raportul Voice QA despre apelurile care nu s-au încheiat cu o rezervare: motivele, de exemplu prețul, și apelurile respective',
    ru: 'Отчёт Voice QA о звонках, которые не закончились записью: причины, например цена, и сами звонки',
  },
  'voiceqa-progress': {
    en: 'The Voice QA progress report: average score, booking rate, calls under 60, satisfaction and average length over time',
    ro: 'Raportul de progres din Voice QA: scorul mediu, procentul de programări, apelurile sub 60, satisfacția și durata medie, în timp',
    ru: 'Отчёт о прогрессе в Voice QA: средний балл, доля записей, звонки ниже 60, удовлетворённость и средняя длительность во времени',
  },
  'voiceqa-reports-coaching': {
    en: 'Voice QA reports for one department: calls scored, average score, bookings and each staff member’s score per rule',
    ro: 'Rapoartele Voice QA pentru un departament: apeluri evaluate, scorul mediu, rezervările și scorul fiecărui angajat pe fiecare regulă',
    ru: 'Отчёты Voice QA по отделу: оценённые звонки, средний балл, записи и балл каждого сотрудника по каждому правилу',
  },
  'voiceqa-staff-list': {
    en: 'The Voice QA staff list grouped by department, with each person’s calls, score and trend over eight weeks',
    ro: 'Lista angajaților din Voice QA, grupată pe departamente, cu apelurile, scorul și evoluția din ultimele opt săptămâni ale fiecăruia',
    ru: 'Список сотрудников в Voice QA по отделам: звонки, балл и динамика каждого за восемь недель',
  },
  'voiceqa-upload': {
    en: 'Uploading call recordings for evaluation: the staff member and client filled in from each file name, with tags and the recording date set for all files at once',
    ro: 'Încărcarea înregistrărilor de apeluri pentru evaluare: operatorul și clientul se completează din numele fiecărui fișier, iar etichetele și data înregistrării se setează pentru toate fișierele odată',
    ru: 'Загрузка записей звонков на оценку: сотрудник и клиент подставляются из имени файла, а теги и дату записи можно задать сразу для всех файлов',
  },
  'workflow-ai-extract-step': {
    en: 'The AI Extract step of a workflow: the values to find in the text, each with its name, type and what to look for',
    ro: 'Pasul AI Extract dintr-un flux de lucru: valorile de găsit în text, fiecare cu numele, tipul și ce trebuie căutat',
    ru: 'Шаг AI Extract в сценарии: какие значения найти в тексте, у каждого имя, тип и что искать',
  },
  'workflow-builder-canvas': {
    en: 'A workflow in the builder: the trigger, a step that sorts the chat, and the tasks and tags that follow each answer',
    ro: 'Un flux de lucru în editor: declanșatorul, pasul care sortează conversația și sarcinile și etichetele care urmează fiecărui răspuns',
    ru: 'Сценарий в конструкторе: триггер, шаг, который сортирует чат, и задачи и теги для каждого варианта',
  },
  'workflow-step-settings': {
    en: 'A workflow step’s settings: the data it receives, the task it creates and the result it passes on',
    ro: 'Setările unui pas din fluxul de lucru: datele pe care le primește, sarcina pe care o creează și rezultatul pe care îl transmite',
    ru: 'Настройки шага сценария: какие данные он получает, какую задачу создаёт и какой результат передаёт дальше',
  },
  'workflow-templates': {
    en: 'Workflow templates: ready-made automations, for example a follow-up task for deals stuck in a stage, coaching after a low-scoring call and the steps after a deal is won',
    ro: 'Șabloanele de fluxuri de lucru: automatizări gata făcute, de exemplu o sarcină de revenire pentru oportunitățile blocate într-o etapă, coaching după un apel cu scor mic și pașii după o vânzare câștigată',
    ru: 'Шаблоны сценариев: готовые автоматизации, например задача по сделкам, застрявшим на этапе, разбор звонка с низкой оценкой и шаги после выигранной сделки',
  },
  'workflows-list': {
    en: 'The list of your workflows with each one’s trigger, status and last run',
    ro: 'Lista fluxurilor de lucru, cu declanșatorul, starea și ultima rulare a fiecăruia',
    ru: 'Список ваших сценариев с триггером, статусом и последним запуском каждого',
  },
};

/** The alt text of a screenshot ('crm-deal-board.png') on a page in `lang`. */
export function screenCaption(file: string, lang: PseoLang): string {
  const name = file.replace(/\.[a-z]+$/, '');
  const c = CAPTIONS[name];
  if (c) return c[lang];
  if (lang === 'en') return humanize(name);
  throw new Error(`screenCaption: no ${lang} caption for the screenshot "${file}" (add it to src/pseo/screens.ts)`);
}
