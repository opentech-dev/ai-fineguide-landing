import type { Solution } from './types';

const solution: Solution = {
  slug: 'crm-for-sales-reps',
  image: 'partner-handshake.jpg',
  imageAlt: {
    en: 'A saleswoman and a client shake hands across a wooden table with a laptop, notebooks and a cup of coffee, smiling',
    ro: 'O agentă de vânzări și un client își strâng mâna peste o masă de lemn cu un laptop, carnete și o cană de cafea, zâmbind',
    ru: 'Менеджер по продажам и клиент с улыбкой пожимают руки через деревянный стол с ноутбуком, блокнотами и чашкой кофе',
  },
  appName: 'Fineguide CRM for Sales Reps',
  checked: '2026-12-17',
  guide: 'ai-crm',
  reading: ['/blog/what-is-an-ai-crm/', '/blog/session-variables-chat-to-crm-data/', '/blog/crm-invoicing-recurring-invoices/', '/blog/fineguide-mcp-server/', '/blog/hubspot-kommo-bitrix24-alternative-ai-crm/', '/blog/workflow-automation-templates-sales-support/'],
  sources: [
    'ai-fineguide-landing src/i18n/en.ts crmPage (deals board/table with value, currency, probability, expected close date and owner, saved shared views; stages with probability and weighted forecast; win/loss reasons; stale-deal flag after a set time in a stage; custom fields; task types; tasks on named boards / table / calendar with two-way Google Calendar sync; one page per customer with conversations, email, deals, tasks, files and comments; reports: open pipeline, weighted forecast, win rate, average days to win, deals by stage, leaderboard by owner; import CSV/TSV/XLS/XLSX, CSV export, REST API, webhooks)',
    'ai-fineguide-landing src/i18n/en.ts assistantsPage + src/data/solutions/website-ai-chatbot.ts (lead collection on paid plans from Starter; fields the assistant fills are marked as its work)',
    'ai-fineguide-landing src/data/solutions/help-desk.ts (verified 2026-11-25: mailboxes from Google or any IMAP server (no Microsoft since 2026-12-10, commit 2eb62a0); email templates filled in from the contact and deal; a signature per teammate)',
    'https://fineguide.ai/blog/crm-invoicing-recurring-invoices/ (published 2026-12-03: one-off invoices and billing plans from the company or contact page, PDF sent from your mailbox, Mark paid, Unpaid and Overdue views)',
    'ai-fineguide-landing public/llms.txt (MCP server, 335 actions, each run as the signed-in person with their own permissions; Voice QA rules per department with quotes and a suggestion per rule, agent scorecards; Free plan you + 1 teammate, 200 credits; CRM uses no credits)',
    'ai-fineguide-landing src/data/pseo/guides/score-every-sales-call.json, find-calls-where-a-sale-was-missed.json (Voice QA on sales calls)',
    'ai-fineguide-landing src/data/compare.ts (HubSpot, Pipedrive facts read on vendor pages; the linked comparisons carry the sources)',
  ],
  copy: {
    en: {
      meta: {
        title: 'CRM for Sales Reps with AI Lead Capture | Fineguide',
        description:
          'A CRM for sales reps that does its own data entry: AI qualifies leads, deals sit on a board with next steps, and follow-ups land in your Google Calendar.',
      },
      hero: {
        eyebrow: 'CRM for sales reps',
        title: 'A CRM for sales reps',
        titleAccent: ' that does its own data entry.',
        subtitle:
          'A CRM for sales reps keeps each rep’s leads, deals and follow-ups in one place with as little typing as possible. In Fineguide, AI assistants qualify enquiries and write them into the CRM, every deal sits on a board with its value and next step, and follow-ups land in the rep’s calendar.',
      },
      definition: {
        heading: 'What should a CRM for sales reps do?',
        body:
          'A CRM for sales reps is shaped around the person doing the selling rather than the manager reading the reports. It shows a rep what to do next, keeps every conversation with a customer on one page and asks for as little data entry as possible, because a CRM reps do not fill in gives managers nothing to read. Fineguide lets AI do the typing: assistants on chat and messaging apps qualify the lead and fill in the fields, emails and AI calls are filed on the contact, and each deal carries its value, stage, owner and next task, so the forecast is built from work the rep already did.',
      },
      capabilities: {
        eyebrow: 'What it does',
        heading: 'Less typing, more selling.',
        body:
          'Every screen is a view of the same customer record, so a rep never copies a name, a number or a note from one tool to another.',
        items: [
          {
            term: 'Leads that arrive qualified',
            desc: 'AI assistants on your website, WhatsApp, Telegram, Instagram and Messenger ask the questions you set, such as budget, need and timing, and save a lead in the CRM with the fields they filled marked as their work. Lead collection comes with paid plans.',
          },
          {
            term: 'Your deals on a board or a table',
            desc: 'Each deal has a value, currency, probability, expected close date and an owner. Filter the board to your own deals, save the view, and share it with the team when it is useful to them too.',
          },
          {
            term: 'Next steps that do not slip',
            desc: 'Follow-ups and callbacks are tasks on boards you name, or in a table or calendar that syncs both ways with Google Calendar. Set how long a deal may sit in a stage, and the board flags it as untouched when it does.',
          },
          {
            term: 'Every conversation on the contact',
            desc: 'One page per customer: chats from every channel, the email thread, AI call transcripts, deals, tasks, files and your team’s comments. A contact keeps all their phone numbers, their email and their handle on each messaging app.',
          },
          {
            term: 'Email from your own mailbox',
            desc: 'Connect your mailbox from Google or any IMAP server. Replies go out from your own address, templates fill in the contact’s and the deal’s details, and each rep has their own signature.',
          },
          {
            term: 'Sales calls scored like a coach would',
            desc: 'Voice QA transcribes recorded calls and scores them against your own rules, with quotes from the call and a suggestion for each rule, so a rep sees what to change before the next call.',
          },
          {
            term: 'Invoices from the client’s page',
            desc: 'Send a one-off invoice or set a billing plan from the company or contact page. The PDF goes out from your mailbox, you mark it paid when the money arrives, and Unpaid and Overdue views show who owes what.',
          },
          {
            term: 'Your CRM from ChatGPT or Claude',
            desc: 'Fineguide’s MCP server lets ChatGPT, Claude or another AI app read and update the CRM for you, such as adding a contact, moving a deal or listing today’s tasks, with your own permissions.',
          },
        ],
      },
      audience: {
        eyebrow: 'Who it is for',
        heading: 'People whose job is to close.',
        items: [
          { term: 'Inside sales reps', desc: 'Enquiries from the website and messaging apps already qualified, and a task list that says who to call next.' },
          { term: 'Founders who still sell', desc: 'A pipeline that stays current without an evening of data entry, and a forecast that adds itself up.' },
          { term: 'Small sales teams', desc: 'Two to fifteen reps on one board, with owners, a leaderboard and shared views, starting on the free plan.' },
          { term: 'Agencies and B2B services', desc: 'Companies with their own email address, deals with custom fields, and invoices or billing plans on the same record.' },
        ],
      },
      steps: {
        eyebrow: 'How to start',
        heading: 'Your pipeline in Fineguide in one sitting.',
        body: 'Bring in what you have, set the stages once, then let the assistants feed the board.',
        items: [
          'Import your contacts from CSV, TSV, XLS or XLSX and map the columns yourself.',
          'Set your deal stages with their probabilities, and the reasons deals are won or lost.',
          'Connect your mailbox and Google Calendar.',
          'Put an assistant on your website and WhatsApp to qualify new enquiries into leads.',
          'Start each day from your tasks and the deals flagged as untouched.',
        ],
      },
      facts: {
        eyebrow: 'Facts',
        heading: 'In numbers and names.',
        items: [
          { term: 'Deals', desc: 'Value, currency, probability, expected close date and owner; win and loss reasons from your own lists; a flag for deals left too long in one stage.' },
          { term: 'Sales reports', desc: 'Open pipeline, weighted forecast, win rate, average days to win, deals by stage and a leaderboard by owner.' },
          { term: 'Custom fields', desc: 'Five kinds on contacts, companies, deals and tasks: text, number, date, checkbox and a list to pick from, all filterable.' },
          { term: 'Data in and out', desc: 'Import from CSV, TSV, XLS or XLSX; export to CSV; a REST API with your own keys; webhooks; an MCP server with 335 actions.' },
          { term: 'Plans', desc: 'The free plan is for you and 1 teammate, with 200 credits and no card. The CRM itself uses no credits; AI replies and AI calls do. Paid plans add teammates and lead collection.' },
        ],
      },
      alternatives: {
        eyebrow: 'How it compares',
        heading: 'Fineguide and the CRMs reps usually use.',
        body:
          'Sales reps mostly work in a large CRM suite, a pipeline-first sales CRM or a CRM built around messengers. Here is how they differ by capability, with the sourced comparisons linked.',
        items: [
          {
            term: 'CRM suites: HubSpot',
            desc: 'A broad CRM with calling from its Starter plan and AI agents for prospecting and customer questions. Fineguide is smaller and puts AI on WhatsApp, Telegram and Instagram and on calls over your own phone system, on every plan.',
            path: '/compare/hubspot',
            label: 'Fineguide vs HubSpot',
          },
          {
            term: 'Sales CRMs: Pipedrive',
            desc: 'A pipeline-first CRM with AI help for reps; calls go through marketplace apps rather than a built-in phone. Fineguide’s assistants answer and qualify enquiries themselves, and its AI calls run on your own numbers.',
            path: '/compare/pipedrive',
            label: 'Fineguide vs Pipedrive',
          },
          {
            term: 'Messenger-first CRMs: Kommo and amoCRM',
            desc: 'Sales pipelines fed by WhatsApp, Instagram and Telegram, with AI agents that reply to incoming messages. Fineguide adds AI phone calls and call scoring on the same record.',
            path: '/compare/kommo-amocrm',
            label: 'Fineguide vs Kommo and amoCRM',
          },
          {
            term: 'The whole category, side by side',
            desc: 'Fineguide, Bitrix24, HubSpot, Kommo, Odoo, Pipedrive, Salesforce and Zoho CRM, each with what its own pages say it does.',
            path: '/best/ai-crm',
            label: 'Best AI CRM software',
          },
        ],
      },
      related: {
        eyebrow: 'Related',
        heading: 'What sits behind the pipeline',
        links: [
          { path: '/crm', label: 'AI CRM', desc: 'Contacts, companies, deals, tasks, duplicates and reports on one customer record.' },
          { path: '/chatbot-crm', label: 'Chatbot CRM', desc: 'How a chat becomes a contact, a lead and a follow-up task.' },
          { path: '/campaigns', label: 'Campaigns', desc: 'AI agents that call a list of leads back, with calling hours and retries.' },
          { path: '/call-scoring', label: 'Voice QA', desc: 'Every recorded sales call scored against your own rules.' },
          { path: '/mcp', label: 'MCP server', desc: 'Your CRM from ChatGPT, Claude or Cursor, with your own permissions.' },
        ],
      },
      faq: {
        heading: 'CRM for sales reps: common questions',
        items: [
          {
            q: 'What is the best CRM for sales reps?',
            a: 'The one reps keep up to date. Large teams often use HubSpot or Salesforce; pipeline-focused teams often use Pipedrive. Fineguide fits small teams that sell through chat, messaging apps and the phone and want AI to do most of the data entry.',
          },
          {
            q: 'How does a CRM cut data entry for sales reps?',
            a: 'In Fineguide, AI assistants collect a lead’s details in the conversation and write them into the CRM, messages from WhatsApp, Telegram, Instagram and Messenger create the contact by themselves, and emails and AI calls are filed on the contact without anyone copying them.',
          },
          {
            q: 'Can a rep see a sales forecast?',
            a: 'Yes. Each stage carries a probability, and the reports show the open pipeline, a weighted forecast, the win rate, average days to win, deals by stage and a leaderboard by owner.',
          },
          {
            q: 'Does it sync with Google Calendar?',
            a: 'Yes. Tasks sync both ways with Google Calendar, so a callback booked in the CRM appears in the diary and the other way round.',
          },
          {
            q: 'Can reps send emails from the CRM?',
            a: 'Yes. Each rep connects a mailbox from Google or any IMAP server, replies from their own address, uses templates filled in from the contact and the deal, and every thread is filed on the customer’s record.',
          },
          {
            q: 'Can I update the CRM from ChatGPT or Claude?',
            a: 'Yes. Fineguide’s MCP server connects ChatGPT, Claude, Cursor and other AI apps to your workspace, so you can ask them to add a contact, move a deal or list your tasks, with your own permissions.',
          },
          {
            q: 'Is there a free CRM for sales reps?',
            a: 'Fineguide’s free plan covers you and one teammate with the CRM, the shared inbox and 200 credits for AI replies, with no card needed. Paid plans add teammates and AI lead collection.',
          },
        ],
      },
      closing: {
        heading: 'Spend the afternoon selling.',
        body: 'Import your contacts on the free plan, set your stages and put an assistant on your website. Or book a 30-minute demo on your own pipeline.',
      },
    },

    ro: {
      meta: {
        title: 'CRM pentru agenți de vânzări, cu AI | Fineguide',
        description:
          'CRM pentru agenți de vânzări care își completează singur datele: AI-ul califică lead-urile, oportunitățile au pașii următori, iar revenirile ajung în calendar.',
      },
      hero: {
        eyebrow: 'CRM pentru agenți de vânzări',
        title: 'Un CRM pentru agenți de vânzări',
        titleAccent: ' care își completează singur datele.',
        subtitle:
          'Un CRM pentru agenți de vânzări ține lead-urile, oportunitățile și revenirile fiecărui agent într-un singur loc, cu cât mai puțin scris de mână. În Fineguide, asistenții AI califică solicitările și le scriu în CRM, fiecare oportunitate stă pe o tablă cu valoarea și pasul următor, iar revenirile ajung în calendarul agentului.',
      },
      definition: {
        heading: 'Ce trebuie să facă un CRM pentru agenți de vânzări?',
        body:
          'Un CRM pentru agenți de vânzări este construit în jurul omului care vinde, nu al managerului care citește rapoartele. Îi arată agentului ce are de făcut în continuare, ține fiecare conversație cu un client pe o singură pagină și cere cât mai puțină introducere de date, pentru că un CRM pe care agenții nu îl completează nu le oferă managerilor nimic de citit. Fineguide lasă AI-ul să scrie: asistenții de pe chat și din aplicațiile de mesagerie califică lead-ul și completează câmpurile, emailurile și apelurile AI ajung pe contact, iar fiecare oportunitate are valoare, etapă, responsabil și sarcina următoare, astfel încât prognoza se construiește din munca pe care agentul a făcut-o deja.',
      },
      capabilities: {
        eyebrow: 'Ce face',
        heading: 'Mai puțin scris, mai multe vânzări.',
        body:
          'Fiecare ecran este o vedere a aceleiași fișe de client, așa că un agent nu copiază niciodată un nume, un număr sau o notiță dintr-o unealtă în alta.',
        items: [
          {
            term: 'Lead-uri care sosesc calificate',
            desc: 'Asistenții AI de pe site, WhatsApp, Telegram, Instagram și Messenger pun întrebările stabilite de dumneavoastră, cum ar fi bugetul, nevoia și termenul, și salvează un lead în CRM, cu câmpurile completate de ei marcate ca atare. Colectarea lead-urilor vine cu planurile plătite.',
          },
          {
            term: 'Oportunitățile pe o tablă sau într-un tabel',
            desc: 'Fiecare oportunitate are valoare, monedă, probabilitate, dată estimată de închidere și responsabil. Filtrați tabla după propriile oportunități, salvați vederea și partajați-o cu echipa când îi este utilă și ei.',
          },
          {
            term: 'Pași următori care nu se pierd',
            desc: 'Revenirile și apelurile înapoi sunt sarcini pe table pe care le numiți, într-un tabel sau într-un calendar sincronizat în ambele sensuri cu Google Calendar. Stabiliți cât poate sta o oportunitate într-o etapă, iar tabla o semnalează ca neatinsă când depășește timpul.',
          },
          {
            term: 'Fiecare conversație pe contact',
            desc: 'O pagină pentru fiecare client: chaturi de pe toate canalele, firul de email, transcrierile apelurilor AI, oportunități, sarcini, fișiere și comentariile echipei. Un contact păstrează toate numerele de telefon, emailul și identificatorul de pe fiecare aplicație de mesagerie.',
          },
          {
            term: 'Email din propria căsuță',
            desc: 'Conectați căsuța din Google sau de pe orice server IMAP. Răspunsurile pleacă de pe adresa dumneavoastră, șabloanele completează datele contactului și ale oportunității, iar fiecare agent are semnătura lui.',
          },
          {
            term: 'Apeluri de vânzări evaluate ca de un coach',
            desc: 'Voice QA transcrie apelurile înregistrate și le evaluează după propriile reguli, cu citate din apel și o sugestie pentru fiecare regulă, ca agentul să vadă ce să schimbe înainte de următorul apel.',
          },
          {
            term: 'Facturi de pe pagina clientului',
            desc: 'Trimiteți o factură unică sau setați un plan de facturare de pe pagina companiei sau a contactului. PDF-ul pleacă din căsuța dumneavoastră, o marcați ca plătită când sosesc banii, iar vederile Neplătite și Restante arată cine cât datorează.',
          },
          {
            term: 'CRM-ul din ChatGPT sau Claude',
            desc: 'Serverul MCP Fineguide le permite lui ChatGPT, Claude sau altei aplicații AI să citească și să actualizeze CRM-ul pentru dumneavoastră, de exemplu să adauge un contact, să mute o oportunitate sau să listeze sarcinile zilei, cu propriile permisiuni.',
          },
        ],
      },
      audience: {
        eyebrow: 'Pentru cine este',
        heading: 'Oamenii a căror treabă este să închidă vânzări.',
        items: [
          { term: 'Agenți de vânzări din birou', desc: 'Solicitări de pe site și din aplicațiile de mesagerie deja calificate și o listă de sarcini care spune pe cine sunați în continuare.' },
          { term: 'Fondatori care încă vând', desc: 'Un pipeline care rămâne la zi fără o seară de introducere de date și o prognoză care se adună singură.' },
          { term: 'Echipe mici de vânzări', desc: 'Între doi și cincisprezece agenți pe aceeași tablă, cu responsabili, clasament și vederi partajate, începând cu planul gratuit.' },
          { term: 'Agenții și servicii B2B', desc: 'Companii cu propria adresă de email, oportunități cu câmpuri personalizate și facturi sau planuri de facturare pe aceeași fișă.' },
        ],
      },
      steps: {
        eyebrow: 'Cum începeți',
        heading: 'Pipeline-ul în Fineguide dintr-o singură ședință.',
        body: 'Aduceți ce aveți, stabiliți etapele o dată, apoi lăsați asistenții să alimenteze tabla.',
        items: [
          'Importați contactele din CSV, TSV, XLS sau XLSX și potriviți singur coloanele.',
          'Stabiliți etapele oportunităților cu probabilitățile lor și motivele pentru care se câștigă sau se pierd.',
          'Conectați căsuța de email și Google Calendar.',
          'Puneți un asistent pe site și pe WhatsApp ca să califice solicitările noi în lead-uri.',
          'Începeți fiecare zi cu sarcinile și cu oportunitățile semnalate ca neatinse.',
        ],
      },
      facts: {
        eyebrow: 'Date',
        heading: 'În cifre și nume.',
        items: [
          { term: 'Oportunități', desc: 'Valoare, monedă, probabilitate, dată estimată de închidere și responsabil; motive de câștig și pierdere din propriile liste; semnalare pentru oportunitățile lăsate prea mult într-o etapă.' },
          { term: 'Rapoarte de vânzări', desc: 'Pipeline deschis, prognoză ponderată, rată de câștig, zile medii până la câștig, oportunități pe etape și clasament pe responsabili.' },
          { term: 'Câmpuri personalizate', desc: 'Cinci feluri pe contacte, companii, oportunități și sarcini: text, număr, dată, bifă și listă de opțiuni, toate filtrabile.' },
          { term: 'Date care intră și ies', desc: 'Import din CSV, TSV, XLS sau XLSX; export în CSV; un API REST cu cheile dumneavoastră; webhook-uri; un server MCP cu 335 de acțiuni.' },
          { term: 'Planuri', desc: 'Planul gratuit este pentru dumneavoastră și 1 coleg, cu 200 de credite, fără card. CRM-ul nu consumă credite; răspunsurile și apelurile AI consumă. Planurile plătite adaugă colegi și colectarea lead-urilor.' },
        ],
      },
      alternatives: {
        eyebrow: 'Cum se compară',
        heading: 'Fineguide și CRM-urile folosite de obicei de agenți.',
        body:
          'Agenții de vânzări lucrează de obicei într-o suită CRM mare, într-un CRM de vânzări construit în jurul pipeline-ului sau într-un CRM pentru mesagerie. Iată cum diferă, după funcții, cu link spre comparațiile cu surse.',
        items: [
          {
            term: 'Suite CRM: HubSpot',
            desc: 'Un CRM larg, cu apeluri de la planul Starter și agenți AI pentru prospectare și întrebările clienților. Fineguide este mai mic și pune AI pe WhatsApp, Telegram și Instagram și la apeluri prin propria centrală, pe orice plan.',
            path: '/compare/hubspot',
            label: 'Fineguide vs HubSpot',
          },
          {
            term: 'CRM-uri de vânzări: Pipedrive',
            desc: 'Un CRM construit în jurul pipeline-ului, cu ajutor AI pentru agenți; apelurile trec prin aplicații din marketplace, nu printr-un telefon inclus. Asistenții Fineguide răspund și califică singuri solicitările, iar apelurile AI merg pe numerele dumneavoastră.',
            path: '/compare/pipedrive',
            label: 'Fineguide vs Pipedrive',
          },
          {
            term: 'CRM-uri pentru mesagerie: Kommo și amoCRM',
            desc: 'Pipeline-uri de vânzări alimentate din WhatsApp, Instagram și Telegram, cu agenți AI care răspund la mesajele primite. Fineguide adaugă apeluri AI și evaluarea apelurilor pe aceeași fișă.',
            path: '/compare/kommo-amocrm',
            label: 'Fineguide vs Kommo și amoCRM',
          },
          {
            term: 'Toată categoria, alături',
            desc: 'Fineguide, Bitrix24, HubSpot, Kommo, Odoo, Pipedrive, Salesforce și Zoho CRM, fiecare cu ce spun paginile lui oficiale că face.',
            path: '/best/ai-crm',
            label: 'Cele mai bune CRM-uri cu AI',
          },
        ],
      },
      related: {
        eyebrow: 'Legate',
        heading: 'Ce stă în spatele pipeline-ului',
        links: [
          { path: '/crm', label: 'CRM cu AI', desc: 'Contacte, companii, oportunități, sarcini, dubluri și rapoarte pe o singură fișă de client.' },
          { path: '/chatbot-crm', label: 'CRM cu chatbot', desc: 'Cum devine un chat contact, lead și sarcină de revenire.' },
          { path: '/campaigns', label: 'Campanii', desc: 'Agenți AI care sună înapoi o listă de lead-uri, cu ore de apel și reîncercări.' },
          { path: '/call-scoring', label: 'Voice QA', desc: 'Fiecare apel de vânzări înregistrat, evaluat după propriile reguli.' },
          { path: '/mcp', label: 'Server MCP', desc: 'CRM-ul din ChatGPT, Claude sau Cursor, cu propriile permisiuni.' },
        ],
      },
      faq: {
        heading: 'CRM pentru agenți de vânzări: întrebări frecvente',
        items: [
          {
            q: 'Care este cel mai bun CRM pentru agenți de vânzări?',
            a: 'Cel pe care agenții îl țin la zi. Echipele mari folosesc des HubSpot sau Salesforce; echipele axate pe pipeline folosesc des Pipedrive. Fineguide se potrivește echipelor mici care vând prin chat, aplicații de mesagerie și telefon și vor ca AI-ul să facă cea mai mare parte din introducerea datelor.',
          },
          {
            q: 'Cum reduce un CRM introducerea datelor pentru agenți?',
            a: 'În Fineguide, asistenții AI adună datele unui lead în conversație și le scriu în CRM, mesajele de pe WhatsApp, Telegram, Instagram și Messenger creează singure contactul, iar emailurile și apelurile AI ajung pe contact fără ca cineva să le copieze.',
          },
          {
            q: 'Poate un agent să vadă prognoza de vânzări?',
            a: 'Da. Fiecare etapă are o probabilitate, iar rapoartele arată pipeline-ul deschis, prognoza ponderată, rata de câștig, zilele medii până la câștig, oportunitățile pe etape și clasamentul pe responsabili.',
          },
          {
            q: 'Se sincronizează cu Google Calendar?',
            a: 'Da. Sarcinile se sincronizează în ambele sensuri cu Google Calendar, așa că un apel înapoi programat în CRM apare în agendă și invers.',
          },
          {
            q: 'Pot agenții să trimită emailuri din CRM?',
            a: 'Da. Fiecare agent conectează o căsuță din Google sau de pe orice server IMAP, răspunde de pe propria adresă, folosește șabloane completate din contact și oportunitate, iar fiecare fir ajunge pe fișa clientului.',
          },
          {
            q: 'Pot actualiza CRM-ul din ChatGPT sau Claude?',
            a: 'Da. Serverul MCP Fineguide conectează ChatGPT, Claude, Cursor și alte aplicații AI la spațiul dumneavoastră de lucru, ca să le puteți cere să adauge un contact, să mute o oportunitate sau să listeze sarcinile, cu propriile permisiuni.',
          },
          {
            q: 'Există un CRM gratuit pentru agenți de vânzări?',
            a: 'Planul gratuit Fineguide acoperă dumneavoastră și un coleg, cu CRM-ul, inboxul comun și 200 de credite pentru răspunsuri AI, fără card. Planurile plătite adaugă colegi și colectarea lead-urilor cu AI.',
          },
        ],
      },
      closing: {
        heading: 'Petreceți după-amiaza vânzând.',
        body: 'Importați contactele pe planul gratuit, stabiliți etapele și puneți un asistent pe site. Sau programați o demonstrație de 30 de minute pe propriul pipeline.',
      },
    },

    ru: {
      meta: {
        title: 'CRM для менеджеров по продажам с ИИ | Fineguide',
        description:
          'CRM для менеджеров по продажам, которая сама вносит данные: ИИ квалифицирует лиды, у каждой сделки есть следующий шаг, а повторные контакты — в календаре.',
      },
      hero: {
        eyebrow: 'CRM для менеджеров по продажам',
        title: 'CRM для менеджеров по продажам,',
        titleAccent: ' которая сама вносит данные.',
        subtitle:
          'CRM для менеджеров по продажам держит лиды, сделки и повторные контакты каждого менеджера в одном месте и требует как можно меньше ручного ввода. В Fineguide ИИ-ассистенты квалифицируют обращения и записывают их в CRM, каждая сделка стоит на доске с суммой и следующим шагом, а повторные контакты попадают в календарь менеджера.',
      },
      definition: {
        heading: 'Что должна уметь CRM для менеджеров по продажам?',
        body:
          'CRM для менеджеров по продажам строится вокруг того, кто продаёт, а не того, кто читает отчёты. Она показывает менеджеру, что делать дальше, держит все разговоры с клиентом на одной странице и требует как можно меньше ручного ввода, ведь CRM, которую менеджеры не заполняют, ничего не даёт и руководителю. Fineguide поручает ввод ИИ: ассистенты в чатах и мессенджерах квалифицируют лид и заполняют поля, письма и ИИ-звонки сохраняются в карточке контакта, а у каждой сделки есть сумма, этап, ответственный и следующая задача, так что прогноз складывается из работы, которую менеджер уже сделал.',
      },
      capabilities: {
        eyebrow: 'Что умеет',
        heading: 'Меньше ввода, больше продаж.',
        body:
          'Каждый экран — это вид одной и той же карточки клиента, поэтому менеджеру не нужно переносить имя, номер или заметку из одного инструмента в другой.',
        items: [
          {
            term: 'Лиды приходят уже квалифицированными',
            desc: 'ИИ-ассистенты на сайте, в WhatsApp, Telegram, Instagram и Messenger задают заданные вами вопросы — о бюджете, потребности и сроках — и сохраняют лид в CRM, отмечая поля, которые заполнили сами. Сбор лидов доступен на платных тарифах.',
          },
          {
            term: 'Сделки на доске или в таблице',
            desc: 'У каждой сделки есть сумма, валюта, вероятность, ожидаемая дата закрытия и ответственный. Отфильтруйте доску по своим сделкам, сохраните вид и поделитесь им с командой, если он пригодится и ей.',
          },
          {
            term: 'Следующие шаги не теряются',
            desc: 'Повторные контакты и перезвоны — это задачи на досках, которые вы называете сами, в таблице или календаре с двусторонней синхронизацией с Google Calendar. Задайте, сколько сделка может стоять на этапе, и доска пометит её как заброшенную, когда срок выйдет.',
          },
          {
            term: 'Все разговоры — в карточке контакта',
            desc: 'Одна страница на клиента: чаты из всех каналов, переписка по почте, расшифровки ИИ-звонков, сделки, задачи, файлы и комментарии команды. В контакте хранятся все его номера телефонов, почта и идентификатор в каждом мессенджере.',
          },
          {
            term: 'Почта с вашего ящика',
            desc: 'Подключите ящик Google или любой ящик по IMAP. Ответы уходят с вашего адреса, шаблоны подставляют данные контакта и сделки, а у каждого менеджера своя подпись.',
          },
          {
            term: 'Звонки продаж с оценкой, как у наставника',
            desc: 'Voice QA расшифровывает записанные звонки и оценивает их по вашим правилам — с цитатами из разговора и советом по каждому правилу, чтобы менеджер видел, что изменить до следующего звонка.',
          },
          {
            term: 'Счета со страницы клиента',
            desc: 'Отправьте разовый счёт или настройте регулярное выставление счетов со страницы компании или контакта. PDF уходит с вашего ящика, вы отмечаете оплату, когда приходят деньги, а виды «Неоплаченные» и «Просроченные» показывают, кто сколько должен.',
          },
          {
            term: 'Ваша CRM из ChatGPT или Claude',
            desc: 'MCP-сервер Fineguide позволяет ChatGPT, Claude или другому ИИ-приложению читать и обновлять CRM за вас — добавить контакт, передвинуть сделку или показать задачи на сегодня — с вашими правами доступа.',
          },
        ],
      },
      audience: {
        eyebrow: 'Для кого',
        heading: 'Для тех, чья работа — закрывать сделки.',
        items: [
          { term: 'Менеджеры по продажам в офисе', desc: 'Обращения с сайта и из мессенджеров уже квалифицированы, а список задач подсказывает, кому звонить дальше.' },
          { term: 'Основатели, которые продают сами', desc: 'Воронка, которая остаётся актуальной без вечера ручного ввода, и прогноз, который считается сам.' },
          { term: 'Небольшие отделы продаж', desc: 'От двух до пятнадцати менеджеров на одной доске, с ответственными, рейтингом и общими видами, начиная с бесплатного тарифа.' },
          { term: 'Агентства и B2B-услуги', desc: 'Компании со своим адресом почты, сделки с дополнительными полями и счета или регулярные счета в той же карточке.' },
        ],
      },
      steps: {
        eyebrow: 'Как начать',
        heading: 'Ваша воронка в Fineguide за один подход.',
        body: 'Перенесите то, что у вас есть, один раз задайте этапы — и пусть ассистенты наполняют доску.',
        items: [
          'Импортируйте контакты из CSV, TSV, XLS или XLSX и сопоставьте столбцы сами.',
          'Задайте этапы сделок с вероятностями и причины, по которым сделки выигрываются или проигрываются.',
          'Подключите почтовый ящик и Google Calendar.',
          'Поставьте ассистента на сайт и в WhatsApp, чтобы он квалифицировал новые обращения в лиды.',
          'Начинайте каждый день с задач и сделок, помеченных как заброшенные.',
        ],
      },
      facts: {
        eyebrow: 'Факты',
        heading: 'В цифрах и названиях.',
        items: [
          { term: 'Сделки', desc: 'Сумма, валюта, вероятность, ожидаемая дата закрытия и ответственный; причины выигрыша и проигрыша из ваших списков; пометка для сделок, которые слишком долго стоят на одном этапе.' },
          { term: 'Отчёты продаж', desc: 'Открытая воронка, взвешенный прогноз, доля выигранных сделок, среднее число дней до выигрыша, сделки по этапам и рейтинг по ответственным.' },
          { term: 'Дополнительные поля', desc: 'Пять видов в контактах, компаниях, сделках и задачах: текст, число, дата, флажок и список для выбора, по всем можно фильтровать.' },
          { term: 'Данные на входе и выходе', desc: 'Импорт из CSV, TSV, XLS или XLSX; выгрузка в CSV; REST API с вашими ключами; вебхуки; MCP-сервер с 335 действиями.' },
          { term: 'Тарифы', desc: 'Бесплатный тариф — для вас и 1 коллеги, 200 кредитов, без карты. Сама CRM кредитов не тратит; их тратят ответы и звонки ИИ. Платные тарифы добавляют коллег и сбор лидов.' },
        ],
      },
      alternatives: {
        eyebrow: 'Сравнение',
        heading: 'Fineguide и CRM, в которых обычно работают менеджеры.',
        body:
          'Менеджеры по продажам чаще всего работают в большом CRM-пакете, в CRM для продаж, построенной вокруг воронки, или в CRM для мессенджеров. Вот чем они отличаются по возможностям — со ссылками на сравнения с источниками.',
        items: [
          {
            term: 'CRM-пакеты: HubSpot',
            desc: 'Широкая CRM со звонками начиная с тарифа Starter и ИИ-агентами для поиска клиентов и ответов на вопросы. Fineguide меньше и ставит ИИ в WhatsApp, Telegram и Instagram и на звонки через вашу телефонию — на любом тарифе.',
            path: '/compare/hubspot',
            label: 'Fineguide и HubSpot',
          },
          {
            term: 'CRM для продаж: Pipedrive',
            desc: 'CRM, построенная вокруг воронки, с ИИ-помощью для менеджеров; звонки идут через приложения из маркетплейса, а не через встроенную телефонию. Ассистенты Fineguide сами отвечают на обращения и квалифицируют их, а ИИ-звонки идут с ваших номеров.',
            path: '/compare/pipedrive',
            label: 'Fineguide и Pipedrive',
          },
          {
            term: 'CRM для мессенджеров: Kommo и amoCRM',
            desc: 'Воронки продаж, которые наполняются из WhatsApp, Instagram и Telegram, с ИИ-агентами, отвечающими на входящие сообщения. Fineguide добавляет ИИ-звонки и оценку звонков в той же карточке.',
            path: '/compare/kommo-amocrm',
            label: 'Fineguide, Kommo и amoCRM',
          },
          {
            term: 'Вся категория рядом',
            desc: 'Fineguide, Bitrix24, HubSpot, Kommo, Odoo, Pipedrive, Salesforce и Zoho CRM — у каждого то, что говорят о нём его собственные страницы.',
            path: '/best/ai-crm',
            label: 'Лучшие CRM с ИИ',
          },
        ],
      },
      related: {
        eyebrow: 'По теме',
        heading: 'Что стоит за воронкой',
        links: [
          { path: '/crm', label: 'CRM с ИИ', desc: 'Контакты, компании, сделки, задачи, дубли и отчёты в одной карточке клиента.' },
          { path: '/chatbot-crm', label: 'CRM с чат-ботом', desc: 'Как переписка становится контактом, лидом и задачей.' },
          { path: '/campaigns', label: 'Кампании', desc: 'ИИ-агенты перезванивают по списку лидов — с часами звонков и повторами.' },
          { path: '/call-scoring', label: 'Voice QA', desc: 'Каждый записанный звонок продаж оценён по вашим правилам.' },
          { path: '/mcp', label: 'MCP-сервер', desc: 'Ваша CRM из ChatGPT, Claude или Cursor, с вашими правами доступа.' },
        ],
      },
      faq: {
        heading: 'CRM для менеджеров по продажам: частые вопросы',
        items: [
          {
            q: 'Какая CRM лучше всего подходит менеджерам по продажам?',
            a: 'Та, которую менеджеры поддерживают в актуальном виде. Крупные команды часто работают в HubSpot или Salesforce, команды с упором на воронку — в Pipedrive. Fineguide подходит небольшим командам, которые продают через чаты, мессенджеры и телефон и хотят, чтобы большую часть ввода делал ИИ.',
          },
          {
            q: 'Как CRM сокращает ручной ввод для менеджеров?',
            a: 'В Fineguide ИИ-ассистенты собирают данные лида в разговоре и записывают их в CRM, сообщения из WhatsApp, Telegram, Instagram и Messenger сами создают контакт, а письма и ИИ-звонки сохраняются в карточке без ручного копирования.',
          },
          {
            q: 'Видит ли менеджер прогноз продаж?',
            a: 'Да. У каждого этапа есть вероятность, а отчёты показывают открытую воронку, взвешенный прогноз, долю выигранных сделок, среднее число дней до выигрыша, сделки по этапам и рейтинг по ответственным.',
          },
          {
            q: 'Есть ли синхронизация с Google Calendar?',
            a: 'Да. Задачи синхронизируются с Google Calendar в обе стороны: перезвон, запланированный в CRM, появляется в календаре, и наоборот.',
          },
          {
            q: 'Можно ли отправлять письма из CRM?',
            a: 'Да. Каждый менеджер подключает ящик Google или любой ящик по IMAP, отвечает со своего адреса, использует шаблоны с данными контакта и сделки, а каждая переписка сохраняется в карточке клиента.',
          },
          {
            q: 'Можно ли обновлять CRM из ChatGPT или Claude?',
            a: 'Да. MCP-сервер Fineguide подключает ChatGPT, Claude, Cursor и другие ИИ-приложения к вашему рабочему пространству: их можно попросить добавить контакт, передвинуть сделку или показать задачи — с вашими правами доступа.',
          },
          {
            q: 'Есть ли бесплатная CRM для менеджеров по продажам?',
            a: 'Бесплатный тариф Fineguide рассчитан на вас и одного коллегу: CRM, общий inbox и 200 кредитов на ответы ИИ, без карты. Платные тарифы добавляют коллег и сбор лидов с помощью ИИ.',
          },
        ],
      },
      closing: {
        heading: 'Потратьте вечер на продажи.',
        body: 'Импортируйте контакты на бесплатном тарифе, задайте этапы и поставьте ассистента на сайт. Или запишитесь на 30-минутную демонстрацию на вашей воронке.',
      },
    },
  },
};

export default solution;
