import type { Solution } from './types';

const solution: Solution = {
  slug: 'call-center-crm',
  image: 'call-review.jpg',
  imageAlt: {
    en: 'A man in headphones takes notes at a wooden desk beside a monitor and a cup of coffee, colleagues working behind him',
    ro: 'Un bărbat cu căști ia notițe la un birou de lemn, lângă un monitor și o cană de cafea, iar colegii lucrează în spatele lui',
    ru: 'Мужчина в наушниках делает заметки за деревянным столом рядом с монитором и чашкой кофе, позади работают коллеги',
  },
  appName: 'Fineguide Call Center CRM',
  checked: '2026-12-17',
  guide: 'call-center-software',
  reading: ['/blog/call-center-automation-with-ai/', '/blog/ai-outbound-call-campaigns/', '/blog/connect-ai-voice-agent-sip-pbx/', '/blog/coach-call-center-agents-with-voice-qa/', '/blog/ai-call-center-software/', '/blog/voiceqa-ai-powered-quality-assurance-analytics-for-pbx-systems/'],
  sources: [
    'ai-fineguide-landing src/data/solutions/call-center.ts (verified 2026-11-25: SIP over UDP/TCP/TLS, 14 call languages, greeting by first name from contact phones, answering hours, transfer to the team number any time or only in team hours, callback requests as tasks on the default CRM board with phone, name and request, transcripts in the conversation history, campaigns outreach / survey / promotion from CSV / contacts / tags saved as segments, CSV rows matched to contacts by phone or email and new ones created, each campaign contact linked to its call transcript, survey and promotion reports as CSV or PDF; Voice QA 12 credits a minute, transcription half; AI calls 10 credits per answered minute)',
    'ai-fineguide-landing src/i18n/en.ts crmPage (contacts with several phone numbers, email and messaging handles; duplicates found by name similarity and hard signals, confirmed by a person; task types with default priority, duration, due date, assignee and department; two-way Google Calendar sync; custom fields)',
    'ai-fineguide-landing src/data/local-guides/call-center.ts header (a contact’s calls show their Voice QA score; workflow triggers call received / transcribed / evaluated; template "Coaching after a low-scoring call"; NOT claimed: recordings or summaries of AI calls, scoring of AI calls by Voice QA, warm transfer, click-to-call, voicemail detection)',
    'ai-fineguide-landing public/llms.txt (Voice QA sources: upload, API, connected phone system, Android call-recording app; agent scorecards; reports in 30 languages; results pushed to a webhook, amoCRM or Kommo)',
    'ai-fineguide-landing src/data/compare.ts + compare-pages/aircall-talkdesk.ts (Aircall, Bitrix24, Talkdesk facts read on vendor pages; the linked comparisons carry the sources)',
  ],
  copy: {
    en: {
      meta: {
        title: 'Call Center CRM Software: One Record per Caller | Fineguide',
        description:
          'Call center CRM software: callers matched to their record, AI call transcripts and callbacks as CRM tasks, campaigns from your contacts and call scores.',
      },
      hero: {
        eyebrow: 'Call center CRM',
        title: 'Call center CRM software',
        titleAccent: ' that knows who is calling.',
        subtitle:
          'Call center CRM software keeps each caller’s details, calls, callbacks and follow-ups on one record, so whoever answers knows who is calling and what happened before. In Fineguide, AI voice agents greet known callers by name, file each AI call as a transcript and save callback requests as tasks in the CRM.',
      },
      definition: {
        heading: 'What is call center CRM software?',
        body:
          'Call center CRM software is a CRM made for teams that work on the phone: it matches each call to a customer record, keeps the history of calls and messages on that record, and turns what was promised during a call into a task someone will do. Fineguide joins a CRM to AI phone calls on your own numbers. The voice agent recognises callers saved in your contacts, keeps every AI call as a transcript in the conversation history, and saves callback requests as CRM tasks with the caller’s number and what they need. Outbound campaigns call lists built from the same contacts and tags, and recorded calls of your human agents can be scored by Voice QA, with the scores shown on the contact.',
      },
      capabilities: {
        eyebrow: 'What it does',
        heading: 'Every call ends up on the right record.',
        body:
          'A call center CRM is only as good as what it captures without the agent typing. Most of what Fineguide records, it records by itself.',
        items: [
          {
            term: 'Callers matched to their record',
            desc: 'A contact holds as many phone numbers as the person has. With greeting by name turned on, the AI voice agent welcomes a caller whose number is saved in Contacts by their first name.',
          },
          {
            term: 'Every AI call on the contact',
            desc: 'Each AI call is kept as a transcript in the conversation history, next to the customer’s chats and emails, and each campaign contact links to the transcript of its call.',
          },
          {
            term: 'Callbacks that become tasks',
            desc: 'When a caller asks to be called back, the request lands on your CRM task board with their number, name and a note of what they need. Tasks sync both ways with Google Calendar, and task types set the default priority, due date, assignee and department.',
          },
          {
            term: 'A person when the caller asks',
            desc: 'A caller who asks for a human is put through to your team number, at any time or only during team hours. Outside your answering hours a call can ring out, be forwarded, or hear a message that takes a callback request.',
          },
          {
            term: 'Campaigns built from the CRM',
            desc: 'Outreach, survey and promotion campaigns call audiences from a CSV, CRM contacts or tags, saved as segments. CSV rows are matched to existing contacts by phone or email and new contacts are created for the rest, so the results land on the right records.',
          },
          {
            term: 'Call scores on the contact',
            desc: 'Voice QA transcribes the recorded calls of your human agents, from a connected PBX, the Fineguide call-recording app for Android, uploads or the API, and scores them against each department’s rules. A contact’s calls show their score, and results can also be pushed to a webhook, amoCRM or Kommo.',
          },
          {
            term: 'Chats and email on the same record',
            desc: 'Fineguide links a customer by phone number and email address, so a caller who later writes on WhatsApp from the same number, or emails from an address on their record, lands on the same contact, and the next agent sees the call, the chat and the email together.',
          },
          {
            term: 'Workflows on call events',
            desc: 'A workflow can start when a call is received, transcribed or scored, for example to create a coaching task after a low-scoring call or to notify a manager.',
          },
        ],
      },
      audience: {
        eyebrow: 'Who it is for',
        heading: 'Teams whose customers pick up the phone.',
        items: [
          { term: 'Inbound service desks', desc: 'Callers recognised, routine questions answered by the AI, and callbacks that never get lost on a sticky note.' },
          { term: 'Outbound and telesales teams', desc: 'Lists built from contacts and tags, calling hours and retries, and every outcome back on the record.' },
          { term: 'Clinics and service businesses', desc: 'Appointment calls answered at any hour, with the patient or client and their history on one page.' },
          { term: 'Call centers on amoCRM or Kommo', desc: 'Call scores pushed into the CRM you already use, while the AI agents and campaigns run in Fineguide.' },
        ],
      },
      steps: {
        eyebrow: 'How to start',
        heading: 'From a contact list to a call center CRM.',
        body: 'Bring in your customers first; every call after that has a record to land on.',
        items: [
          'Import your contacts with their phone numbers from CSV, TSV, XLS or XLSX.',
          'Connect your lines over SIP and turn on greeting by name, transfer and callback requests.',
          'Choose the task board where callbacks land and sync it with Google Calendar.',
          'Build a segment from contacts or tags and run a campaign, starting with a test call to your own number.',
          'Send your agents’ recorded calls to Voice QA and read the scores on each contact.',
        ],
      },
      facts: {
        eyebrow: 'Facts',
        heading: 'In numbers and names.',
        items: [
          { term: 'Phone systems', desc: 'Your carrier or PBX over SIP, on UDP, TCP or TLS. AI calls in 14 languages.' },
          { term: 'Contact records', desc: 'Several phone numbers, email and messaging handles per contact, custom fields of five kinds, and duplicates found by signals such as a phone number, merged only when a person confirms.' },
          { term: 'Campaigns', desc: '3 types: outreach, survey and promotion. Audiences from CSV, contacts or tags; survey and promotion reports export to CSV or PDF.' },
          { term: 'Voice QA', desc: 'Recordings from a connected PBX, the Android app, uploads or the API; reports in 30 languages; results to a webhook, amoCRM or Kommo.' },
          { term: 'Credits', desc: 'AI calls 10 credits per answered minute; call scoring 12 credits per minute of audio. The CRM uses none. The free plan starts with 200 credits and no card.' },
        ],
      },
      alternatives: {
        eyebrow: 'How it compares',
        heading: 'Fineguide and the usual call center CRM set-ups.',
        body:
          'Call centers usually pair a phone system with a separate CRM, use a CRM with built-in telephony, or buy a full contact center suite. Here is how they differ by capability, with the sourced comparisons linked.',
        items: [
          {
            term: 'A phone system plus a CRM: Aircall',
            desc: 'A cloud phone system whose AI voice agents connect natively to CRMs such as HubSpot and Salesforce. Fineguide keeps your phone system and puts the AI agents and the CRM on one platform, so there is no sync between them.',
            path: '/compare/aircall-talkdesk',
            label: 'Fineguide vs Aircall and Talkdesk',
          },
          {
            term: 'CRMs with telephony: Bitrix24',
            desc: 'A CRM with built-in telephony, a SIP connector and CoPilot call transcription and script scoring. Fineguide adds AI voice agents that answer and place the calls themselves.',
            path: '/compare/bitrix24',
            label: 'Fineguide vs Bitrix24',
          },
          {
            term: 'Contact center suites: Five9',
            desc: 'An enterprise cloud contact center with dialers, workforce and quality management. Fineguide suits smaller teams that want AI agents, a CRM and call scoring on the phone system they already have.',
            path: '/compare/five9',
            label: 'Fineguide vs Five9',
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
        heading: 'The modules behind a call center CRM',
        links: [
          { path: '/ai-call-center', label: 'AI call center software', desc: 'Voice agents, campaigns, transfer and call scoring on your own numbers.' },
          { path: '/crm', label: 'AI CRM', desc: 'Contacts, companies, deals and tasks on one customer record.' },
          { path: '/campaigns', label: 'Campaigns', desc: 'Outbound calls for outreach, surveys and promotions.' },
          { path: '/call-scoring', label: 'Voice QA', desc: 'Recorded calls transcribed and scored against your rules.' },
          { path: '/cloud-contact-center', label: 'Cloud contact center', desc: 'Calls, chats and email for a small team in one place.' },
          { path: '/guides/what-is-a-contact-center', label: 'What is a contact center?', desc: 'The parts of a contact center and how a small team runs one.' },
          { path: '/guides/call-center-phone-systems-for-small-business', label: 'Call center phone systems', desc: 'How to choose the phone system under your call center.' },
        ],
      },
      faq: {
        heading: 'Call center CRM software: common questions',
        items: [
          {
            q: 'What is call center CRM software?',
            a: 'It is a CRM built for teams that work on the phone: each call is matched to a customer record, the history of calls and messages stays on that record, and promises made on a call become tasks.',
          },
          {
            q: 'What is the difference between call center software and a call center CRM?',
            a: 'Call center software handles the calls themselves: lines, routing, transfers and campaigns. A call center CRM keeps the customer record those calls belong to. Fineguide does both on one platform.',
          },
          {
            q: 'Does the CRM recognise who is calling?',
            a: 'Yes. When greeting by name is on, the AI voice agent welcomes a caller whose number is saved in your contacts by their first name.',
          },
          {
            q: 'Are calls logged automatically?',
            a: 'Every AI call is saved as a transcript in the customer’s conversation history, and each campaign contact links to its call. Recordings of your agents’ calls are scored by Voice QA, and the score shows on the contact.',
          },
          {
            q: 'What happens to a callback request?',
            a: 'It becomes a task on your CRM task board with the caller’s number, their name and a note of what they need, and the task can sync to Google Calendar.',
          },
          {
            q: 'Can I keep amoCRM or Kommo as my CRM?',
            a: 'Yes. Voice QA can push call scores to amoCRM or Kommo, and Fineguide assistants can answer chats inside them, while the AI calls and campaigns run in Fineguide.',
          },
          {
            q: 'How much does a call center CRM cost?',
            a: 'Fineguide’s CRM itself uses no credits. AI calls use 10 credits per answered minute and call scoring 12 per minute of audio. Start on the free plan with 200 credits; plan prices are on the pricing page.',
          },
        ],
      },
      closing: {
        heading: 'Put every call on the record.',
        body: 'Import your contacts on the free plan, connect a line and call it from your own phone. Or book a 30-minute demo on your own call center.',
      },
    },

    ro: {
      meta: {
        title: 'Soft CRM pentru call center: o fișă pe apelant | Fineguide',
        description:
          'Soft CRM pentru call center: apelanții legați de fișa lor, transcrieri AI, apeluri înapoi ca sarcini, campanii din contacte și scorurile apelurilor.',
      },
      hero: {
        eyebrow: 'CRM pentru call center',
        title: 'Soft CRM pentru call center',
        titleAccent: ' care știe cine sună.',
        subtitle:
          'Un soft CRM pentru call center ține datele, apelurile și cererile de apel înapoi ale fiecărui apelant pe o fișă, ca cine răspunde să știe cine sună și ce s-a întâmplat înainte. În Fineguide, agenții vocali AI îi salută pe apelanții cunoscuți, păstrează fiecare apel AI ca transcriere și salvează cererile de apel înapoi ca sarcini în CRM.',
      },
      definition: {
        heading: 'Ce este un soft CRM pentru call center?',
        body:
          'Un soft CRM pentru call center este un CRM făcut pentru echipele care lucrează la telefon: leagă fiecare apel de o fișă de client, păstrează pe acea fișă istoricul apelurilor și al mesajelor și transformă ce s-a promis în apel într-o sarcină pe care cineva o va face. Fineguide unește un CRM cu apelurile AI pe propriile numere. Agentul vocal îi recunoaște pe apelanții salvați în contacte, păstrează fiecare apel AI ca transcriere în istoricul conversației și salvează cererile de apel înapoi ca sarcini în CRM, cu numărul apelantului și ce are nevoie. Campaniile sună liste construite din aceleași contacte și etichete, iar apelurile înregistrate ale operatorilor pot fi evaluate de Voice QA, cu scorurile afișate pe contact.',
      },
      capabilities: {
        eyebrow: 'Ce face',
        heading: 'Fiecare apel ajunge pe fișa potrivită.',
        body:
          'Un CRM pentru call center valorează cât adună fără ca operatorul să scrie. Cea mai mare parte din ce înregistrează Fineguide, înregistrează singur.',
        items: [
          {
            term: 'Apelanții legați de fișa lor',
            desc: 'Un contact păstrează toate numerele de telefon ale persoanei. Cu salutul pe nume activat, agentul vocal AI îl întâmpină după prenume pe apelantul al cărui număr este salvat în Contacte.',
          },
          {
            term: 'Fiecare apel AI pe contact',
            desc: 'Fiecare apel AI rămâne ca transcriere în istoricul conversației, lângă chaturile și emailurile clientului, iar fiecare contact dintr-o campanie are link spre transcrierea apelului său.',
          },
          {
            term: 'Apeluri înapoi care devin sarcini',
            desc: 'Când un apelant cere să fie sunat înapoi, cererea ajunge pe tabla de sarcini din CRM cu numărul, numele și o notă despre ce are nevoie. Sarcinile se sincronizează în ambele sensuri cu Google Calendar, iar tipurile de sarcini stabilesc prioritatea, termenul, responsabilul și departamentul implicite.',
          },
          {
            term: 'Un om când apelantul cere',
            desc: 'Cine cere un om este transferat pe numărul echipei, oricând sau doar în programul echipei. În afara orelor de răspuns, apelul poate suna în gol, poate fi redirecționat sau poate auzi un mesaj care preia o cerere de apel înapoi.',
          },
          {
            term: 'Campanii construite din CRM',
            desc: 'Campaniile de contactare, sondaj și promoție sună audiențe dintr-un CSV, din contactele CRM sau după etichete, salvate ca segmente. Rândurile din CSV sunt potrivite cu contactele existente după telefon sau email, iar pentru rest se creează contacte noi, așa că rezultatele ajung pe fișele potrivite.',
          },
          {
            term: 'Scorurile apelurilor pe contact',
            desc: 'Voice QA transcrie apelurile înregistrate ale operatorilor, de la o centrală conectată, din aplicația Fineguide de înregistrare pentru Android, din fișiere încărcate sau prin API, și le evaluează după regulile fiecărui departament. Apelurile unui contact își arată scorul, iar rezultatele pot fi trimise și către un webhook, amoCRM sau Kommo.',
          },
          {
            term: 'Chat și email pe aceeași fișă',
            desc: 'Fineguide leagă un client după numărul de telefon și adresa de email, așa că un apelant care scrie apoi pe WhatsApp de pe același număr sau trimite un email de pe o adresă din fișa lui ajunge la același contact, iar următorul operator vede împreună apelul, chatul și emailul.',
          },
          {
            term: 'Workflow-uri la evenimentele de apel',
            desc: 'Un workflow poate porni când un apel este primit, transcris sau evaluat, de exemplu ca să creeze o sarcină de coaching după un apel cu scor mic sau să anunțe un manager.',
          },
        ],
      },
      audience: {
        eyebrow: 'Pentru cine este',
        heading: 'Echipele ai căror clienți ridică telefonul.',
        items: [
          { term: 'Servicii de relații cu clienții', desc: 'Apelanți recunoscuți, întrebări de rutină lămurite de AI și apeluri înapoi care nu se mai pierd pe un bilețel.' },
          { term: 'Echipe de apeluri și telesales', desc: 'Liste construite din contacte și etichete, ore de apel și reîncercări, iar fiecare rezultat revine pe fișă.' },
          { term: 'Clinici și firme de servicii', desc: 'Apeluri pentru programări primite la orice oră, cu pacientul sau clientul și istoricul lui pe o singură pagină.' },
          { term: 'Call centere pe amoCRM sau Kommo', desc: 'Scorurile apelurilor trimise în CRM-ul pe care îl folosiți deja, în timp ce agenții AI și campaniile rulează în Fineguide.' },
        ],
      },
      steps: {
        eyebrow: 'Cum începeți',
        heading: 'De la o listă de contacte la un CRM pentru call center.',
        body: 'Aduceți mai întâi clienții; fiecare apel de după are o fișă pe care să ajungă.',
        items: [
          'Importați contactele cu numerele lor de telefon din CSV, TSV, XLS sau XLSX.',
          'Conectați liniile prin SIP și activați salutul pe nume, transferul și cererile de apel înapoi.',
          'Alegeți tabla de sarcini pe care ajung apelurile înapoi și sincronizați-o cu Google Calendar.',
          'Construiți un segment din contacte sau etichete și porniți o campanie, începând cu un apel de test pe propriul număr.',
          'Trimiteți apelurile înregistrate ale operatorilor în Voice QA și citiți scorurile pe fiecare contact.',
        ],
      },
      facts: {
        eyebrow: 'Date',
        heading: 'În cifre și nume.',
        items: [
          { term: 'Sisteme telefonice', desc: 'Operatorul sau centrala dumneavoastră prin SIP, pe UDP, TCP sau TLS. Apeluri AI în 14 limbi.' },
          { term: 'Fișele contactelor', desc: 'Mai multe numere de telefon, email și identificatori de mesagerie pe contact, câmpuri personalizate de cinci feluri și dubluri găsite după semnale precum numărul de telefon, unite doar când confirmă un om.' },
          { term: 'Campanii', desc: '3 tipuri: contactare, sondaj și promoție. Audiențe din CSV, contacte sau etichete; rapoartele de sondaj și promoție se exportă în CSV sau PDF.' },
          { term: 'Voice QA', desc: 'Înregistrări de la o centrală conectată, din aplicația Android, încărcate sau prin API; rapoarte în 30 de limbi; rezultate către un webhook, amoCRM sau Kommo.' },
          { term: 'Credite', desc: 'Apelurile AI costă 10 credite pe minut cu răspuns; evaluarea apelurilor 12 credite pe minut de înregistrare. CRM-ul nu consumă credite. Planul gratuit începe cu 200 de credite, fără card.' },
        ],
      },
      alternatives: {
        eyebrow: 'Cum se compară',
        heading: 'Fineguide și variantele obișnuite de CRM pentru call center.',
        body:
          'Call centerele pun de obicei un sistem telefonic lângă un CRM separat, folosesc un CRM cu telefonie inclusă sau cumpără o suită completă de contact center. Iată cum diferă, după funcții, cu link spre comparațiile cu surse.',
        items: [
          {
            term: 'Un sistem telefonic plus un CRM: Aircall',
            desc: 'Un sistem telefonic în cloud ai cărui agenți vocali AI se conectează nativ la CRM-uri precum HubSpot și Salesforce. Fineguide păstrează sistemul telefonic pe care îl aveți și pune agenții AI și CRM-ul pe aceeași platformă, fără sincronizare între ele.',
            path: '/compare/aircall-talkdesk',
            label: 'Fineguide vs Aircall și Talkdesk',
          },
          {
            term: 'CRM-uri cu telefonie: Bitrix24',
            desc: 'Un CRM cu telefonie inclusă, conector SIP și transcrierea apelurilor și evaluarea după script cu CoPilot. Fineguide adaugă agenți vocali AI care răspund și sună singuri.',
            path: '/compare/bitrix24',
            label: 'Fineguide vs Bitrix24',
          },
          {
            term: 'Suite de contact center: Five9',
            desc: 'Un contact center în cloud pentru companii mari, cu dialere, managementul personalului și al calității. Fineguide se potrivește echipelor mai mici care vor agenți AI, un CRM și evaluarea apelurilor pe sistemul telefonic pe care îl au deja.',
            path: '/compare/five9',
            label: 'Fineguide vs Five9',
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
        heading: 'Modulele din spatele unui CRM pentru call center',
        links: [
          { path: '/ai-call-center', label: 'Software de call center cu AI', desc: 'Agenți vocali, campanii, transfer și evaluarea apelurilor pe propriile numere.' },
          { path: '/crm', label: 'CRM cu AI', desc: 'Contacte, companii, oportunități și sarcini pe o singură fișă de client.' },
          { path: '/campaigns', label: 'Campanii', desc: 'Apeluri pentru contactare, sondaje și promoții.' },
          { path: '/call-scoring', label: 'Voice QA', desc: 'Apeluri înregistrate, transcrise și evaluate după regulile dumneavoastră.' },
          { path: '/cloud-contact-center', label: 'Contact center în cloud', desc: 'Apeluri, chaturi și email pentru o echipă mică, într-un singur loc.' },
        ],
      },
      faq: {
        heading: 'Soft CRM pentru call center: întrebări frecvente',
        items: [
          {
            q: 'Ce este un soft CRM pentru call center?',
            a: 'Este un CRM construit pentru echipele care lucrează la telefon: fiecare apel este legat de o fișă de client, istoricul apelurilor și al mesajelor rămâne pe acea fișă, iar ce se promite într-un apel devine sarcină.',
          },
          {
            q: 'Care este diferența dintre un soft de call center și un CRM pentru call center?',
            a: 'Softul de call center se ocupă de apelurile în sine: linii, rutare, transferuri și campanii. Un CRM pentru call center păstrează fișa clientului de care țin acele apeluri. Fineguide le face pe amândouă pe aceeași platformă.',
          },
          {
            q: 'Recunoaște CRM-ul cine sună?',
            a: 'Da. Cu salutul pe nume activat, agentul vocal AI îl întâmpină după prenume pe apelantul al cărui număr este salvat în contacte.',
          },
          {
            q: 'Se înregistrează apelurile automat?',
            a: 'Fiecare apel AI se salvează ca transcriere în istoricul conversației clientului, iar fiecare contact dintr-o campanie are link spre apelul său. Înregistrările apelurilor operatorilor sunt evaluate de Voice QA, iar scorul apare pe contact.',
          },
          {
            q: 'Ce se întâmplă cu o cerere de apel înapoi?',
            a: 'Devine o sarcină pe tabla din CRM, cu numărul apelantului, numele lui și o notă despre ce are nevoie, iar sarcina se poate sincroniza cu Google Calendar.',
          },
          {
            q: 'Pot păstra amoCRM sau Kommo ca CRM?',
            a: 'Da. Voice QA poate trimite scorurile apelurilor în amoCRM sau Kommo, iar asistenții Fineguide pot răspunde la chaturi în interiorul lor, în timp ce apelurile AI și campaniile rulează în Fineguide.',
          },
          {
            q: 'Cât costă un CRM pentru call center?',
            a: 'CRM-ul Fineguide nu consumă credite. Apelurile AI costă 10 credite pe minut cu răspuns, iar evaluarea apelurilor 12 pe minut de înregistrare. Începeți pe planul gratuit cu 200 de credite; prețurile planurilor sunt pe pagina de prețuri.',
          },
        ],
      },
      closing: {
        heading: 'Puneți fiecare apel pe fișă.',
        body: 'Importați contactele pe planul gratuit, conectați o linie și sunați-o de pe propriul telefon. Sau programați o demonstrație de 30 de minute pe propriul call center.',
      },
    },

    ru: {
      meta: {
        title: 'CRM для колл-центра: одна карточка на звонящего | Fineguide',
        description:
          'CRM для колл-центра: звонящий сразу привязан к карточке, расшифровки ИИ-звонков, перезвоны задачами, кампании по вашим контактам и оценки звонков.',
      },
      hero: {
        eyebrow: 'CRM для колл-центра',
        title: 'CRM для колл-центра,',
        titleAccent: ' которая знает, кто звонит.',
        subtitle:
          'CRM для колл-центра хранит данные, звонки, заявки на перезвон и повторные контакты каждого звонящего в одной карточке, чтобы тот, кто отвечает, знал, кто звонит и что было раньше. В Fineguide голосовые ИИ-агенты приветствуют знакомых клиентов по имени, сохраняют каждый ИИ-звонок расшифровкой, а заявки на перезвон — задачами в CRM.',
      },
      definition: {
        heading: 'Что такое CRM для колл-центра?',
        body:
          'CRM для колл-центра — это CRM для команд, которые работают на телефоне: она связывает каждый звонок с карточкой клиента, хранит в ней историю звонков и сообщений и превращает обещанное в разговоре в задачу, которую кто-то выполнит. Fineguide объединяет CRM и ИИ-звонки на ваших номерах. Голосовой агент узнаёт звонящих, сохранённых в контактах, сохраняет каждый ИИ-звонок расшифровкой в истории диалога и записывает заявки на перезвон задачами в CRM — с номером звонящего и тем, что ему нужно. Исходящие кампании обзванивают списки из тех же контактов и тегов, а записанные звонки ваших операторов можно оценить в Voice QA, и оценки видны в карточке контакта.',
      },
      capabilities: {
        eyebrow: 'Что умеет',
        heading: 'Каждый звонок попадает в нужную карточку.',
        body:
          'CRM для колл-центра хороша настолько, насколько много она записывает без ручного ввода оператора. Большую часть того, что фиксирует Fineguide, он фиксирует сам.',
        items: [
          {
            term: 'Звонящий привязан к карточке',
            desc: 'В контакте хранятся все номера телефонов человека. Если включено приветствие по имени, голосовой ИИ-агент обращается по имени к звонящему, чей номер сохранён в контактах.',
          },
          {
            term: 'Каждый ИИ-звонок — в карточке контакта',
            desc: 'Каждый ИИ-звонок сохраняется расшифровкой в истории диалога рядом с чатами и письмами клиента, а каждый контакт кампании ссылается на расшифровку своего звонка.',
          },
          {
            term: 'Перезвоны становятся задачами',
            desc: 'Когда звонящий просит перезвонить, заявка попадает на доску задач CRM с его номером, именем и пометкой о том, что ему нужно. Задачи синхронизируются с Google Calendar в обе стороны, а типы задач задают приоритет, срок, ответственного и отдел по умолчанию.',
          },
          {
            term: 'Человек, когда звонящий просит',
            desc: 'Того, кто просит человека, соединяют с номером команды — в любое время или только в рабочие часы команды. В нерабочее время звонок может остаться без ответа, переадресоваться или услышать сообщение, которое принимает заявку на перезвон.',
          },
          {
            term: 'Кампании из CRM',
            desc: 'Кампании для связи с клиентами, опросов и акций обзванивают аудитории из CSV, контактов CRM или по тегам, сохранённые как сегменты. Строки CSV сопоставляются с существующими контактами по телефону или почте, для остальных создаются новые, поэтому результаты попадают в нужные карточки.',
          },
          {
            term: 'Оценки звонков в карточке',
            desc: 'Voice QA расшифровывает записанные звонки ваших операторов — с подключённой АТС, из приложения Fineguide для записи звонков на Android, из загруженных файлов или через API — и оценивает их по правилам каждого отдела. У звонков контакта видна оценка, а результаты можно также отправлять в вебхук, amoCRM или Kommo.',
          },
          {
            term: 'Чаты и почта в той же карточке',
            desc: 'Fineguide связывает клиента по номеру телефона и адресу почты, поэтому если звонивший потом напишет в WhatsApp с того же номера или письмо с адреса из своей карточки, сообщение попадёт к тому же контакту, и следующий оператор увидит звонок, чат и письмо вместе.',
          },
          {
            term: 'Сценарии на события звонков',
            desc: 'Сценарий может запускаться, когда звонок принят, расшифрован или оценён, — например, чтобы создать задачу на разбор после звонка с низкой оценкой или уведомить руководителя.',
          },
        ],
      },
      audience: {
        eyebrow: 'Для кого',
        heading: 'Для команд, чьи клиенты берут трубку.',
        items: [
          { term: 'Службы входящих обращений', desc: 'Звонящих узнают, типовые вопросы закрывает ИИ, а перезвоны больше не теряются на стикерах.' },
          { term: 'Команды исходящих звонков и телепродаж', desc: 'Списки из контактов и тегов, часы звонков и повторы, и каждый результат возвращается в карточку.' },
          { term: 'Клиники и сервисный бизнес', desc: 'Звонки о записи принимаются в любое время, а пациент или клиент и его история — на одной странице.' },
          { term: 'Колл-центры на amoCRM или Kommo', desc: 'Оценки звонков уходят в CRM, которой вы уже пользуетесь, а ИИ-агенты и кампании работают в Fineguide.' },
        ],
      },
      steps: {
        eyebrow: 'Как начать',
        heading: 'От списка контактов к CRM для колл-центра.',
        body: 'Сначала перенесите клиентов — тогда у каждого следующего звонка будет карточка, в которую он попадёт.',
        items: [
          'Импортируйте контакты с номерами телефонов из CSV, TSV, XLS или XLSX.',
          'Подключите линии через SIP и включите приветствие по имени, перевод и заявки на перезвон.',
          'Выберите доску задач для перезвонов и синхронизируйте её с Google Calendar.',
          'Соберите сегмент из контактов или тегов и запустите кампанию, начав с тестового звонка на свой номер.',
          'Отправляйте записанные звонки операторов в Voice QA и смотрите оценки в каждой карточке.',
        ],
      },
      facts: {
        eyebrow: 'Факты',
        heading: 'В цифрах и названиях.',
        items: [
          { term: 'Телефония', desc: 'Ваш оператор связи или АТС через SIP, по UDP, TCP или TLS. ИИ-звонки на 14 языках.' },
          { term: 'Карточки контактов', desc: 'Несколько номеров телефона, почта и идентификаторы в мессенджерах у каждого контакта, дополнительные поля пяти видов и дубли, найденные по признакам вроде номера телефона и объединяемые только после подтверждения человеком.' },
          { term: 'Кампании', desc: '3 типа: связь с клиентами, опрос и акция. Аудитории из CSV, контактов или тегов; отчёты по опросам и акциям выгружаются в CSV или PDF.' },
          { term: 'Voice QA', desc: 'Записи с подключённой АТС, из приложения для Android, загруженные или через API; отчёты на 30 языках; результаты в вебхук, amoCRM или Kommo.' },
          { term: 'Кредиты', desc: 'ИИ-звонки — 10 кредитов за минуту разговора; оценка звонков — 12 кредитов за минуту записи. CRM кредитов не тратит. Бесплатный тариф начинается с 200 кредитов без карты.' },
        ],
      },
      alternatives: {
        eyebrow: 'Сравнение',
        heading: 'Fineguide и привычные варианты CRM для колл-центра.',
        body:
          'Колл-центры обычно ставят телефонию рядом с отдельной CRM, берут CRM со встроенной телефонией или покупают полный пакет контакт-центра. Вот чем они отличаются по возможностям — со ссылками на сравнения с источниками.',
        items: [
          {
            term: 'Телефония плюс CRM: Aircall',
            desc: 'Облачная АТС, голосовые ИИ-агенты которой напрямую подключаются к CRM вроде HubSpot и Salesforce. Fineguide оставляет вашу телефонию и держит ИИ-агентов и CRM на одной платформе, без синхронизации между ними.',
            path: '/compare/aircall-talkdesk',
            label: 'Fineguide, Aircall и Talkdesk',
          },
          {
            term: 'CRM с телефонией: Bitrix24',
            desc: 'CRM со встроенной телефонией, SIP-коннектором и расшифровкой звонков с оценкой по скрипту в CoPilot. Fineguide добавляет голосовых ИИ-агентов, которые сами принимают и совершают звонки.',
            path: '/compare/bitrix24',
            label: 'Fineguide и Bitrix24',
          },
          {
            term: 'Пакеты контакт-центра: Five9',
            desc: 'Облачный контакт-центр для крупных компаний с автодозвоном, управлением персоналом и качеством. Fineguide подходит небольшим командам, которым нужны ИИ-агенты, CRM и оценка звонков на уже существующей телефонии.',
            path: '/compare/five9',
            label: 'Fineguide и Five9',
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
        heading: 'Модули CRM для колл-центра',
        links: [
          { path: '/ai-call-center', label: 'Программа для колл-центра с ИИ', desc: 'Голосовые агенты, кампании, перевод и оценка звонков на ваших номерах.' },
          { path: '/crm', label: 'CRM с ИИ', desc: 'Контакты, компании, сделки и задачи в одной карточке клиента.' },
          { path: '/campaigns', label: 'Кампании', desc: 'Исходящие звонки для связи с клиентами, опросов и акций.' },
          { path: '/call-scoring', label: 'Voice QA', desc: 'Записанные звонки расшифрованы и оценены по вашим правилам.' },
          { path: '/cloud-contact-center', label: 'Облачный контакт-центр', desc: 'Звонки, чаты и почта небольшой команды в одном месте.' },
        ],
      },
      faq: {
        heading: 'CRM для колл-центра: частые вопросы',
        items: [
          {
            q: 'Что такое CRM для колл-центра?',
            a: 'Это CRM для команд, которые работают на телефоне: каждый звонок связан с карточкой клиента, история звонков и сообщений хранится в этой карточке, а обещанное в разговоре становится задачей.',
          },
          {
            q: 'Чем программа для колл-центра отличается от CRM для колл-центра?',
            a: 'Программа для колл-центра работает с самими звонками: линии, распределение, переводы и кампании. CRM для колл-центра хранит карточку клиента, к которой эти звонки относятся. Fineguide делает и то и другое на одной платформе.',
          },
          {
            q: 'Узнаёт ли CRM, кто звонит?',
            a: 'Да. Если включено приветствие по имени, голосовой ИИ-агент обращается по имени к звонящему, чей номер сохранён в ваших контактах.',
          },
          {
            q: 'Записываются ли звонки автоматически?',
            a: 'Каждый ИИ-звонок сохраняется расшифровкой в истории диалога клиента, а каждый контакт кампании ссылается на свой звонок. Записи звонков операторов оценивает Voice QA, и оценка видна в карточке контакта.',
          },
          {
            q: 'Что происходит с заявкой на перезвон?',
            a: 'Она становится задачей на доске CRM с номером звонящего, его именем и пометкой о том, что ему нужно, и задачу можно синхронизировать с Google Calendar.',
          },
          {
            q: 'Можно оставить amoCRM или Kommo в качестве CRM?',
            a: 'Да. Voice QA может отправлять оценки звонков в amoCRM или Kommo, а ассистенты Fineguide — отвечать в чатах внутри них, пока ИИ-звонки и кампании работают в Fineguide.',
          },
          {
            q: 'Сколько стоит CRM для колл-центра?',
            a: 'Сама CRM Fineguide кредитов не тратит. ИИ-звонки — 10 кредитов за минуту разговора, оценка звонков — 12 за минуту записи. Начните с бесплатного тарифа на 200 кредитов; цены тарифов — на странице цен.',
          },
        ],
      },
      closing: {
        heading: 'Пусть каждый звонок попадает в карточку.',
        body: 'Импортируйте контакты на бесплатном тарифе, подключите линию и позвоните на неё со своего телефона. Или запишитесь на 30-минутную демонстрацию на вашем колл-центре.',
      },
    },
  },
};

export default solution;
