import type { Solution } from './types';

const solution: Solution = {
  slug: 'cloud-contact-center',
  image: 'team-collab.jpg',
  imageAlt: {
    en: 'A small support team at a shared table in a bright office, two colleagues talking while another works on a laptop',
    ro: 'O echipă mică de suport la o masă comună, într-un birou luminos: doi colegi discută, iar un altul lucrează la laptop',
    ru: 'Небольшая команда поддержки за общим столом в светлом офисе: двое коллег разговаривают, третий работает за ноутбуком',
  },
  appName: 'Fineguide Cloud Contact Center',
  checked: '2026-12-17',
  guide: 'call-center-software',
  reading: ['/blog/call-center-automation-with-ai/', '/blog/connect-ai-voice-agent-sip-pbx/', '/blog/omnichannel-team-inbox/', '/blog/human-handoff-ai-to-live-agent/', '/blog/ai-call-center-software/', '/blog/five9-talkdesk-callminer-alternative/'],
  sources: [
    'ai-fineguide-landing src/data/solutions/call-center.ts (verified 2026-11-25: carrier or PBX over a standard SIP account or trunk, UDP/TCP/TLS, numbers stay with the carrier, one number rings one assistant; 14 call languages; greeting by first name from CRM contacts; answering hours: ring out / forward / message that takes a callback request; transfer to the team number any time or only in team hours; callback requests as CRM tasks; transcripts in the conversation history; campaigns outreach / survey / promotion, CSV / contacts / tags, calling hours per weekday, retries, test call; Voice QA from upload, API, connected PBX or the Android app, 30 report languages; 10 credits per answered AI minute)',
    'ai-fineguide-landing src/data/solutions/help-desk.ts (verified 2026-11-25: shared queue or auto-assign, Balanced / Round-robin, cap per operator, queue SLA, departments with assistants and operators, business-hours message, collision detection, saved replies; reports conversations, escalation rate, median first response, median resolution per operator over 7/30/90 days)',
    'ai-fineguide-landing src/data/pseo/guides/route-chats-to-departments.json (operators eligible only when online and inside their Working Hours; queue SLA flags long waits red)',
    'ai-fineguide-landing src/i18n/en.ts voiceAiPage comment + scripts/verify-claims.mjs (NOT claimed: voicemail detection, recordings or summaries of AI calls, warm transfer, routing calls to teams, click-to-call)',
    'ai-fineguide-landing public/llms.txt (seats: Free you + 1, Starter you + 3, Business you + 5, Premium you + 10; on-premise deployment by contract; CRM, Messages and email use no credits; 1 credit per AI reply)',
    'ai-fineguide-landing src/data/compare-pages/aircall-talkdesk.ts, five9.ts (competitor facts read on vendor pages; the linked comparisons carry the sources)',
  ],
  copy: {
    en: {
      meta: {
        title: 'Cloud Contact Center Software for Small Teams | Fineguide',
        description:
          'A cloud contact center for small teams: AI agents answer calls on your own numbers and chats on every channel, then hand over to your team in one shared inbox.',
      },
      hero: {
        eyebrow: 'Cloud contact center',
        title: 'A cloud contact center',
        titleAccent: ' sized for a small team.',
        subtitle:
          'A cloud contact center runs a team’s customer calls, chats and email from software in the cloud instead of equipment in the office. Fineguide gives a small team one: AI agents answer calls on your own numbers and chats on every channel, and your people take over from one shared inbox.',
      },
      definition: {
        heading: 'What is a cloud contact center?',
        body:
          'A cloud contact center is contact center software that runs on the provider’s servers and is used in a browser. It receives customer conversations on the phone, chat, messaging apps and email, sends each one to a bot or an agent, and reports on how fast and how well they are handled. Nothing is installed on site, so a team can start in days and add people or channels as it grows. Fineguide is a cloud contact center built around AI agents: they take the first conversation on every channel, including calls on the numbers you already have, connected over SIP, and hand over to your team in one shared inbox with the customer’s record beside it.',
      },
      capabilities: {
        eyebrow: 'What it does',
        heading: 'The contact center parts a small team actually uses.',
        body:
          'Large contact center suites are built for hundreds of seats. A small team needs the same few things done well: every call and message answered, the right person on the hard ones, and a record of what happened.',
        items: [
          {
            term: 'Calls on the numbers you have',
            desc: 'Connect your carrier or office PBX with a standard SIP account or SIP trunk, over UDP, TCP or TLS, and add each line as a channel. Each number rings the AI assistant you give it to, and your numbers and carrier minutes stay with your carrier.',
          },
          {
            term: 'AI agents on the phone',
            desc: 'Assistants answer inbound calls in 14 languages and greet callers saved in your contacts by their first name. Outside your answering hours a call can ring out, be forwarded, or hear a message that takes a callback request. A caller who asks for a person is put through to your team number.',
          },
          {
            term: 'Chat and email in one inbox',
            desc: 'The website chat, WhatsApp, Telegram, Instagram, Messenger and Slack, and your own mailboxes over IMAP and SMTP, arrive in one team inbox. The AI answers chats first from your knowledge and hands the conversation to a person when the customer asks or one of your rules says so.',
          },
          {
            term: 'Routing like a contact center',
            desc: 'Handed-over conversations wait in a queue for an agent to accept, or go straight to an available agent, by lowest load or in turn. Set a cap on conversations per agent and a target wait that turns long waits red; only agents who are online and inside their working hours are picked.',
          },
          {
            term: 'Departments and business hours',
            desc: 'Give each department its own assistants and agents, so sales chats reach sales and support chats reach support, and send an out-of-hours message after the hand-over notice when nobody is on shift.',
          },
          {
            term: 'Outbound campaigns',
            desc: 'AI agents call lists for outreach, surveys and promotions, from a CSV, CRM contacts or tags, with calling hours for each day of the week, retries on no answer or busy, and a test call to your own number first.',
          },
          {
            term: 'One customer record behind it all',
            desc: 'Chats, emails and AI calls sit on one CRM contact. Callback requests land on your task board with the caller’s number and what they need, and every AI call is kept as a transcript in the conversation history.',
          },
          {
            term: 'Quality review of recorded calls',
            desc: 'Voice QA transcribes the recordings you upload, post through the API or receive from a connected PBX or the Fineguide call-recording app for Android, and scores them against each department’s rules, with quotes from the call and dashboards by department, agent and rule.',
          },
        ],
      },
      audience: {
        eyebrow: 'Who it is for',
        heading: 'Teams of two to twenty answering customers.',
        items: [
          { term: 'Small support teams', desc: 'Calls, chats and email in one place, the AI taking the routine questions and a queue for the rest.' },
          { term: 'Service businesses with a front desk', desc: 'Clinics, salons, schools and agencies whose phone rings while everyone is busy: the AI answers, books the callback and passes on the urgent ones.' },
          { term: 'Sales teams that call back', desc: 'Website and WhatsApp enquiries qualified by the AI, callback requests as tasks, and campaigns that call leads back.' },
          { term: 'Teams moving off a shared phone and inbox', desc: 'A first contact center without new phone numbers or hardware, priced by use, starting on the free plan.' },
        ],
      },
      steps: {
        eyebrow: 'How to start',
        heading: 'From a shared inbox to a contact center in a week.',
        body: 'Start with the channels that bring the most conversations; each one you add uses the same assistants, routing and customer record.',
        items: [
          'Teach an assistant from your website, documents and the questions customers ask most.',
          'Put the chat on your website and connect WhatsApp and your support mailbox.',
          'Connect your phone lines over SIP and give each number an assistant, with hours, transfer and callbacks.',
          'Create departments, invite your agents and choose a queue or automatic assignment, with a cap per agent and a target wait.',
          'Follow the reports, and send recorded calls to Voice QA to score them.',
        ],
      },
      facts: {
        eyebrow: 'Facts',
        heading: 'In numbers and names.',
        items: [
          { term: 'Channels', desc: 'Phone calls over SIP, 8 chat channels (website chat, WhatsApp, Telegram, Instagram, Messenger, Slack, JivoChat, and amoCRM/Kommo) and your own email over IMAP and SMTP.' },
          { term: 'Languages', desc: 'AI calls in 14 languages; the chat widget’s interface in 24; Voice QA reports in 30.' },
          { term: 'Routing', desc: 'A shared queue or automatic assignment, balanced by load or round-robin, with a cap per agent, a queue target time, departments and business hours.' },
          { term: 'Team reports', desc: 'Conversations, escalation rate, median first response and median resolution, per agent, over 7, 30 or 90 days; satisfaction, sentiment, resolution and intent per conversation.' },
          { term: 'Seats', desc: 'From you and 1 teammate on the free plan to you and 10 on Premium, then extra seats per person. On-premise deployment on your own servers is available by contract.' },
          { term: 'Credits', desc: 'An AI chat reply is 1 credit and an AI call 10 credits per answered minute; the inbox, routing, CRM and email use none. The free plan starts with 200 credits and no card.' },
        ],
      },
      alternatives: {
        eyebrow: 'How it compares',
        heading: 'Fineguide and the usual cloud contact centers.',
        body:
          'Teams usually choose between a cloud phone system, a full contact center suite and a help desk with voice. Here is how they differ by capability, with the sourced comparisons linked.',
        items: [
          {
            term: 'Cloud phone systems: Aircall',
            desc: 'A cloud business phone system with numbers in more than 100 countries, IVR, queues, a power dialer and AI voice agents. Fineguide works the other way round: it keeps the phone system you have and adds AI agents, a team inbox and a CRM on top.',
            path: '/compare/aircall-talkdesk',
            label: 'Fineguide vs Aircall and Talkdesk',
          },
          {
            term: 'Contact center suites: Talkdesk and Five9',
            desc: 'Full cloud contact centers with their own numbers, routing, dialers, workforce and quality management, and AI agents in many languages. They suit large operations; Fineguide suits small teams that want AI agents and a shared inbox without moving their numbers.',
            path: '/compare/five9',
            label: 'Fineguide vs Five9',
          },
          {
            term: 'Help desks with voice: Zendesk',
            desc: 'A mature support suite whose AI agents answer on messaging, email and voice. Fineguide is smaller and adds a sales CRM, outbound call campaigns and call scoring on the same customer record.',
            path: '/compare/zendesk',
            label: 'Fineguide vs Zendesk',
          },
          {
            term: 'The whole category, side by side',
            desc: 'Fineguide, Aircall, Bitrix24, Five9, Salesforce, Talkdesk and Zendesk, each with what its own pages say it does.',
            path: '/best/call-center-software',
            label: 'Best call center software',
          },
        ],
      },
      related: {
        eyebrow: 'Related',
        heading: 'The modules behind your contact center',
        links: [
          { path: '/ai-call-center', label: 'AI call center software', desc: 'Voice agents, outbound campaigns, transfer and call scoring on your own numbers.' },
          { path: '/messages', label: 'Messages & Inbox', desc: 'Eight chat channels and your own email in one team inbox, with routing and handover.' },
          { path: '/voice-ai', label: 'AI Telephony', desc: 'AI phone answering on your own numbers over SIP.' },
          { path: '/help-desk', label: 'Help desk', desc: 'Tickets, departments and handover for support requests.' },
          { path: '/call-scoring', label: 'Voice QA', desc: 'Every recorded call transcribed and scored against your rules.' },
          { path: '/guides/call-center-phone-systems-for-small-business', label: 'Call center phone systems', desc: 'A buyer guide: the kinds of phone system, the features that matter and where AI fits.' },
          { path: '/guides/what-is-a-contact-center', label: 'What is a contact center?', desc: 'The parts of a contact center, the numbers to watch and how a small team runs one.' },
        ],
      },
      faq: {
        heading: 'Cloud contact centers: common questions',
        items: [
          {
            q: 'What is a cloud contact center?',
            a: 'A cloud contact center is software, used in a browser and run on the provider’s servers, that handles a team’s customer calls, chats, messaging apps and email: it routes each conversation, lets agents answer it and reports on the results, with nothing installed in the office.',
          },
          {
            q: 'What is the difference between a cloud contact center and a call center?',
            a: 'A call center handles phone calls. A contact center also handles chat, messaging apps and email, and a cloud one runs as an online service instead of on equipment in the office.',
          },
          {
            q: 'Do I need new phone numbers?',
            a: 'No. Fineguide connects to the carrier or PBX you already use with a standard SIP account, and your numbers and carrier minutes stay where they are.',
          },
          {
            q: 'Does Fineguide replace our phone system?',
            a: 'No. It sits beside it: AI agents answer and place calls on your numbers over SIP, and a caller who asks for a person is put through to your team number, where your agents answer on the phones they already use.',
          },
          {
            q: 'How are chats routed to agents?',
            a: 'Conversations the AI hands over wait in a shared queue or go straight to an available agent, by lowest load or in turn, within the department they belong to. You set how many conversations each agent may hold and how long a customer may wait before the queue turns red.',
          },
          {
            q: 'Is a cloud contact center affordable for a small team?',
            a: 'Fineguide is priced by use: the inbox, routing, CRM and email use no credits, an AI chat reply is 1 credit and an AI call 10 credits per answered minute. The free plan has 200 credits, no card and room for you and one teammate.',
          },
          {
            q: 'Can we score our agents’ calls?',
            a: 'Yes. Recordings from your phone system, the API, uploads or the Fineguide Android recording app are transcribed and scored by Voice QA against each department’s rules, with quotes from the call and a suggestion for each rule.',
          },
        ],
      },
      closing: {
        heading: 'Open your contact center this week.',
        body: 'Connect a chat channel, a mailbox and a phone line on the free plan, then call and write to it yourself. Or book a 30-minute demo on your own channels.',
      },
    },

    ro: {
      meta: {
        title: 'Contact center în cloud pentru echipe mici | Fineguide',
        description:
          'Contact center în cloud pentru echipe mici: agenți AI răspund la apeluri pe numerele proprii și la chaturi pe orice canal, apoi predau echipei în inbox.',
      },
      hero: {
        eyebrow: 'Contact center în cloud',
        title: 'Un contact center în cloud',
        titleAccent: ' pe măsura unei echipe mici.',
        subtitle:
          'Un contact center în cloud gestionează apelurile, chaturile și emailurile clienților dintr-un software din cloud, nu din echipamente de la birou. Fineguide îi oferă unei echipe mici unul: agenți AI răspund la apeluri pe numerele dumneavoastră și la chaturi pe fiecare canal, iar oamenii preiau restul dintr-un singur inbox comun.',
      },
      definition: {
        heading: 'Ce este un contact center în cloud?',
        body:
          'Un contact center în cloud este un software de contact center care rulează pe serverele furnizorului și se folosește din browser. Primește conversațiile clienților la telefon, pe chat, în aplicațiile de mesagerie și pe email, trimite fiecare conversație unui bot sau unui agent și arată cât de repede și cât de bine sunt rezolvate. Nu se instalează nimic la birou, așa că o echipă poate începe în câteva zile și poate adăuga oameni sau canale pe măsură ce crește. Fineguide este un contact center în cloud construit în jurul agenților AI: aceștia preiau prima conversație pe fiecare canal, inclusiv apelurile pe numerele pe care le aveți deja, conectate prin SIP, și predau echipei într-un singur inbox comun, cu fișa clientului alături.',
      },
      capabilities: {
        eyebrow: 'Ce face',
        heading: 'Părțile de contact center pe care o echipă mică le folosește cu adevărat.',
        body:
          'Suitele mari de contact center sunt făcute pentru sute de posturi. O echipă mică are nevoie de aceleași câteva lucruri făcute bine: fiecare apel și mesaj primește răspuns, omul potrivit preia cazurile grele și rămâne o evidență a ce s-a întâmplat.',
        items: [
          {
            term: 'Apeluri pe numerele pe care le aveți',
            desc: 'Conectați operatorul sau centrala de la birou cu un cont SIP standard sau un trunchi SIP, prin UDP, TCP sau TLS, și adăugați fiecare linie ca și canal. Fiecare număr sună la asistentul AI căruia i-l dați, iar numerele și minutele rămân la operatorul dumneavoastră.',
          },
          {
            term: 'Agenți AI la telefon',
            desc: 'Asistenții răspund la apelurile primite în 14 limbi și îi salută după prenume pe cei salvați în contacte. În afara orelor de răspuns, apelul poate suna în gol, poate fi redirecționat sau poate auzi un mesaj care preia o cerere de apel înapoi. Cine cere un om este transferat pe numărul echipei.',
          },
          {
            term: 'Chat și email într-un singur inbox',
            desc: 'Chatul de pe site, WhatsApp, Telegram, Instagram, Messenger și Slack, plus propriile căsuțe prin IMAP și SMTP, ajung într-un singur inbox de echipă. AI-ul răspunde primul la chaturi din cunoștințele dumneavoastră și predă conversația unui om când clientul cere sau o regulă o spune.',
          },
          {
            term: 'Rutare ca într-un contact center',
            desc: 'Conversațiile predate așteaptă într-o coadă până le acceptă un agent sau merg direct la un agent disponibil, după încărcare sau pe rând. Setați o limită de conversații pe agent și un timp-țintă de așteptare care colorează în roșu așteptările lungi; sunt aleși doar agenții online și în programul lor de lucru.',
          },
          {
            term: 'Departamente și program',
            desc: 'Dați fiecărui departament asistenții și agenții lui, ca chaturile de vânzări să ajungă la vânzări și cele de suport la suport, și trimiteți un mesaj în afara programului după anunțul de predare, când nu e nimeni de serviciu.',
          },
          {
            term: 'Campanii de apeluri',
            desc: 'Agenții AI sună liste pentru contactare, sondaje și promoții, dintr-un CSV, din contactele CRM sau după etichete, cu ore de apel pentru fiecare zi a săptămânii, reîncercări când nu răspunde sau e ocupat și un apel de test pe propriul număr mai întâi.',
          },
          {
            term: 'O singură fișă de client în spatele tuturor',
            desc: 'Chaturile, emailurile și apelurile AI stau pe un singur contact din CRM. Cererile de apel înapoi ajung pe tabla de sarcini cu numărul și ce are nevoie persoana, iar fiecare apel AI rămâne ca transcriere în istoricul conversației.',
          },
          {
            term: 'Evaluarea apelurilor înregistrate',
            desc: 'Voice QA transcrie înregistrările pe care le încărcați, le trimiteți prin API sau le primiți de la o centrală conectată ori din aplicația Fineguide de înregistrare a apelurilor pentru Android și le evaluează după regulile fiecărui departament, cu citate din apel și panouri pe departament, agent și regulă.',
          },
        ],
      },
      audience: {
        eyebrow: 'Pentru cine este',
        heading: 'Echipe de la doi la douăzeci de oameni care răspund clienților.',
        items: [
          { term: 'Echipe mici de suport', desc: 'Apeluri, chaturi și email într-un singur loc, AI-ul preia întrebările de rutină, iar restul așteaptă într-o coadă.' },
          { term: 'Firme de servicii cu recepție', desc: 'Clinici, saloane, școli și agenții al căror telefon sună când toată lumea e ocupată: AI-ul răspunde, notează apelul înapoi și transmite urgențele.' },
          { term: 'Echipe de vânzări care sună înapoi', desc: 'Solicitări de pe site și WhatsApp calificate de AI, cereri de apel înapoi ca sarcini și campanii care sună lead-urile.' },
          { term: 'Echipe care renunță la un telefon și un inbox comun', desc: 'Un prim contact center fără numere noi sau echipamente, plătit după utilizare, cu început pe planul gratuit.' },
        ],
      },
      steps: {
        eyebrow: 'Cum începeți',
        heading: 'De la un inbox comun la un contact center într-o săptămână.',
        body: 'Începeți cu canalele care aduc cele mai multe conversații; fiecare canal adăugat folosește aceiași asistenți, aceeași rutare și aceeași fișă de client.',
        items: [
          'Învățați un asistent din site-ul, documentele și întrebările pe care clienții le pun cel mai des.',
          'Puneți chatul pe site și conectați WhatsApp și căsuța de suport.',
          'Conectați liniile telefonice prin SIP și dați fiecărui număr un asistent, cu program, transfer și apeluri înapoi.',
          'Creați departamente, invitați agenții și alegeți coada sau atribuirea automată, cu o limită pe agent și un timp-țintă de așteptare.',
          'Urmăriți rapoartele și trimiteți apelurile înregistrate în Voice QA pentru evaluare.',
        ],
      },
      facts: {
        eyebrow: 'Date',
        heading: 'În cifre și nume.',
        items: [
          { term: 'Canale', desc: 'Apeluri telefonice prin SIP, 8 canale de chat (chat pe site, WhatsApp, Telegram, Instagram, Messenger, Slack, JivoChat și amoCRM/Kommo) și emailul dumneavoastră prin IMAP și SMTP.' },
          { term: 'Limbi', desc: 'Apeluri AI în 14 limbi; interfața widgetului de chat în 24; rapoartele Voice QA în 30.' },
          { term: 'Rutare', desc: 'Coadă comună sau atribuire automată, echilibrată după încărcare sau pe rând, cu limită pe agent, timp-țintă pentru coadă, departamente și program.' },
          { term: 'Rapoarte de echipă', desc: 'Conversații, rata de preluare, timpul median până la primul răspuns și până la rezolvare, pe agent, pe 7, 30 sau 90 de zile; satisfacție, sentiment, rezolvare și intenție pe conversație.' },
          { term: 'Locuri', desc: 'De la dumneavoastră plus 1 coleg pe planul gratuit la dumneavoastră plus 10 pe Premium, apoi locuri suplimentare pe persoană. Instalarea pe propriile servere este disponibilă prin contract.' },
          { term: 'Credite', desc: 'Un răspuns AI în chat costă 1 credit, iar un apel AI 10 credite pe minut cu răspuns; inboxul, rutarea, CRM-ul și emailul nu consumă credite. Planul gratuit începe cu 200 de credite, fără card.' },
        ],
      },
      alternatives: {
        eyebrow: 'Cum se compară',
        heading: 'Fineguide și contact centerele în cloud obișnuite.',
        body:
          'Echipele aleg de obicei între un sistem telefonic în cloud, o suită completă de contact center și un helpdesk cu voce. Iată cum diferă, după funcții, cu link spre comparațiile cu surse.',
        items: [
          {
            term: 'Sisteme telefonice în cloud: Aircall',
            desc: 'Un sistem telefonic în cloud pentru firme, cu numere în peste 100 de țări, IVR, cozi, power dialer și agenți vocali AI. Fineguide merge invers: păstrează sistemul telefonic pe care îl aveți și adaugă deasupra agenți AI, un inbox de echipă și un CRM.',
            path: '/compare/aircall-talkdesk',
            label: 'Fineguide vs Aircall și Talkdesk',
          },
          {
            term: 'Suite de contact center: Talkdesk și Five9',
            desc: 'Contact centere complete în cloud, cu numere proprii, rutare, dialere, managementul personalului și al calității și agenți AI în multe limbi. Se potrivesc operațiunilor mari; Fineguide se potrivește echipelor mici care vor agenți AI și un inbox comun fără să-și mute numerele.',
            path: '/compare/five9',
            label: 'Fineguide vs Five9',
          },
          {
            term: 'Helpdesk-uri cu voce: Zendesk',
            desc: 'O suită de suport matură ai cărei agenți AI răspund pe mesagerie, email și voce. Fineguide este mai mic și adaugă un CRM de vânzări, campanii de apeluri și evaluarea apelurilor pe aceeași fișă de client.',
            path: '/compare/zendesk',
            label: 'Fineguide vs Zendesk',
          },
          {
            term: 'Toată categoria, alături',
            desc: 'Fineguide, Aircall, Bitrix24, Five9, Salesforce, Talkdesk și Zendesk, fiecare cu ce spun paginile lui oficiale că face.',
            path: '/best/call-center-software',
            label: 'Cel mai bun software pentru call center',
          },
        ],
      },
      related: {
        eyebrow: 'Legate',
        heading: 'Modulele din spatele contact centerului',
        links: [
          { path: '/ai-call-center', label: 'Software de call center cu AI', desc: 'Agenți vocali, campanii, transfer și evaluarea apelurilor pe propriile numere.' },
          { path: '/messages', label: 'Mesaje și Inbox', desc: 'Opt canale de chat și emailul dumneavoastră într-un singur inbox, cu rutare și predare.' },
          { path: '/voice-ai', label: 'Telefonie AI', desc: 'Răspuns AI la telefon pe propriile numere, prin SIP.' },
          { path: '/help-desk', label: 'Helpdesk', desc: 'Tichete, departamente și predare pentru cererile de suport.' },
          { path: '/call-scoring', label: 'Voice QA', desc: 'Fiecare apel înregistrat, transcris și evaluat după regulile dumneavoastră.' },
        ],
      },
      faq: {
        heading: 'Contact center în cloud: întrebări frecvente',
        items: [
          {
            q: 'Ce este un contact center în cloud?',
            a: 'Un contact center în cloud este un software folosit din browser și rulat pe serverele furnizorului, care gestionează apelurile, chaturile, mesageria și emailurile clienților unei echipe: direcționează fiecare conversație, le permite agenților să răspundă și arată rezultatele, fără nimic instalat la birou.',
          },
          {
            q: 'Care este diferența dintre un contact center în cloud și un call center?',
            a: 'Un call center se ocupă de apeluri telefonice. Un contact center se ocupă și de chat, aplicații de mesagerie și email, iar unul în cloud funcționează ca serviciu online, nu pe echipamente de la birou.',
          },
          {
            q: 'Am nevoie de numere de telefon noi?',
            a: 'Nu. Fineguide se conectează la operatorul sau centrala pe care le folosiți deja, cu un cont SIP standard, iar numerele și minutele rămân unde sunt.',
          },
          {
            q: 'Înlocuiește Fineguide sistemul nostru telefonic?',
            a: 'Nu. Lucrează alături de el: agenții AI răspund și sună pe numerele dumneavoastră prin SIP, iar cine cere un om este transferat pe numărul echipei, unde agenții răspund pe telefoanele pe care le folosesc deja.',
          },
          {
            q: 'Cum ajung chaturile la agenți?',
            a: 'Conversațiile predate de AI așteaptă într-o coadă comună sau merg direct la un agent disponibil, după încărcare sau pe rând, în departamentul lor. Stabiliți câte conversații poate avea fiecare agent și cât poate aștepta un client până când coada devine roșie.',
          },
          {
            q: 'Își poate permite o echipă mică un contact center în cloud?',
            a: 'Fineguide se plătește după utilizare: inboxul, rutarea, CRM-ul și emailul nu consumă credite, un răspuns AI în chat costă 1 credit, iar un apel AI 10 credite pe minut cu răspuns. Planul gratuit are 200 de credite, fără card, pentru dumneavoastră și un coleg.',
          },
          {
            q: 'Putem evalua apelurile agenților?',
            a: 'Da. Înregistrările din sistemul telefonic, din API, încărcate sau din aplicația Fineguide de înregistrare pentru Android sunt transcrise și evaluate de Voice QA după regulile fiecărui departament, cu citate din apel și o sugestie pentru fiecare regulă.',
          },
        ],
      },
      closing: {
        heading: 'Deschideți contact centerul săptămâna aceasta.',
        body: 'Conectați un canal de chat, o căsuță de email și o linie telefonică pe planul gratuit, apoi sunați-l și scrieți-i chiar dumneavoastră. Sau programați o demonstrație de 30 de minute pe canalele dumneavoastră.',
      },
    },

    ru: {
      meta: {
        title: 'Облачный контакт-центр для небольших команд | Fineguide',
        description:
          'Облачный контакт-центр для небольших команд: ИИ-агенты отвечают на звонки на ваших номерах и в чатах всех каналов и передают диалог команде в общий inbox.',
      },
      hero: {
        eyebrow: 'Облачный контакт-центр',
        title: 'Облачный контакт-центр',
        titleAccent: ' по размеру небольшой команды.',
        subtitle:
          'Облачный контакт-центр обслуживает звонки, чаты и почту клиентов из программы в облаке, а не с оборудования в офисе. Fineguide даёт его небольшой команде: ИИ-агенты отвечают на звонки на ваших номерах и в чатах всех каналов, а сотрудники подхватывают остальное в одном общем inbox.',
      },
      definition: {
        heading: 'Что такое облачный контакт-центр?',
        body:
          'Облачный контакт-центр — это программа контакт-центра, которая работает на серверах поставщика и открывается в браузере. Она принимает обращения клиентов по телефону, в чате, мессенджерах и почте, направляет каждое боту или оператору и показывает, насколько быстро и хорошо их обрабатывают. В офисе ничего не устанавливается, поэтому команда может начать за несколько дней и добавлять людей и каналы по мере роста. Fineguide — облачный контакт-центр, построенный вокруг ИИ-агентов: они принимают первое обращение в каждом канале, включая звонки на ваши существующие номера, подключённые через SIP, и передают диалог команде в общий inbox, рядом с карточкой клиента.',
      },
      capabilities: {
        eyebrow: 'Что умеет',
        heading: 'То, чем небольшая команда действительно пользуется в контакт-центре.',
        body:
          'Большие пакеты для контакт-центров рассчитаны на сотни рабочих мест. Небольшой команде нужно то же самое, но немногое и хорошо: ответ на каждый звонок и сообщение, нужный человек на сложных обращениях и запись того, что произошло.',
        items: [
          {
            term: 'Звонки на ваши номера',
            desc: 'Подключите своего оператора связи или офисную АТС через обычную SIP-учётную запись или SIP-транк по UDP, TCP или TLS и добавьте каждую линию как канал. Каждый номер ведёт к тому ИИ-ассистенту, которому вы его отдали, а номера и минуты остаются у вашего оператора.',
          },
          {
            term: 'ИИ-агенты на телефоне',
            desc: 'Ассистенты отвечают на входящие звонки на 14 языках и приветствуют по имени тех, кто есть в ваших контактах. В нерабочее время звонок может остаться без ответа, переадресоваться или услышать сообщение, которое принимает заявку на перезвон. Того, кто просит человека, соединяют с номером команды.',
          },
          {
            term: 'Чаты и почта в одном inbox',
            desc: 'Чат на сайте, WhatsApp, Telegram, Instagram, Messenger и Slack, а также ваши ящики по IMAP и SMTP приходят в один общий inbox команды. ИИ первым отвечает в чатах по вашим материалам и передаёт диалог человеку, когда клиент просит или срабатывает ваше правило.',
          },
          {
            term: 'Распределение как в контакт-центре',
            desc: 'Переданные диалоги ждут в очереди, пока их не примет оператор, или сразу уходят свободному оператору — по наименьшей загрузке или по кругу. Задайте предел диалогов на оператора и целевое время ожидания, после которого долгие ожидания подсвечиваются красным; выбираются только операторы в сети и в своё рабочее время.',
          },
          {
            term: 'Отделы и рабочие часы',
            desc: 'У каждого отдела свои ассистенты и операторы, чтобы чаты о продажах попадали в продажи, а о поддержке — в поддержку, и сообщение в нерабочее время после уведомления о передаче, когда на смене никого нет.',
          },
          {
            term: 'Исходящие кампании',
            desc: 'ИИ-агенты обзванивают списки для связи с клиентами, опросов и акций — из CSV, контактов CRM или по тегам, с часами звонков на каждый день недели, повтором, если не ответили или занято, и тестовым звонком на свой номер перед запуском.',
          },
          {
            term: 'Одна карточка клиента за всем этим',
            desc: 'Чаты, письма и ИИ-звонки хранятся в одном контакте CRM. Заявки на перезвон попадают на доску задач с номером и тем, что нужно человеку, а каждый ИИ-звонок сохраняется расшифровкой в истории диалога.',
          },
          {
            term: 'Оценка записанных звонков',
            desc: 'Voice QA расшифровывает записи, которые вы загружаете, присылаете через API или получаете с подключённой АТС либо из приложения Fineguide для записи звонков на Android, и оценивает их по правилам каждого отдела — с цитатами из разговора и панелями по отделам, операторам и правилам.',
          },
        ],
      },
      audience: {
        eyebrow: 'Для кого',
        heading: 'Для команд от двух до двадцати человек, которые отвечают клиентам.',
        items: [
          { term: 'Небольшие службы поддержки', desc: 'Звонки, чаты и почта в одном месте: ИИ берёт типовые вопросы, остальное ждёт в очереди.' },
          { term: 'Сервисный бизнес с ресепшеном', desc: 'Клиники, салоны, школы и агентства, где телефон звонит, когда все заняты: ИИ отвечает, записывает перезвон и передаёт срочное.' },
          { term: 'Отделы продаж, которые перезванивают', desc: 'Обращения с сайта и из WhatsApp квалифицирует ИИ, заявки на перезвон становятся задачами, а кампании перезванивают лидам.' },
          { term: 'Команды, которым тесно с общим телефоном и почтой', desc: 'Первый контакт-центр без новых номеров и оборудования, с оплатой по использованию и стартом на бесплатном тарифе.' },
        ],
      },
      steps: {
        eyebrow: 'Как начать',
        heading: 'От общего ящика до контакт-центра за неделю.',
        body: 'Начните с каналов, откуда приходит больше всего обращений; каждый новый канал использует тех же ассистентов, то же распределение и ту же карточку клиента.',
        items: [
          'Обучите ассистента на вашем сайте, документах и вопросах, которые клиенты задают чаще всего.',
          'Поставьте чат на сайт и подключите WhatsApp и ящик поддержки.',
          'Подключите телефонные линии через SIP и дайте каждому номеру ассистента — с часами работы, переводом и перезвоном.',
          'Создайте отделы, пригласите операторов и выберите очередь или автоматическое распределение — с пределом на оператора и целевым временем ожидания.',
          'Следите за отчётами и отправляйте записанные звонки в Voice QA на оценку.',
        ],
      },
      facts: {
        eyebrow: 'Факты',
        heading: 'В цифрах и названиях.',
        items: [
          { term: 'Каналы', desc: 'Звонки через SIP, 8 чат-каналов (чат на сайте, WhatsApp, Telegram, Instagram, Messenger, Slack, JivoChat и amoCRM/Kommo) и ваша почта по IMAP и SMTP.' },
          { term: 'Языки', desc: 'ИИ-звонки на 14 языках; интерфейс чат-виджета на 24; отчёты Voice QA на 30.' },
          { term: 'Распределение', desc: 'Общая очередь или автоматическое распределение — по загрузке или по кругу, с пределом на оператора, целевым временем очереди, отделами и рабочими часами.' },
          { term: 'Отчёты команды', desc: 'Диалоги, доля передач, медианное время первого ответа и решения — по операторам, за 7, 30 или 90 дней; удовлетворённость, тональность, решённость и намерение по каждому диалогу.' },
          { term: 'Места', desc: 'От вас и 1 коллеги на бесплатном тарифе до вас и 10 коллег на Premium, дальше — дополнительные места за человека. Установка на ваших серверах возможна по договору.' },
          { term: 'Кредиты', desc: 'Ответ ИИ в чате — 1 кредит, ИИ-звонок — 10 кредитов за минуту разговора; inbox, распределение, CRM и почта кредитов не тратят. Бесплатный тариф начинается с 200 кредитов без карты.' },
        ],
      },
      alternatives: {
        eyebrow: 'Сравнение',
        heading: 'Fineguide и привычные облачные контакт-центры.',
        body:
          'Обычно выбирают между облачной телефонией, полным пакетом контакт-центра и хелпдеском с голосом. Вот чем они отличаются по возможностям — со ссылками на сравнения с источниками.',
        items: [
          {
            term: 'Облачная телефония: Aircall',
            desc: 'Облачная АТС для бизнеса с номерами более чем в 100 странах, IVR, очередями, автодозвоном и голосовыми ИИ-агентами. Fineguide устроен наоборот: он оставляет вашу телефонию и добавляет поверх неё ИИ-агентов, общий inbox и CRM.',
            path: '/compare/aircall-talkdesk',
            label: 'Fineguide, Aircall и Talkdesk',
          },
          {
            term: 'Пакеты контакт-центра: Talkdesk и Five9',
            desc: 'Полные облачные контакт-центры со своими номерами, маршрутизацией, автодозвоном, управлением персоналом и качеством и ИИ-агентами на многих языках. Они подходят крупным операциям; Fineguide — небольшим командам, которым нужны ИИ-агенты и общий inbox без переноса номеров.',
            path: '/compare/five9',
            label: 'Fineguide и Five9',
          },
          {
            term: 'Хелпдески с голосом: Zendesk',
            desc: 'Зрелый пакет поддержки, ИИ-агенты которого отвечают в мессенджерах, почте и голосом. Fineguide меньше и добавляет CRM продаж, исходящие кампании и оценку звонков в той же карточке клиента.',
            path: '/compare/zendesk',
            label: 'Fineguide и Zendesk',
          },
          {
            term: 'Вся категория рядом',
            desc: 'Fineguide, Aircall, Bitrix24, Five9, Salesforce, Talkdesk и Zendesk — у каждого то, что говорят о нём его собственные страницы.',
            path: '/best/call-center-software',
            label: 'Лучшие программы для колл-центра',
          },
        ],
      },
      related: {
        eyebrow: 'По теме',
        heading: 'Модули вашего контакт-центра',
        links: [
          { path: '/ai-call-center', label: 'Программа для колл-центра с ИИ', desc: 'Голосовые агенты, кампании, перевод и оценка звонков на ваших номерах.' },
          { path: '/messages', label: 'Сообщения и входящие', desc: 'Восемь чат-каналов и ваша почта в одном inbox команды, с распределением и передачей.' },
          { path: '/voice-ai', label: 'ИИ-телефония', desc: 'ИИ отвечает на звонки на ваших номерах через SIP.' },
          { path: '/help-desk', label: 'Хелпдеск', desc: 'Тикеты, отделы и передача для обращений в поддержку.' },
          { path: '/call-scoring', label: 'Voice QA', desc: 'Каждый записанный звонок расшифрован и оценён по вашим правилам.' },
        ],
      },
      faq: {
        heading: 'Облачный контакт-центр: частые вопросы',
        items: [
          {
            q: 'Что такое облачный контакт-центр?',
            a: 'Облачный контакт-центр — это программа, которая открывается в браузере и работает на серверах поставщика: она обрабатывает звонки, чаты, мессенджеры и почту клиентов команды — распределяет каждое обращение, даёт операторам на него ответить и показывает результаты, без установки чего-либо в офисе.',
          },
          {
            q: 'Чем облачный контакт-центр отличается от колл-центра?',
            a: 'Колл-центр работает с телефонными звонками. Контакт-центр работает ещё и с чатами, мессенджерами и почтой, а облачный работает как онлайн-сервис, а не на оборудовании в офисе.',
          },
          {
            q: 'Нужны ли новые номера телефонов?',
            a: 'Нет. Fineguide подключается к оператору связи или АТС, которыми вы уже пользуетесь, через обычную SIP-учётную запись, а номера и минуты остаются на месте.',
          },
          {
            q: 'Заменяет ли Fineguide нашу телефонию?',
            a: 'Нет. Он работает рядом с ней: ИИ-агенты принимают и совершают звонки на ваших номерах через SIP, а того, кто просит человека, соединяют с номером команды, где операторы отвечают на привычных телефонах.',
          },
          {
            q: 'Как чаты распределяются между операторами?',
            a: 'Диалоги, которые передаёт ИИ, ждут в общей очереди или сразу уходят свободному оператору — по наименьшей загрузке или по кругу — внутри своего отдела. Вы задаёте, сколько диалогов может вести каждый оператор и сколько клиент может ждать, прежде чем очередь станет красной.',
          },
          {
            q: 'Доступен ли облачный контакт-центр небольшой команде?',
            a: 'Fineguide оплачивается по использованию: inbox, распределение, CRM и почта кредитов не тратят, ответ ИИ в чате — 1 кредит, ИИ-звонок — 10 кредитов за минуту разговора. На бесплатном тарифе — 200 кредитов без карты, для вас и одного коллеги.',
          },
          {
            q: 'Можно ли оценивать звонки операторов?',
            a: 'Да. Записи из вашей телефонии, через API, загруженные файлы или из приложения Fineguide для записи звонков на Android расшифровываются и оцениваются в Voice QA по правилам каждого отдела — с цитатами из разговора и советом по каждому правилу.',
          },
        ],
      },
      closing: {
        heading: 'Откройте свой контакт-центр на этой неделе.',
        body: 'Подключите на бесплатном тарифе чат, почтовый ящик и телефонную линию, а потом сами позвоните и напишите туда. Или запишитесь на 30-минутную демонстрацию на ваших каналах.',
      },
    },
  },
};

export default solution;
