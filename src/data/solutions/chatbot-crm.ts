import type { Solution } from './types';

const solution: Solution = {
  slug: 'chatbot-crm',
  image: 'channels-phone.jpg',
  imageAlt: {
    en: 'A hand holding a phone with an Instagram feed open, over a wooden table with a cup of coffee',
    ro: 'O mână ține un telefon cu fluxul Instagram deschis, deasupra unei mese din lemn cu o cană de cafea',
    ru: 'Рука держит телефон с открытой лентой Instagram над деревянным столом с чашкой кофе',
  },
  appName: 'Fineguide Chatbot CRM',
  checked: '2026-12-17',
  guide: 'ai-crm',
  reading: ['/blog/session-variables-chat-to-crm-data/', '/blog/fineguide-crm-with-built-in-ai-assistants-for-automated-lead-capture/', '/blog/what-is-an-ai-crm/', '/blog/chatbot-vs-ai-agent/', '/blog/hubspot-kommo-bitrix24-alternative-ai-crm/'],
  sources: [
    'ai-fineguide-landing src/i18n/en.ts crmPage (contacts with several phones and messaging handles, companies with their own email, deals board/table with value, currency, probability, expected close date and owner, tasks on named boards / table / calendar with two-way Google Calendar sync and who created them, duplicates confirmed by a person, reports: open pipeline, weighted forecast, win rate, average days to win, leaderboard; win/loss reasons, stale-deal flag, custom fields text/number/date/checkbox/list; import CSV/TSV/XLS/XLSX, CSV export, REST API, webhooks, external id)',
    'ai-fineguide-landing src/i18n/en.ts assistantsPage (session variables: fields the assistant extracts mid-conversation flow into CRM leads; lead created or merged with an existing contact; fields marked as the AI’s work; HTTP actions from a pasted cURL command and n8n workflows as actions; channels web widget, WhatsApp, Telegram, Instagram, Messenger, Slack, amoCRM/Kommo bridges)',
    'ai-fineguide-landing src/data/solutions/website-ai-chatbot.ts + whatsapp-ai-chatbot.ts (verified 2026-11-25: lead collection on paid plans from Starter; first message on WhatsApp creates a CRM contact; widget interface in 24 languages)',
    'ai-fineguide-landing src/data/solutions/help-desk.ts (verified 2026-11-25: handover when the customer asks for a person in English, Romanian or Russian or a described situation comes up; queue, routing, departments)',
    'ai-fineguide-landing src/data/solutions/omnichannel-chatbot.ts (verified 2026-11-27: analytics satisfaction, sentiment, resolution, intent)',
    'ai-fineguide-project docs/crm-modernization-requirements.md (conversation → CRM auto-capture; lead collection gate on the configured required fields)',
    'ai-fineguide-landing public/llms.txt (Free plan 200 credits, no card; 1 credit per AI reply; CRM, Messages and email use no credits)',
    'ai-fineguide-landing src/data/compare.ts (HubSpot, Pipedrive, Kommo/amoCRM facts, read on vendor pages; linked comparisons carry the sources)',
  ],
  copy: {
    en: {
      meta: {
        title: 'Chatbot CRM: a CRM with a Built-in AI Chatbot | Fineguide',
        description:
          'A chatbot CRM: an AI chatbot answers on your website, WhatsApp, Telegram and Instagram, saves each person as a contact and writes leads, deals and tasks.',
      },
      hero: {
        eyebrow: 'Chatbot CRM',
        title: 'A chatbot CRM:',
        titleAccent: ' the chat answers, the record fills itself.',
        subtitle:
          'A chatbot CRM is a CRM with an AI chatbot built in. In Fineguide the chatbot answers customers on your website, WhatsApp, Telegram, Instagram and Messenger, saves each person as a contact, collects the details you ask for into a lead and hands the conversation to your team in the same CRM.',
      },
      definition: {
        heading: 'What is a chatbot CRM?',
        body:
          'A chatbot CRM joins two tools most small businesses buy separately: a chatbot that talks to customers and a CRM that remembers them. Because both work on one customer record, nothing is copied from a chat window into a spreadsheet. The first message creates the contact, the details the chatbot collects become a lead, and every later chat, email or phone call lands on the same person. Fineguide is built this way: its AI assistants and its CRM of contacts, companies, deals and tasks are one platform, so the salesperson who opens a lead reads the whole conversation that produced it.',
      },
      capabilities: {
        eyebrow: 'What it does',
        heading: 'From the first message to a deal on the board.',
        body:
          'The chatbot does the first part of the job a salesperson or receptionist used to do by hand: it answers, asks the right questions and writes the answers down where the team works.',
        items: [
          {
            term: 'An AI chatbot on your channels',
            desc: 'The same assistant answers in the chat widget on your website, on WhatsApp through the official WhatsApp Business Platform, on Telegram as a bot or your own account, on Instagram, Messenger and Slack, and inside JivoChat, amoCRM and Kommo. It answers from your website, documents and FAQ, and can be limited to only what it has learned.',
          },
          {
            term: 'Every conversation lands on a contact',
            desc: 'Someone who writes from WhatsApp, Telegram, Instagram or Messenger becomes a CRM contact automatically, with that handle stored beside their phone numbers and email. When the same person writes again, the conversation joins that contact, and a phone number or email address already on file links them across channels.',
          },
          {
            term: 'Leads with the fields you choose',
            desc: 'You define what the chatbot should find out: a name, phone or email, and your own fields such as budget, the service wanted or a move-in date. The assistant asks for them in the conversation, as early or as late as you set, and saves a lead in the CRM, with the fields it filled marked as its work.',
          },
          {
            term: 'Deals your team can work',
            desc: 'Leads sit on a deal board or table with value, currency, probability, expected close date and an owner. Stages carry probabilities for the forecast, winning or losing asks for a reason, and a deal left too long in one stage is flagged.',
          },
          {
            term: 'Follow-ups as tasks',
            desc: 'Follow-ups and callbacks go on task boards you name yourself, or into a table or calendar that syncs both ways with Google Calendar. Each task shows whether a person, an assistant or a conversation created it.',
          },
          {
            term: 'Handover to a person',
            desc: 'A chat goes to your team when the customer asks for a person, in English, Romanian or Russian, or when it matches a situation you described in your own words, such as a large order. The assistant stops, and a teammate answers in the same channel with the contact’s history beside the chat.',
          },
          {
            term: 'Actions in your own systems',
            desc: 'During a chat the assistant can call your own systems: an HTTP action built from a pasted cURL command, or an n8n workflow imported as an action, so it can check an order, look up stock or book a slot in your booking tool.',
          },
          {
            term: 'Reports on the chat and the pipeline',
            desc: 'Assistant analytics read satisfaction, sentiment, resolution and intent for each conversation. Sales reports show the open pipeline, a weighted forecast, win rate, average days to win and a leaderboard by owner.',
          },
        ],
      },
      audience: {
        eyebrow: 'Who it is for',
        heading: 'Businesses whose customers start in a chat.',
        items: [
          { term: 'Teams that sell in messengers', desc: 'Enquiries on WhatsApp, Telegram and Instagram qualified by the chatbot and waiting on the board as leads, with the chat attached.' },
          { term: 'Service businesses', desc: 'Clinics, salons, schools and agencies that want every enquiry answered at any hour and every follow-up booked as a task.' },
          { term: 'Real estate agencies', desc: 'Property type, budget and move-in date collected in the chat, so an agent calls back knowing what the person wants.' },
          { term: 'Online stores', desc: 'Product and delivery questions answered from your pages, and buyers who are not ready yet kept as contacts to follow up.' },
          { term: 'Teams already on amoCRM or Kommo', desc: 'The assistant can answer inside amoCRM and Kommo, so a team can add AI before it decides where its CRM should live.' },
        ],
      },
      steps: {
        eyebrow: 'How to start',
        heading: 'A working chatbot CRM in an afternoon.',
        body: 'You set up the chatbot once and the CRM fields once; every channel you add uses both.',
        items: [
          'Create an assistant and give it your website, documents and the questions customers ask most.',
          'Choose the details it should collect, such as name, phone, budget or the service wanted.',
          'Put the chat on your website and connect WhatsApp, Telegram, Instagram or Messenger.',
          'Set your deal stages and decide when a conversation goes to a person.',
          'Work new leads from the deal board, with the full conversation on each contact.',
        ],
      },
      facts: {
        eyebrow: 'Facts',
        heading: 'In numbers and names.',
        items: [
          { term: 'Channels', desc: '8 chat channels (website chat, WhatsApp, Telegram, Instagram, Messenger, Slack, JivoChat, and amoCRM/Kommo), your own email over IMAP and SMTP, and phone calls over SIP.' },
          { term: 'CRM records', desc: 'Contacts, companies, deals and tasks, with custom fields of five kinds: text, number, date, checkbox and a list to pick from.' },
          { term: 'Data in and out', desc: 'Import from CSV, TSV, XLS or XLSX; export contacts to CSV; a REST API with your own keys; webhooks on each message, ticket and collected field.' },
          { term: 'Languages', desc: 'The chatbot answers in the language the customer writes in; the chat widget’s interface comes in 24 languages and AI phone calls in 14.' },
          { term: 'Plans', desc: 'Start on the free plan with 200 credits and no card. Each AI reply is 1 credit; the CRM itself uses none. Lead collection comes with paid plans, from Starter.' },
        ],
      },
      alternatives: {
        eyebrow: 'How it compares',
        heading: 'Fineguide and the usual ways to get a chatbot CRM.',
        body:
          'Most teams end up with one of three set-ups: a large CRM with AI added, a sales CRM with a chat add-on, or a CRM built around messengers. Here is how they differ by capability, with the sourced comparisons linked.',
        items: [
          {
            term: 'Large CRM suites: HubSpot',
            desc: 'HubSpot lists a Customer Agent that answers across chat, email, forms and calling; connecting WhatsApp to its inbox needs a Professional or Enterprise hub. Fineguide puts the chatbot on WhatsApp, Telegram and Instagram on every plan, with the CRM on the same record.',
            path: '/compare/hubspot',
            label: 'Fineguide vs HubSpot',
          },
          {
            term: 'Sales CRMs: Pipedrive',
            desc: 'A pipeline-first CRM with AI features for sales and the LeadBooster add-on for lead capture; its WhatsApp integration is listed as beta. Fineguide’s chatbot answers customers itself and writes the lead.',
            path: '/compare/pipedrive',
            label: 'Fineguide vs Pipedrive',
          },
          {
            term: 'Messenger-first CRMs: Kommo and amoCRM',
            desc: 'Sales pipelines fed by WhatsApp, Instagram and Telegram, with AI agents that reply to incoming messages. Fineguide’s assistants can also work inside them, and take phone calls.',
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
        heading: 'The two halves of a chatbot CRM',
        links: [
          { path: '/crm', label: 'AI CRM', desc: 'Contacts, companies, deals, tasks and sales reports on one customer record.' },
          { path: '/ai-assistants', label: 'AI Assistants', desc: 'What the chatbot knows, how it sounds, what it collects and when it hands over.' },
          { path: '/website-ai-chatbot', label: 'Website AI chatbot', desc: 'The chat on your site: styles, languages, voice and leads.' },
          { path: '/whatsapp-ai-chatbot', label: 'WhatsApp AI chatbot', desc: 'An AI agent on the official WhatsApp Business Platform, saving each person as a contact.' },
          { path: '/omnichannel-chatbot', label: 'Omnichannel AI chatbot', desc: 'One assistant on every channel, one record per customer.' },
          { path: '/guides/what-is-a-conversational-ai-assistant', label: 'What is a conversational AI assistant?', desc: 'How the chatbot half understands and answers, explained plainly.' },
        ],
      },
      faq: {
        heading: 'Chatbot CRMs: common questions',
        items: [
          {
            q: 'What is a chatbot CRM?',
            a: 'A chatbot CRM is a CRM with an AI chatbot built in: the chatbot answers customers, and what it learns in the conversation is saved on the customer’s record as a contact, a lead or a task, without anyone copying it over.',
          },
          {
            q: 'Can a chatbot add leads to my CRM automatically?',
            a: 'Yes. In Fineguide you choose the details the chatbot should collect, such as name, phone, budget or the service wanted; it asks for them in the chat and saves a lead in the CRM. Lead collection comes with paid plans, from Starter.',
          },
          {
            q: 'Which CRM has a built-in AI chatbot for WhatsApp?',
            a: 'Fineguide connects your number through Meta’s official WhatsApp Business Platform. Its AI chatbot answers from your knowledge, saves each person who writes as a CRM contact and hands the chat to your team when needed.',
          },
          {
            q: 'What is the difference between a chatbot CRM and a CRM with a chat plugin?',
            a: 'A chat plugin collects messages; someone still has to read them and update the CRM. In a chatbot CRM the AI answers the customer, collects the details and writes them onto the record itself, and a person steps in only when needed.',
          },
          {
            q: 'Does the chatbot know returning customers?',
            a: 'Yes. When the same person writes again on WhatsApp, Telegram, Instagram or Messenger, the conversation joins their existing contact, so your team sees every earlier chat, email and call in one place.',
          },
          {
            q: 'Can I keep my current CRM?',
            a: 'Yes. A Fineguide assistant can answer inside amoCRM and Kommo, and webhooks, n8n and the REST API can send each lead to another system. Many teams start that way and move the CRM later.',
          },
          {
            q: 'Is there a free chatbot CRM?',
            a: 'Fineguide has a free plan with 200 credits and no card needed, with the chatbot, the CRM and the shared inbox. Each AI reply is 1 credit; the CRM uses no credits. Lead collection and workflows come with paid plans.',
          },
        ],
      },
      closing: {
        heading: 'Let the chat fill your CRM.',
        body: 'Create an assistant on the free plan, put it on your website or WhatsApp, and watch the first contacts arrive. Or book a 30-minute demo on your own enquiries.',
      },
    },

    ro: {
      meta: {
        title: 'CRM cu chatbot: un CRM cu chatbot AI inclus | Fineguide',
        description:
          'CRM cu chatbot: un chatbot AI răspunde pe site, WhatsApp, Telegram și Instagram, salvează fiecare persoană ca și contact și îi scrie lead-urile și sarcinile.',
      },
      hero: {
        eyebrow: 'CRM cu chatbot',
        title: 'Un CRM cu chatbot:',
        titleAccent: ' chatul răspunde, fișa se completează singură.',
        subtitle:
          'Un CRM cu chatbot este un CRM care are un chatbot AI inclus. În Fineguide, chatbotul răspunde clienților pe site, pe WhatsApp, Telegram, Instagram și Messenger, salvează fiecare persoană ca și contact, adună într-un lead datele pe care le cereți și predă conversația echipei dumneavoastră, în același CRM.',
      },
      definition: {
        heading: 'Ce este un CRM cu chatbot?',
        body:
          'Un CRM cu chatbot unește două unelte pe care majoritatea firmelor mici le cumpără separat: un chatbot care vorbește cu clienții și un CRM care îi ține minte. Pentru că amândouă lucrează pe aceeași fișă de client, nimic nu se mai copiază dintr-o fereastră de chat într-un tabel. Primul mesaj creează contactul, datele adunate de chatbot devin un lead, iar fiecare chat, email sau apel ulterior ajunge la aceeași persoană. Fineguide este construit așa: asistenții AI și CRM-ul cu contacte, companii, oportunități și sarcini sunt o singură platformă, astfel încât vânzătorul care deschide un lead citește toată conversația din care a pornit.',
      },
      capabilities: {
        eyebrow: 'Ce face',
        heading: 'De la primul mesaj la o oportunitate pe tablă.',
        body:
          'Chatbotul face prima parte din munca pe care un vânzător sau o recepționeră o făcea de mână: răspunde, pune întrebările potrivite și notează răspunsurile acolo unde lucrează echipa.',
        items: [
          {
            term: 'Un chatbot AI pe canalele dumneavoastră',
            desc: 'Același asistent răspunde în widgetul de chat de pe site, pe WhatsApp prin platforma oficială WhatsApp Business, pe Telegram ca bot sau ca propriul cont, pe Instagram, Messenger și Slack, plus în JivoChat, amoCRM și Kommo. Răspunde din site-ul, documentele și întrebările frecvente pe care i le dați și poate fi limitat doar la ce a învățat.',
          },
          {
            term: 'Fiecare conversație ajunge pe un contact',
            desc: 'Cine scrie de pe WhatsApp, Telegram, Instagram sau Messenger devine automat contact în CRM, iar identificatorul de pe acel canal se păstrează lângă telefoane și email. Când aceeași persoană scrie din nou, conversația ajunge la același contact, iar un număr de telefon sau o adresă de email deja salvate o leagă și de celelalte canale.',
          },
          {
            term: 'Lead-uri cu câmpurile alese de dumneavoastră',
            desc: 'Stabiliți ce trebuie să afle chatbotul: un nume, un telefon sau un email și câmpurile proprii, cum ar fi bugetul, serviciul dorit sau data mutării. Asistentul le cere în conversație, cât de devreme sau de târziu setați, și salvează un lead în CRM, cu câmpurile completate de el marcate ca atare.',
          },
          {
            term: 'Oportunități pe care echipa le poate lucra',
            desc: 'Lead-urile stau pe o tablă sau într-un tabel de oportunități, cu valoare, monedă, probabilitate, dată estimată de închidere și responsabil. Etapele au probabilități pentru prognoză, câștigarea sau pierderea cere un motiv, iar o oportunitate lăsată prea mult într-o etapă este semnalată.',
          },
          {
            term: 'Revenirile, ca sarcini',
            desc: 'Revenirile și apelurile înapoi ajung pe table de sarcini pe care le numiți singur, într-un tabel sau într-un calendar sincronizat în ambele sensuri cu Google Calendar. Fiecare sarcină arată dacă a creat-o un om, un asistent sau o conversație.',
          },
          {
            term: 'Predare către un om',
            desc: 'Chatul ajunge la echipă când clientul cere un om, în română, rusă sau engleză, ori când se potrivește cu o situație descrisă de dumneavoastră, cum ar fi o comandă mare. Asistentul se oprește, iar un coleg răspunde pe același canal, cu istoricul contactului lângă chat.',
          },
          {
            term: 'Acțiuni în sistemele dumneavoastră',
            desc: 'În timpul chatului, asistentul poate apela sistemele dumneavoastră: o acțiune HTTP construită dintr-o comandă cURL lipită sau un workflow n8n importat ca acțiune, ca să verifice o comandă, stocul sau să rezerve o oră în unealta de programări.',
          },
          {
            term: 'Rapoarte despre chat și pipeline',
            desc: 'Analizele asistentului arată satisfacția, sentimentul, rezolvarea și intenția pentru fiecare conversație. Rapoartele de vânzări arată pipeline-ul deschis, prognoza ponderată, rata de câștig, numărul mediu de zile până la câștig și clasamentul pe responsabili.',
          },
        ],
      },
      audience: {
        eyebrow: 'Pentru cine este',
        heading: 'Firmele ai căror clienți încep într-un chat.',
        items: [
          { term: 'Echipe care vând prin mesagerie', desc: 'Solicitările de pe WhatsApp, Telegram și Instagram sunt calificate de chatbot și așteaptă pe tablă ca lead-uri, cu chatul atașat.' },
          { term: 'Firme de servicii', desc: 'Clinici, saloane, școli și agenții care vor ca fiecare solicitare să primească răspuns la orice oră și fiecare revenire să fie o sarcină.' },
          { term: 'Agenții imobiliare', desc: 'Tipul proprietății, bugetul și data mutării sunt adunate în chat, așa că agentul sună înapoi știind ce caută persoana.' },
          { term: 'Magazine online', desc: 'Întrebările despre produse și livrare primesc răspuns din paginile dumneavoastră, iar cumpărătorii care nu sunt încă gata rămân contacte de urmărit.' },
          { term: 'Echipe care lucrează deja în amoCRM sau Kommo', desc: 'Asistentul poate răspunde direct în amoCRM și Kommo, așa că echipa poate adăuga AI înainte să decidă unde va sta CRM-ul.' },
        ],
      },
      steps: {
        eyebrow: 'Cum începeți',
        heading: 'Un CRM cu chatbot funcțional într-o după-amiază.',
        body: 'Configurați chatbotul o dată și câmpurile din CRM o dată; fiecare canal pe care îl adăugați le folosește pe amândouă.',
        items: [
          'Creați un asistent și dați-i site-ul, documentele și întrebările pe care clienții le pun cel mai des.',
          'Alegeți datele pe care trebuie să le adune, cum ar fi numele, telefonul, bugetul sau serviciul dorit.',
          'Puneți chatul pe site și conectați WhatsApp, Telegram, Instagram sau Messenger.',
          'Stabiliți etapele oportunităților și decideți când o conversație ajunge la un om.',
          'Lucrați lead-urile noi de pe tabla de oportunități, cu toată conversația pe fiecare contact.',
        ],
      },
      facts: {
        eyebrow: 'Date',
        heading: 'În cifre și nume.',
        items: [
          { term: 'Canale', desc: '8 canale de chat (chat pe site, WhatsApp, Telegram, Instagram, Messenger, Slack, JivoChat și amoCRM/Kommo), emailul dumneavoastră prin IMAP și SMTP și apeluri telefonice prin SIP.' },
          { term: 'Înregistrări în CRM', desc: 'Contacte, companii, oportunități și sarcini, cu câmpuri personalizate de cinci feluri: text, număr, dată, bifă și listă de opțiuni.' },
          { term: 'Date care intră și ies', desc: 'Import din CSV, TSV, XLS sau XLSX; export de contacte în CSV; un API REST cu cheile dumneavoastră; webhook-uri la fiecare mesaj, tichet și câmp colectat.' },
          { term: 'Limbi', desc: 'Chatbotul răspunde în limba în care scrie clientul; interfața widgetului de chat există în 24 de limbi, iar apelurile AI în 14.' },
          { term: 'Planuri', desc: 'Începeți pe planul gratuit cu 200 de credite, fără card. Fiecare răspuns AI costă 1 credit; CRM-ul în sine nu consumă credite. Colectarea lead-urilor vine cu planurile plătite, de la Starter.' },
        ],
      },
      alternatives: {
        eyebrow: 'Cum se compară',
        heading: 'Fineguide și căile obișnuite spre un CRM cu chatbot.',
        body:
          'Majoritatea echipelor ajung la una dintre trei variante: un CRM mare cu AI adăugat, un CRM de vânzări cu un add-on de chat sau un CRM construit în jurul mesageriei. Iată cum diferă, după funcții, cu link spre comparațiile cu surse.',
        items: [
          {
            term: 'Suite CRM mari: HubSpot',
            desc: 'HubSpot listează un Customer Agent care răspunde pe chat, email, formulare și apeluri; conectarea WhatsApp la inboxul său cere un hub Professional sau Enterprise. Fineguide pune chatbotul pe WhatsApp, Telegram și Instagram pe orice plan, cu CRM-ul pe aceeași fișă.',
            path: '/compare/hubspot',
            label: 'Fineguide vs HubSpot',
          },
          {
            term: 'CRM-uri de vânzări: Pipedrive',
            desc: 'Un CRM construit în jurul pipeline-ului, cu funcții AI pentru vânzări și add-on-ul LeadBooster pentru captarea lead-urilor; integrarea cu WhatsApp este listată ca beta. Chatbotul Fineguide răspunde singur clienților și scrie lead-ul.',
            path: '/compare/pipedrive',
            label: 'Fineguide vs Pipedrive',
          },
          {
            term: 'CRM-uri pentru mesagerie: Kommo și amoCRM',
            desc: 'Pipeline-uri de vânzări alimentate din WhatsApp, Instagram și Telegram, cu agenți AI care răspund la mesajele primite. Asistenții Fineguide pot lucra și în interiorul lor, și preiau apeluri.',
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
        heading: 'Cele două jumătăți ale unui CRM cu chatbot',
        links: [
          { path: '/crm', label: 'CRM cu AI', desc: 'Contacte, companii, oportunități, sarcini și rapoarte de vânzări pe o singură fișă de client.' },
          { path: '/ai-assistants', label: 'Asistenți AI', desc: 'Ce știe chatbotul, cum sună, ce colectează și când predă conversația.' },
          { path: '/website-ai-chatbot', label: 'Chatbot AI pentru site', desc: 'Chatul de pe site: stiluri, limbi, voce și lead-uri.' },
          { path: '/whatsapp-ai-chatbot', label: 'Chatbot AI pentru WhatsApp', desc: 'Un agent AI pe platforma oficială WhatsApp Business, care salvează fiecare persoană ca și contact.' },
          { path: '/omnichannel-chatbot', label: 'Chatbot AI omnicanal', desc: 'Un singur asistent pe fiecare canal, o singură fișă pentru fiecare client.' },
        ],
      },
      faq: {
        heading: 'CRM cu chatbot: întrebări frecvente',
        items: [
          {
            q: 'Ce este un CRM cu chatbot?',
            a: 'Un CRM cu chatbot este un CRM care are un chatbot AI inclus: chatbotul răspunde clienților, iar ce află în conversație se salvează pe fișa clientului ca și contact, lead sau sarcină, fără ca cineva să copieze manual.',
          },
          {
            q: 'Poate un chatbot să adauge automat lead-uri în CRM?',
            a: 'Da. În Fineguide alegeți datele pe care trebuie să le adune chatbotul, cum ar fi numele, telefonul, bugetul sau serviciul dorit; el le cere în chat și salvează un lead în CRM. Colectarea lead-urilor vine cu planurile plătite, de la Starter.',
          },
          {
            q: 'Ce CRM are un chatbot AI inclus pentru WhatsApp?',
            a: 'Fineguide conectează numărul dumneavoastră prin platforma oficială WhatsApp Business de la Meta. Chatbotul AI răspunde din cunoștințele dumneavoastră, salvează fiecare persoană care scrie ca și contact în CRM și predă chatul echipei când e nevoie.',
          },
          {
            q: 'Care este diferența dintre un CRM cu chatbot și un CRM cu un plugin de chat?',
            a: 'Un plugin de chat adună mesajele; cineva tot trebuie să le citească și să actualizeze CRM-ul. Într-un CRM cu chatbot, AI-ul răspunde clientului, adună datele și le scrie singur pe fișă, iar un om intervine doar când e nevoie.',
          },
          {
            q: 'Recunoaște chatbotul clienții care revin?',
            a: 'Da. Când aceeași persoană scrie din nou pe WhatsApp, Telegram, Instagram sau Messenger, conversația ajunge la contactul existent, așa că echipa vede într-un singur loc toate chaturile, emailurile și apelurile anterioare.',
          },
          {
            q: 'Pot păstra CRM-ul pe care îl am acum?',
            a: 'Da. Un asistent Fineguide poate răspunde direct în amoCRM și Kommo, iar webhook-urile, n8n și API-ul REST pot trimite fiecare lead în alt sistem. Multe echipe încep așa și mută CRM-ul mai târziu.',
          },
          {
            q: 'Există un CRM cu chatbot gratuit?',
            a: 'Fineguide are un plan gratuit cu 200 de credite, fără card, cu chatbotul, CRM-ul și inboxul comun. Fiecare răspuns AI costă 1 credit; CRM-ul nu consumă credite. Colectarea lead-urilor și workflow-urile vin cu planurile plătite.',
          },
        ],
      },
      closing: {
        heading: 'Lăsați chatul să vă completeze CRM-ul.',
        body: 'Creați un asistent pe planul gratuit, puneți-l pe site sau pe WhatsApp și urmăriți cum sosesc primele contacte. Sau programați o demonstrație de 30 de minute pe solicitările dumneavoastră.',
      },
    },

    ru: {
      meta: {
        title: 'CRM с чат-ботом: CRM со встроенным ИИ-ботом | Fineguide',
        description:
          'CRM с чат-ботом: ИИ-бот отвечает на сайте, в WhatsApp, Telegram и Instagram, сохраняет каждого человека как контакт и записывает лиды, сделки и задачи.',
      },
      hero: {
        eyebrow: 'CRM с чат-ботом',
        title: 'CRM с чат-ботом:',
        titleAccent: ' чат отвечает, карточка заполняется сама.',
        subtitle:
          'CRM с чат-ботом — это CRM, в которую встроен ИИ-чат-бот. В Fineguide бот отвечает клиентам на сайте, в WhatsApp, Telegram, Instagram и Messenger, сохраняет каждого человека как контакт, собирает в лид нужные вам данные и передаёт разговор вашей команде — в той же CRM.',
      },
      definition: {
        heading: 'Что такое CRM с чат-ботом?',
        body:
          'CRM с чат-ботом объединяет два инструмента, которые малый бизнес обычно покупает по отдельности: чат-бот, который разговаривает с клиентами, и CRM, которая их помнит. Поскольку оба работают с одной карточкой клиента, ничего не приходится копировать из окна чата в таблицу. Первое сообщение создаёт контакт, данные, собранные ботом, становятся лидом, а каждый следующий чат, письмо или звонок попадает к тому же человеку. Fineguide устроен именно так: ИИ-ассистенты и CRM с контактами, компаниями, сделками и задачами — одна платформа, поэтому менеджер, открывший лид, видит весь разговор, из которого он появился.',
      },
      capabilities: {
        eyebrow: 'Что умеет',
        heading: 'От первого сообщения до сделки на доске.',
        body:
          'Чат-бот берёт на себя первую часть работы, которую раньше вручную делал менеджер или администратор: отвечает, задаёт нужные вопросы и записывает ответы туда, где работает команда.',
        items: [
          {
            term: 'ИИ-чат-бот в ваших каналах',
            desc: 'Один и тот же ассистент отвечает в чат-виджете на сайте, в WhatsApp через официальную платформу WhatsApp Business, в Telegram — как бот или ваш собственный аккаунт, в Instagram, Messenger и Slack, а также внутри JivoChat, amoCRM и Kommo. Он отвечает по вашему сайту, документам и частым вопросам и может отвечать только по тому, чему его научили.',
          },
          {
            term: 'Каждый диалог — в карточке контакта',
            desc: 'Тот, кто пишет из WhatsApp, Telegram, Instagram или Messenger, автоматически становится контактом в CRM, а его идентификатор в этом канале хранится рядом с телефонами и почтой. Когда человек пишет снова, диалог попадает к тому же контакту, а уже сохранённые номер телефона или адрес почты связывают его и с другими каналами.',
          },
          {
            term: 'Лиды с нужными вам полями',
            desc: 'Вы решаете, что бот должен узнать: имя, телефон или почту и ваши собственные поля — бюджет, нужную услугу или дату переезда. Ассистент спрашивает о них в разговоре — так рано или поздно, как вы настроите, — и сохраняет лид в CRM, отмечая поля, которые заполнил он сам.',
          },
          {
            term: 'Сделки, с которыми работает команда',
            desc: 'Лиды попадают на доску или в таблицу сделок с суммой, валютой, вероятностью, ожидаемой датой закрытия и ответственным. У этапов есть вероятности для прогноза, при выигрыше или проигрыше указывается причина, а сделка, которая слишком долго стоит на одном этапе, помечается.',
          },
          {
            term: 'Повторные контакты — задачами',
            desc: 'Повторные контакты и перезвоны попадают на доски задач, которые вы называете сами, в таблицу или календарь с двусторонней синхронизацией с Google Calendar. По каждой задаче видно, кто её создал: человек, ассистент или диалог.',
          },
          {
            term: 'Передача человеку',
            desc: 'Чат уходит к команде, когда клиент просит человека — по-русски, по-румынски или по-английски — или когда разговор подходит под описанную вами ситуацию, например крупный заказ. Ассистент замолкает, а сотрудник отвечает в том же канале, видя историю контакта рядом с чатом.',
          },
          {
            term: 'Действия в ваших системах',
            desc: 'Во время чата ассистент может обращаться к вашим системам: HTTP-действие из вставленной команды cURL или сценарий n8n, импортированный как действие, — чтобы проверить заказ, наличие на складе или записать на время в вашей системе бронирования.',
          },
          {
            term: 'Отчёты по чатам и воронке',
            desc: 'Аналитика ассистента показывает удовлетворённость, тональность, решённость и намерение по каждому диалогу. Отчёты продаж показывают открытую воронку, взвешенный прогноз, долю выигранных сделок, среднее число дней до выигрыша и рейтинг по ответственным.',
          },
        ],
      },
      audience: {
        eyebrow: 'Для кого',
        heading: 'Для бизнеса, где клиент начинает с чата.',
        items: [
          { term: 'Команды, которые продают в мессенджерах', desc: 'Обращения из WhatsApp, Telegram и Instagram квалифицирует бот, и они ждут на доске лидами — вместе с перепиской.' },
          { term: 'Сервисный бизнес', desc: 'Клиники, салоны, школы и агентства, которым важно, чтобы на каждое обращение ответили в любое время, а каждый повторный контакт стал задачей.' },
          { term: 'Агентства недвижимости', desc: 'Тип объекта, бюджет и дата переезда собираются в чате, и агент перезванивает, уже зная, что нужно человеку.' },
          { term: 'Интернет-магазины', desc: 'Вопросы о товарах и доставке получают ответ по вашим страницам, а покупатели, которые ещё не готовы, остаются контактами для повторной связи.' },
          { term: 'Команды, которые уже работают в amoCRM или Kommo', desc: 'Ассистент может отвечать прямо внутри amoCRM и Kommo, поэтому команда может добавить ИИ ещё до того, как решит, где будет жить её CRM.' },
        ],
      },
      steps: {
        eyebrow: 'Как начать',
        heading: 'Рабочая CRM с чат-ботом за полдня.',
        body: 'Бота вы настраиваете один раз, поля CRM — тоже один раз; каждый новый канал использует и то и другое.',
        items: [
          'Создайте ассистента и дайте ему ваш сайт, документы и вопросы, которые клиенты задают чаще всего.',
          'Выберите данные, которые он должен собирать: имя, телефон, бюджет или нужную услугу.',
          'Поставьте чат на сайт и подключите WhatsApp, Telegram, Instagram или Messenger.',
          'Задайте этапы сделок и решите, когда диалог переходит к человеку.',
          'Работайте с новыми лидами на доске сделок — с полной перепиской в каждой карточке.',
        ],
      },
      facts: {
        eyebrow: 'Факты',
        heading: 'В цифрах и названиях.',
        items: [
          { term: 'Каналы', desc: '8 чат-каналов (чат на сайте, WhatsApp, Telegram, Instagram, Messenger, Slack, JivoChat и amoCRM/Kommo), ваша почта по IMAP и SMTP и звонки через SIP.' },
          { term: 'Записи CRM', desc: 'Контакты, компании, сделки и задачи с дополнительными полями пяти видов: текст, число, дата, флажок и список для выбора.' },
          { term: 'Данные на входе и выходе', desc: 'Импорт из CSV, TSV, XLS или XLSX; выгрузка контактов в CSV; REST API с вашими ключами; вебхуки на каждое сообщение, тикет и собранное поле.' },
          { term: 'Языки', desc: 'Бот отвечает на языке, на котором пишет клиент; интерфейс чат-виджета есть на 24 языках, ИИ-звонки — на 14.' },
          { term: 'Тарифы', desc: 'Начните с бесплатного тарифа: 200 кредитов, без карты. Каждый ответ ИИ — 1 кредит; сама CRM кредитов не тратит. Сбор лидов доступен на платных тарифах, начиная со Starter.' },
        ],
      },
      alternatives: {
        eyebrow: 'Сравнение',
        heading: 'Fineguide и обычные пути к CRM с чат-ботом.',
        body:
          'Большинство команд приходит к одному из трёх вариантов: большая CRM с добавленным ИИ, CRM для продаж с чат-дополнением или CRM, построенная вокруг мессенджеров. Вот чем они отличаются по возможностям — со ссылками на сравнения с источниками.',
        items: [
          {
            term: 'Крупные CRM-пакеты: HubSpot',
            desc: 'HubSpot указывает Customer Agent, который отвечает в чате, почте, формах и звонках; для подключения WhatsApp к его inbox нужен хаб уровня Professional или Enterprise. Fineguide ставит бота в WhatsApp, Telegram и Instagram на любом тарифе, с CRM в той же карточке.',
            path: '/compare/hubspot',
            label: 'Fineguide и HubSpot',
          },
          {
            term: 'CRM для продаж: Pipedrive',
            desc: 'CRM, построенная вокруг воронки, с ИИ-функциями для продаж и дополнением LeadBooster для сбора лидов; интеграция с WhatsApp указана как бета. Бот Fineguide сам отвечает клиентам и записывает лид.',
            path: '/compare/pipedrive',
            label: 'Fineguide и Pipedrive',
          },
          {
            term: 'CRM для мессенджеров: Kommo и amoCRM',
            desc: 'Воронки продаж, которые наполняются из WhatsApp, Instagram и Telegram, с ИИ-агентами, отвечающими на входящие сообщения. Ассистенты Fineguide могут работать и внутри них, а также принимать звонки.',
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
        heading: 'Две половины CRM с чат-ботом',
        links: [
          { path: '/crm', label: 'CRM с ИИ', desc: 'Контакты, компании, сделки, задачи и отчёты продаж в одной карточке клиента.' },
          { path: '/ai-assistants', label: 'ИИ-ассистенты', desc: 'Что знает бот, как он звучит, что собирает и когда передаёт разговор.' },
          { path: '/website-ai-chatbot', label: 'ИИ чат-бот для сайта', desc: 'Чат на вашем сайте: стили, языки, голос и лиды.' },
          { path: '/whatsapp-ai-chatbot', label: 'ИИ чат-бот для WhatsApp', desc: 'ИИ-агент на официальной платформе WhatsApp Business, который сохраняет каждого человека как контакт.' },
          { path: '/omnichannel-chatbot', label: 'Омниканальный ИИ-чат-бот', desc: 'Один ассистент во всех каналах, одна карточка на клиента.' },
        ],
      },
      faq: {
        heading: 'CRM с чат-ботом: частые вопросы',
        items: [
          {
            q: 'Что такое CRM с чат-ботом?',
            a: 'CRM с чат-ботом — это CRM со встроенным ИИ-ботом: бот отвечает клиентам, а то, что он узнал в разговоре, сохраняется в карточке клиента как контакт, лид или задача — без ручного копирования.',
          },
          {
            q: 'Может ли чат-бот сам добавлять лиды в CRM?',
            a: 'Да. В Fineguide вы выбираете данные, которые должен собрать бот: имя, телефон, бюджет или нужную услугу; он спрашивает о них в чате и сохраняет лид в CRM. Сбор лидов доступен на платных тарифах, начиная со Starter.',
          },
          {
            q: 'В какой CRM есть встроенный ИИ-бот для WhatsApp?',
            a: 'Fineguide подключает ваш номер через официальную платформу WhatsApp Business от Meta. ИИ-бот отвечает по вашим материалам, сохраняет каждого, кто пишет, как контакт в CRM и при необходимости передаёт чат команде.',
          },
          {
            q: 'Чем CRM с чат-ботом отличается от CRM с плагином чата?',
            a: 'Плагин чата собирает сообщения, но кто-то всё равно должен их прочитать и обновить CRM. В CRM с чат-ботом ИИ отвечает клиенту, собирает данные и сам записывает их в карточку, а человек подключается только когда нужно.',
          },
          {
            q: 'Узнаёт ли бот вернувшихся клиентов?',
            a: 'Да. Когда тот же человек снова пишет в WhatsApp, Telegram, Instagram или Messenger, диалог попадает к его существующему контакту, и команда видит все прежние чаты, письма и звонки в одном месте.',
          },
          {
            q: 'Можно оставить нашу текущую CRM?',
            a: 'Да. Ассистент Fineguide может отвечать прямо внутри amoCRM и Kommo, а вебхуки, n8n и REST API могут передавать каждый лид в другую систему. Многие команды начинают так, а CRM переносят позже.',
          },
          {
            q: 'Есть ли бесплатная CRM с чат-ботом?',
            a: 'У Fineguide есть бесплатный тариф: 200 кредитов без карты, с ботом, CRM и общим inbox. Каждый ответ ИИ — 1 кредит; CRM кредитов не тратит. Сбор лидов и сценарии доступны на платных тарифах.',
          },
        ],
      },
      closing: {
        heading: 'Пусть чат заполняет вашу CRM.',
        body: 'Создайте ассистента на бесплатном тарифе, поставьте его на сайт или в WhatsApp и посмотрите, как приходят первые контакты. Или запишитесь на 30-минутную демонстрацию на ваших обращениях.',
      },
    },
  },
};

export default solution;
