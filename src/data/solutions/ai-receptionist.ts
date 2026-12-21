import type { Solution } from './types';

// The head term "AI receptionist" (plus "AI phone assistant", "AI call bot") for small businesses. /voice-ai/ keeps
// "AI phone answering" (the module page); this page is the use case. Claims only from the sources below; the voice
// page's list of what the product does NOT do holds here too: no voicemail detection, no recordings in the app, no
// call summaries, no warm or outbound transfer, no routing to teams, no click-to-call, no voice cloning, and booking
// in the customer's own system is confirmed for chat only (on calls the request becomes a callback task).
const solution: Solution = {
  slug: 'ai-receptionist',
  image: 'voice-desk.jpg',
  imageAlt: {
    en: 'A desk phone and a notepad on a wooden front desk, with an office and colleagues at work behind it',
    ro: 'Un telefon de birou și un carnețel pe un birou de recepție din lemn, cu un birou și colegi la lucru în spate',
    ru: 'Офисный телефон и блокнот на деревянной стойке, за ней офис и сотрудники за работой',
  },
  appName: 'Fineguide AI Receptionist',
  checked: '2026-12-17',
  guide: 'ai-voice-agents',
  reading: ['/blog/ai-receptionist-vs-answering-service/', '/blog/ai-phone-assistant-for-small-business/', '/blog/connect-ai-voice-agent-sip-pbx/', '/blog/twilio-ai-voice-agent/'],
  sources: [
    'ai-fineguide-landing src/i18n/en.ts voiceAiPage (verified against ai-gptcrawler voice_ai_go and the API: own numbers over SIP, greeting by name from CRM contacts, answering hours with ring out / forward / message + callback request, transfer to the team number on request, optionally only in team hours, callback requests as CRM tasks, one realtime voice engine, voice choice with preview, 14 languages answered in the caller\'s language, interruptions, knowledge base + web search + custom actions on the call, transcript in the conversation history, 10 credits per answered minute with a one-minute minimum, no call starts without credit for its first minute)',
    'ai-fineguide-landing src/data/product-faq.ts voice-ai (Twilio and any provider with a standard SIP account; caller ID stays with the carrier; voice choice on paid plans)',
    'ai-fineguide-landing src/data/solutions/call-center.ts sources (NumberRoutingPage: one number rings one assistant; VoicePage answering hours and handoff; voice.service.ts lookupCallerIdentity, applyWorkingHours, createCallbackTask: task on the default CRM board with phone, name and request)',
    'ai-fineguide-landing src/data/pseo/guides/{give-each-phone-number-its-own-assistant,answer-business-phone-after-hours,let-customers-book-appointments-in-chat}.json facts_from_code (Telephony → Number Routing, unmapped numbers ignored; "Instructions for calls" replace persona instructions on calls; "Longest call"; booking confirmed for chat only, on calls a callback task)',
    'ai-fineguide-landing public/llms.txt (Free plan: 200 credits, no card; same credits for chat replies, AI calls and call scoring; chat channels)',
  ],
  copy: {
    en: {
      meta: {
        title: 'AI Receptionist for Small Business | Fineguide',
        description:
          'An AI receptionist for small business: it answers your phone on your own number, knows callers from the CRM, takes callback requests and puts people through.',
      },
      hero: {
        eyebrow: 'AI receptionist',
        title: 'An AI receptionist that never',
        titleAccent: ' misses a call.',
        subtitle:
          'An AI phone assistant answers your business number day and night, in the caller’s language, from what you taught it. When a caller needs a person, it puts them through or leaves your team a callback task.',
      },
      definition: {
        heading: 'What is an AI receptionist?',
        body:
          'An AI receptionist is an AI phone assistant that answers a business’s calls by voice, in real time: it greets the caller, answers their questions, takes their request and passes the call or the request to a person. Fineguide’s AI receptionist runs on your own number through Twilio or any SIP account, speaks 14 languages, greets known callers by name from the CRM, saves callback requests as CRM tasks and keeps every call as a transcript.',
      },
      capabilities: {
        eyebrow: 'What it does',
        heading: 'Everything a front desk does on the phone.',
        body:
          'The receptionist is a Fineguide assistant with voice turned on, so it uses the same knowledge, rules and actions as your website chat and messaging apps.',
        items: [
          { term: 'Answers on your own number', desc: 'Connect a Twilio number or your carrier’s or office PBX’s SIP account, then pick which assistant each number rings in Telephony → Number Routing. Your numbers and caller ID stay with your carrier.' },
          { term: 'Knows your business', desc: 'It answers from the knowledge you give it: website pages, documents and questions and answers, plus web search and the custom actions you set up for chat, such as looking up an order. It waits for the real result before it answers.' },
          { term: 'Greets regulars by name', desc: 'Turn on greeting by name, and a caller whose number is saved in your CRM contacts is welcomed by their first name.' },
          { term: 'Speaks the caller’s language', desc: 'Fourteen languages, from English and Spanish to Arabic and Chinese. Give one assistant several, and it replies in whichever the caller speaks. Callers can interrupt it, and it stops to listen.' },
          { term: 'Puts people through', desc: 'A caller who asks for a person is transferred to your team number, at any time or only during your team’s hours.' },
          { term: 'Takes callback requests', desc: 'When nobody can take the call, the request lands on your CRM task board with the caller’s number, their name and a note of what they need, ready for the morning.' },
          { term: 'Your opening hours', desc: 'Answer always, or on a schedule. Outside your hours a call can ring out, be forwarded to another number, or hear your message and leave a callback request.' },
          { term: 'A record of every call', desc: 'Each call is saved as a transcript in the conversation history, next to the same customer’s chats, so your team reads what was said instead of guessing.' },
        ],
      },
      audience: {
        eyebrow: 'Who it is for',
        heading: 'Small businesses that live on the phone.',
        items: [
          { term: 'Clinics, salons and studios', desc: 'Opening hours, prices you publish, directions and “can I come in today?” answered on the spot, with booking requests left as callback tasks for the front desk.' },
          { term: 'Trades and home services', desc: 'Plumbers, electricians, cleaners and movers who are on a job when the phone rings: every caller gets an answer and a callback task with what they need.' },
          { term: 'Shops and online stores', desc: 'Delivery, returns and stock questions answered from your pages, and order look-ups through an action that calls your shop’s system.' },
          { term: 'Agencies and offices', desc: 'Real estate, travel, legal and accounting offices that want every enquiry answered after hours and handed to the right person the next day.' },
        ],
      },
      steps: {
        eyebrow: 'How to start',
        heading: 'From your number to a working receptionist.',
        body: 'You set it up once per number; the assistant you already use for chat does the rest.',
        items: [
          'Create an assistant and give it your website, documents and the questions callers ask most.',
          'Turn on “Answer voice calls”, choose its voice and languages, and write instructions for calls if they should differ from chat.',
          'Connect your Twilio number or SIP account and route the number to the assistant in Telephony → Number Routing.',
          'Set answering hours, the team number for transfers and callback requests.',
          'Call the number yourself, listen, and adjust the knowledge until the answers sound right.',
        ],
      },
      facts: {
        eyebrow: 'Facts',
        heading: 'In numbers and names.',
        items: [
          { term: 'Languages', desc: '14 on calls: English, Romanian, Russian, Spanish, French, German, Italian, Portuguese, Polish, Turkish, Arabic, Japanese, Korean and Chinese.' },
          { term: 'Phone systems', desc: 'Twilio, or any carrier or PBX that gives you a standard SIP account. One number rings one assistant; a number you have not routed is ignored.' },
          { term: 'Cost of a call', desc: '10 credits per answered minute, counted from the moment the call is answered and never while it rings, with a one-minute minimum.' },
          { term: 'No surprise bills', desc: 'A call starts only when your balance covers its first minute, so an empty balance stops calls instead of running up a debt.' },
          { term: 'Plans', desc: 'Start on the Free plan with 200 credits and no card. The same credits pay for chat replies, AI calls and call scoring.' },
        ],
      },
      alternatives: {
        eyebrow: 'How it compares',
        heading: 'AI receptionist, answering service or voicemail?',
        body:
          'A small business usually chooses between three ways to cover the phone. They differ in who answers, when, and what your team gets afterwards.',
        items: [
          { term: 'Voicemail', desc: 'Nobody answers; the caller leaves a message, or hangs up and calls someone else. Your team listens and calls back later.' },
          { term: 'Answering service or virtual receptionist', desc: 'People answer for you, on their shifts, from a script you give them, and pass you messages.' },
          { term: 'AI receptionist', desc: 'Your own number answered at any hour from your own knowledge, in the caller’s language, with transfers to your team, callback tasks in your CRM and a transcript of every call.', path: '/best/ai-voice-agents', label: 'Compare AI voice agents and receptionists' },
        ],
      },
      related: {
        eyebrow: 'Related',
        heading: 'More on AI phone calls',
        links: [
          { path: '/voice-ai', label: 'AI phone answering', desc: 'The AI Telephony module behind the receptionist: numbers, voices, hours and costs.' },
          { path: '/ai-call-center', label: 'AI call center software', desc: 'For teams that also run outbound campaigns and score calls.' },
          { path: '/campaigns', label: 'Call campaigns', desc: 'Outreach, survey and promotion calls placed by the same assistants.' },
          { path: '/crm', label: 'AI CRM', desc: 'The contacts and task board your receptionist writes to.' },
          { path: '/industries/clinics', label: 'AI receptionist for clinics and salons', desc: 'Bookings, opening hours and reminders for appointment businesses.' },
        ],
      },
      faq: {
        heading: 'AI receptionist: common questions',
        items: [
          { q: 'What does an AI receptionist do?', a: 'It answers your business phone by voice, answers callers’ questions from your own knowledge, takes requests as callback tasks and puts callers through to a person when they ask. Every call is saved as a transcript.' },
          { q: 'Can an AI receptionist answer calls on my existing number?', a: 'Yes. Fineguide connects to a Twilio number or any carrier or PBX that gives you a standard SIP account, so you keep your number and caller ID.' },
          { q: 'Is an AI receptionist worth it for a small business?', a: 'If you miss calls while you are with a customer or after hours, it answers every one of them and leaves you a task for each request. You can try it on the Free plan with 200 credits; calls cost 10 credits per answered minute.' },
          { q: 'Can the AI receptionist book appointments?', a: 'On the phone it takes the booking request with the caller’s name, number and preferred time as a callback task for your team. In the website chat an assistant can book directly through actions connected to your booking system.' },
          { q: 'What happens when a caller wants a real person?', a: 'The assistant transfers the call to your team number, at any time or only during team hours. Outside those hours it takes a callback request instead.' },
          { q: 'Does the AI phone assistant speak Spanish?', a: 'Yes. It speaks 14 languages, including Spanish, French, Portuguese and Chinese, and replies in whichever of its languages the caller speaks.' },
          { q: 'Is an AI call bot the same as an AI receptionist?', a: 'They are close. “Call bot” often means a scripted menu, while an AI receptionist holds a natural conversation, understands questions in the caller’s own words and can be interrupted like a person.' },
        ],
      },
      closing: {
        heading: 'Call your own receptionist.',
        body: 'Start on the Free plan, connect a number and call it yourself. Or book a 30-minute demo on your own calls.',
      },
    },

    ro: {
      meta: {
        title: 'Recepționist AI pentru firme mici | Fineguide',
        description:
          'Un recepționist AI pentru firme mici: răspunde la telefon pe numărul firmei, recunoaște apelanții din CRM, preia cereri de apel înapoi și face transferul.',
      },
      hero: {
        eyebrow: 'Recepționist AI',
        title: 'Un recepționist AI care nu',
        titleAccent: ' pierde niciun apel.',
        subtitle:
          'Un asistent telefonic AI răspunde la numărul firmei zi și noapte, în limba apelantului, din ce l-ați învățat. Când apelantul are nevoie de un om, îl transferă sau lasă echipei o sarcină de apel înapoi.',
      },
      definition: {
        heading: 'Ce este un recepționist AI?',
        body:
          'Un recepționist AI este un asistent telefonic AI care răspunde vocal, în timp real, la apelurile unei firme: salută apelantul, îi răspunde la întrebări, îi preia cererea și transmite apelul sau cererea unui om. Recepționistul AI Fineguide lucrează pe numărul dumneavoastră prin Twilio sau orice cont SIP, vorbește 14 limbi, îi salută pe nume pe apelanții cunoscuți din CRM, salvează cererile de apel înapoi ca sarcini în CRM și păstrează fiecare apel ca transcriere.',
      },
      capabilities: {
        eyebrow: 'Ce face',
        heading: 'Tot ce face o recepție la telefon.',
        body:
          'Recepționistul este un asistent Fineguide cu vocea pornită, așa că folosește aceleași cunoștințe, reguli și acțiuni ca chatul de pe site și aplicațiile de mesagerie.',
        items: [
          { term: 'Răspunde pe numărul dumneavoastră', desc: 'Conectați un număr Twilio sau contul SIP al operatorului ori al centralei de birou, apoi alegeți, la direcționarea numerelor din secțiunea Telefonie, asistentul la care sună fiecare număr. Numerele și ID-ul apelantului rămân la operatorul dumneavoastră.' },
          { term: 'Vă cunoaște afacerea', desc: 'Răspunde din cunoștințele pe care i le dați: pagini de site, documente și întrebări cu răspunsuri, plus căutarea pe web și acțiunile personalizate create pentru chat, de exemplu căutarea unei comenzi. Așteaptă rezultatul real înainte să răspundă.' },
          { term: 'Îi salută pe clienții fideli pe nume', desc: 'Porniți salutul pe nume, iar un apelant al cărui număr este salvat în contactele din CRM este întâmpinat cu prenumele lui.' },
          { term: 'Vorbește limba apelantului', desc: 'Paisprezece limbi, de la engleză și spaniolă la arabă și chineză. Dați-i unui asistent mai multe, iar el răspunde în cea pe care o vorbește apelantul. Apelantul îl poate întrerupe, iar asistentul se oprește să asculte.' },
          { term: 'Face legătura cu un om', desc: 'Un apelant care cere un om este transferat la numărul echipei, oricând sau doar în programul echipei.' },
          { term: 'Preia cereri de apel înapoi', desc: 'Când nimeni nu poate prelua apelul, cererea ajunge pe tabla de sarcini din CRM cu numărul apelantului, numele lui și o notă despre ce are nevoie, gata pentru dimineață.' },
          { term: 'Programul dumneavoastră', desc: 'Răspunde mereu sau după program. În afara programului, apelul poate suna până se închide, poate fi redirecționat la alt număr sau poate auzi mesajul dumneavoastră și lăsa o cerere de apel înapoi.' },
          { term: 'Fiecare apel rămâne scris', desc: 'Fiecare apel este salvat ca transcriere în istoricul conversației, lângă chaturile aceluiași client, așa că echipa citește ce s-a spus în loc să ghicească.' },
        ],
      },
      audience: {
        eyebrow: 'Pentru cine este',
        heading: 'Firme mici care trăiesc din telefon.',
        items: [
          { term: 'Clinici, saloane și studiouri', desc: 'Programul, prețurile pe care le publicați, cum se ajunge și „pot veni azi?” primesc răspuns pe loc, iar cererile de programare rămân ca sarcini de apel înapoi pentru recepție.' },
          { term: 'Meșteri și servicii la domiciliu', desc: 'Instalatori, electricieni, firme de curățenie și de mutări care sunt la lucru când sună telefonul: fiecare apelant primește un răspuns și o sarcină de apel înapoi cu ce îi trebuie.' },
          { term: 'Magazine și magazine online', desc: 'Întrebările despre livrare, retururi și stoc primesc răspuns din paginile dumneavoastră, iar comenzile se caută printr-o acțiune care apelează sistemul magazinului.' },
          { term: 'Agenții și birouri', desc: 'Birourile imobiliare, de turism, juridice și de contabilitate care vor ca fiecare solicitare să primească răspuns și după program și să ajungă a doua zi la omul potrivit.' },
        ],
      },
      steps: {
        eyebrow: 'Cum începeți',
        heading: 'De la număr la un recepționist care lucrează.',
        body: 'Configurați o dată pentru fiecare număr; restul îl face asistentul pe care îl folosiți deja în chat.',
        items: [
          'Creați un asistent și dați-i site-ul, documentele și întrebările pe care le pun cel mai des apelanții.',
          'Porniți răspunsul la apeluri vocale, alegeți vocea și limbile și scrieți instrucțiuni pentru apeluri dacă trebuie să difere de chat.',
          'Conectați numărul Twilio sau contul SIP și direcționați numărul către asistent din secțiunea Telefonie.',
          'Setați programul de răspuns, numărul echipei pentru transferuri și cererile de apel înapoi.',
          'Sunați chiar dumneavoastră la număr, ascultați și ajustați cunoștințele până când răspunsurile sună bine.',
        ],
      },
      facts: {
        eyebrow: 'Date concrete',
        heading: 'În cifre și nume.',
        items: [
          { term: 'Limbi', desc: '14 la apeluri: engleză, română, rusă, spaniolă, franceză, germană, italiană, portugheză, poloneză, turcă, arabă, japoneză, coreeană și chineză.' },
          { term: 'Sisteme de telefonie', desc: 'Twilio sau orice operator ori centrală care vă dă un cont SIP standard. Un număr sună la un singur asistent; un număr nedirecționat este ignorat.' },
          { term: 'Costul unui apel', desc: '10 credite pe minut cu răspuns, socotite din momentul în care se răspunde și niciodată cât timp sună, cu un minim de un minut.' },
          { term: 'Fără facturi surpriză', desc: 'Un apel începe doar dacă soldul acoperă primul minut, așa că un sold gol oprește apelurile în loc să facă datorii.' },
          { term: 'Planuri', desc: 'Începeți pe planul Free cu 200 de credite, fără card. Aceleași credite plătesc răspunsurile din chat, apelurile AI și evaluarea apelurilor.' },
        ],
      },
      alternatives: {
        eyebrow: 'Cum se compară',
        heading: 'Recepționist AI, serviciu de preluare a apelurilor sau mesagerie vocală?',
        body:
          'O firmă mică alege de obicei între trei moduri de a acoperi telefonul. Ele diferă prin cine răspunde, când și ce primește echipa după aceea.',
        items: [
          { term: 'Mesageria vocală', desc: 'Nu răspunde nimeni; apelantul lasă un mesaj sau închide și sună pe altcineva. Echipa ascultă și sună înapoi mai târziu.' },
          { term: 'Serviciu de preluare a apelurilor sau recepționist virtual', desc: 'Răspund oameni în locul dumneavoastră, în turele lor, după un script pe care li-l dați, și vă transmit mesajele.' },
          { term: 'Recepționist AI', desc: 'Numărul dumneavoastră primește răspuns la orice oră, din propriile cunoștințe, în limba apelantului, cu transfer către echipă, sarcini de apel înapoi în CRM și transcrierea fiecărui apel.', path: '/best/ai-voice-agents', label: 'Comparați agenții vocali AI și recepționiștii AI' },
        ],
      },
      related: {
        eyebrow: 'Legate',
        heading: 'Mai multe despre apelurile AI',
        links: [
          { path: '/voice-ai', label: 'Răspuns la telefon cu AI', desc: 'Modulul de telefonie AI din spatele recepționistului: numere, voci, program și costuri.' },
          { path: '/ai-call-center', label: 'Soft call center cu AI', desc: 'Pentru echipele care derulează și campanii de apeluri și evaluează apelurile.' },
          { path: '/campaigns', label: 'Campanii de apeluri', desc: 'Apeluri de prospectare, sondaj și promoție făcute de aceiași asistenți.' },
          { path: '/crm', label: 'CRM cu AI', desc: 'Contactele și tabla de sarcini în care scrie recepționistul.' },
          { path: '/industries/clinics', label: 'Recepționist AI pentru clinici și saloane', desc: 'Programări, program de lucru și mementouri pentru afacerile cu programare.' },
        ],
      },
      faq: {
        heading: 'Recepționist AI: întrebări frecvente',
        items: [
          { q: 'Ce face un recepționist AI?', a: 'Răspunde vocal la telefonul firmei, răspunde la întrebările apelanților din propriile cunoștințe, preia cererile ca sarcini de apel înapoi și face legătura cu un om când apelantul o cere. Fiecare apel este salvat ca transcriere.' },
          { q: 'Poate un recepționist AI să răspundă pe numărul pe care îl am deja?', a: 'Da. Fineguide se conectează la un număr Twilio sau la orice operator ori centrală care vă dă un cont SIP standard, așa că vă păstrați numărul și ID-ul apelantului.' },
          { q: 'Merită un recepționist AI pentru o firmă mică?', a: 'Dacă pierdeți apeluri cât sunteți cu un client sau după program, el răspunde la fiecare și vă lasă o sarcină pentru fiecare cerere. Îl puteți încerca pe planul Free cu 200 de credite; apelurile costă 10 credite pe minut cu răspuns.' },
          { q: 'Poate recepționistul AI să facă programări?', a: 'La telefon preia cererea de programare cu numele, numărul și ora preferată a apelantului ca sarcină de apel înapoi pentru echipă. În chatul de pe site, un asistent poate face programarea direct, prin acțiuni conectate la sistemul dumneavoastră de programări.' },
          { q: 'Ce se întâmplă când apelantul vrea un om?', a: 'Asistentul transferă apelul la numărul echipei, oricând sau doar în programul echipei. În afara acestui program, preia în schimb o cerere de apel înapoi.' },
          { q: 'Vorbește asistentul telefonic AI și rusă?', a: 'Da. Vorbește 14 limbi, inclusiv română, rusă, engleză și spaniolă, și răspunde în limba pe care o vorbește apelantul, dintre cele pe care le are.' },
          { q: 'Un call bot AI este același lucru cu un recepționist AI?', a: 'Sunt apropiate. „Call bot” înseamnă adesea un meniu cu script, pe când un recepționist AI poartă o conversație firească, înțelege întrebările spuse cu vorbele apelantului și poate fi întrerupt ca un om.' },
        ],
      },
      closing: {
        heading: 'Sunați-vă propriul recepționist.',
        body: 'Începeți pe planul Free, conectați un număr și sunați chiar dumneavoastră. Sau programați o prezentare de 30 de minute pe propriile apeluri.',
      },
    },

    ru: {
      meta: {
        title: 'ИИ-администратор на телефоне для бизнеса | Fineguide',
        description:
          'ИИ-администратор для малого бизнеса: отвечает на звонки на вашем номере, узнаёт клиентов из CRM, принимает заявки на перезвон и соединяет с сотрудником.',
      },
      hero: {
        eyebrow: 'ИИ-администратор',
        title: 'ИИ-администратор, который',
        titleAccent: ' не пропускает звонков.',
        subtitle:
          'ИИ-ассистент отвечает на номер вашей компании днём и ночью, на языке звонящего, по тому, чему вы его научили. Когда нужен человек, он соединяет с сотрудником или оставляет команде задачу перезвонить.',
      },
      definition: {
        heading: 'Что такое ИИ-администратор на телефоне?',
        body:
          'ИИ-администратор (AI receptionist) — это голосовой ИИ-ассистент, который в реальном времени отвечает на звонки компании: приветствует звонящего, отвечает на вопросы, принимает заявку и передаёт звонок или заявку человеку. ИИ-администратор Fineguide работает на вашем номере через Twilio или любой SIP-аккаунт, говорит на 14 языках, приветствует знакомых клиентов по имени из CRM, сохраняет заявки на перезвон как задачи в CRM и хранит каждый звонок в виде расшифровки.',
      },
      capabilities: {
        eyebrow: 'Что он делает',
        heading: 'Всё, что делает ресепшен по телефону.',
        body:
          'Администратор — это ассистент Fineguide с включённым голосом, поэтому он использует те же знания, правила и действия, что и чат на сайте и мессенджеры.',
        items: [
          { term: 'Отвечает на вашем номере', desc: 'Подключите номер Twilio или SIP-аккаунт вашего оператора или офисной АТС и в разделе телефонии выберите, на какого ассистента звонит каждый номер. Номера и определитель остаются у вашего оператора.' },
          { term: 'Знает ваш бизнес', desc: 'Отвечает по материалам, которые вы ему дали: страницы сайта, документы, вопросы и ответы, а также поиск в интернете и собственные действия, настроенные для чата, например поиск заказа. Перед ответом он дожидается настоящего результата.' },
          { term: 'Узнаёт постоянных клиентов', desc: 'Включите приветствие по имени, и звонящего, чей номер сохранён в контактах CRM, ассистент встретит по имени.' },
          { term: 'Говорит на языке звонящего', desc: 'Четырнадцать языков, от английского и испанского до арабского и китайского. Дайте одному ассистенту несколько, и он ответит на том, на котором говорит звонящий. Его можно перебить, и он замолчит, чтобы выслушать.' },
          { term: 'Соединяет с человеком', desc: 'Звонящего, который просит человека, ассистент переводит на номер вашей команды — в любое время или только в её рабочие часы.' },
          { term: 'Принимает заявки на перезвон', desc: 'Когда ответить некому, заявка попадает на доску задач CRM с номером звонящего, его именем и заметкой о том, что ему нужно, — к утру всё готово.' },
          { term: 'Ваши часы работы', desc: 'Отвечать всегда или по расписанию. В нерабочее время звонок может просто звонить, переадресоваться на другой номер или услышать ваше сообщение и оставить заявку на перезвон.' },
          { term: 'Запись каждого разговора', desc: 'Каждый звонок сохраняется как расшифровка в истории диалога рядом с чатами того же клиента, и команда читает, что было сказано, а не гадает.' },
        ],
      },
      audience: {
        eyebrow: 'Для кого',
        heading: 'Для малого бизнеса, который живёт на телефоне.',
        items: [
          { term: 'Клиники, салоны и студии', desc: 'Часы работы, опубликованные цены, как добраться и «можно прийти сегодня?» — ответ сразу, а заявки на запись остаются задачами на перезвон для администратора.' },
          { term: 'Мастера и услуги на дому', desc: 'Сантехники, электрики, клининг и переезды, которые на объекте, когда звонит телефон: каждый звонящий получает ответ и задачу на перезвон с тем, что ему нужно.' },
          { term: 'Магазины и интернет-магазины', desc: 'Вопросы о доставке, возврате и наличии — по вашим страницам, а заказы ищутся через действие, которое обращается к системе магазина.' },
          { term: 'Агентства и офисы', desc: 'Агентства недвижимости и путешествий, юридические и бухгалтерские компании, которым нужно, чтобы на каждое обращение отвечали и после работы, а на следующий день оно попадало к нужному человеку.' },
        ],
      },
      steps: {
        eyebrow: 'С чего начать',
        heading: 'От номера до работающего администратора.',
        body: 'Настройка — один раз на каждый номер; остальное делает ассистент, которого вы уже используете в чате.',
        items: [
          'Создайте ассистента и дайте ему сайт, документы и вопросы, которые звонящие задают чаще всего.',
          'Включите ответ на голосовые звонки, выберите голос и языки и напишите инструкции для звонков, если они должны отличаться от чата.',
          'Подключите номер Twilio или SIP-аккаунт и направьте номер на ассистента в разделе телефонии.',
          'Задайте часы ответа, номер команды для перевода и заявки на перезвон.',
          'Позвоните на номер сами, послушайте и дополните знания, пока ответы не зазвучат как надо.',
        ],
      },
      facts: {
        eyebrow: 'Факты',
        heading: 'В цифрах и названиях.',
        items: [
          { term: 'Языки', desc: '14 на звонках: английский, румынский, русский, испанский, французский, немецкий, итальянский, португальский, польский, турецкий, арабский, японский, корейский и китайский.' },
          { term: 'Телефония', desc: 'Twilio или любой оператор или АТС, которые дают стандартный SIP-аккаунт. Один номер звонит на одного ассистента; номер без маршрута игнорируется.' },
          { term: 'Стоимость звонка', desc: '10 кредитов за минуту разговора, считая с момента ответа и никогда во время гудков, минимум одна минута.' },
          { term: 'Без неожиданных счетов', desc: 'Звонок начинается, только если баланс покрывает его первую минуту, поэтому пустой баланс останавливает звонки, а не уводит в долг.' },
          { term: 'Тарифы', desc: 'Начните с бесплатного тарифа: 200 кредитов, без карты. Те же кредиты оплачивают ответы в чате, ИИ-звонки и оценку звонков.' },
        ],
      },
      alternatives: {
        eyebrow: 'Сравнение',
        heading: 'ИИ-администратор, служба приёма звонков или автоответчик?',
        body:
          'Малый бизнес обычно выбирает из трёх способов закрыть телефон. Они различаются тем, кто отвечает, когда и что команда получает после звонка.',
        items: [
          { term: 'Автоответчик', desc: 'Никто не отвечает; звонящий оставляет сообщение или кладёт трубку и звонит другим. Команда прослушивает и перезванивает позже.' },
          { term: 'Служба приёма звонков или виртуальный секретарь', desc: 'За вас отвечают люди, в свои смены, по сценарию, который вы им дали, и передают вам сообщения.' },
          { term: 'ИИ-администратор', desc: 'Ваш номер отвечает в любое время по вашим собственным знаниям, на языке звонящего, с переводом на команду, задачами на перезвон в CRM и расшифровкой каждого звонка.', path: '/best/ai-voice-agents', label: 'Сравнить голосовых ИИ-агентов и ИИ-администраторов' },
        ],
      },
      related: {
        eyebrow: 'По теме',
        heading: 'Ещё об ИИ-звонках',
        links: [
          { path: '/voice-ai', label: 'Ответ на звонки с ИИ', desc: 'Модуль ИИ-телефонии, на котором работает администратор: номера, голоса, часы и стоимость.' },
          { path: '/ai-call-center', label: 'ПО для колл-центра с ИИ', desc: 'Для команд, которые ещё и ведут обзвоны и оценивают звонки.' },
          { path: '/campaigns', label: 'Обзвоны', desc: 'Исходящие звонки для привлечения, опросов и промо от тех же ассистентов.' },
          { path: '/crm', label: 'CRM с ИИ', desc: 'Контакты и доска задач, куда пишет администратор.' },
          { path: '/industries/clinics', label: 'ИИ-администратор для клиник и салонов', desc: 'Записи, часы работы и напоминания для бизнеса по записи.' },
        ],
      },
      faq: {
        heading: 'ИИ-администратор: частые вопросы',
        items: [
          { q: 'Что делает ИИ-администратор?', a: 'Отвечает голосом на телефон компании, отвечает на вопросы звонящих по вашим знаниям, принимает заявки как задачи на перезвон и соединяет с человеком, когда звонящий просит. Каждый звонок сохраняется как расшифровка.' },
          { q: 'Может ли ИИ-администратор отвечать на моём текущем номере?', a: 'Да. Fineguide подключается к номеру Twilio или к любому оператору или АТС, которые дают стандартный SIP-аккаунт, так что номер и определитель остаются вашими.' },
          { q: 'Стоит ли ИИ-администратор того для малого бизнеса?', a: 'Если вы пропускаете звонки, пока заняты клиентом или после работы, он ответит на каждый и оставит вам задачу по каждой заявке. Попробовать можно на бесплатном тарифе с 200 кредитами; звонок стоит 10 кредитов за минуту разговора.' },
          { q: 'Может ли ИИ-администратор записывать клиентов?', a: 'По телефону он принимает заявку на запись с именем, номером и удобным временем звонящего как задачу на перезвон для команды. В чате на сайте ассистент может записать клиента сам — через действия, подключённые к вашей системе записи.' },
          { q: 'Что происходит, когда звонящий хочет поговорить с человеком?', a: 'Ассистент переводит звонок на номер вашей команды — в любое время или только в её рабочие часы. Вне этих часов он принимает заявку на перезвон.' },
          { q: 'Говорит ли голосовой ИИ-ассистент по-русски?', a: 'Да. Он говорит на 14 языках, включая русский, румынский, английский и испанский, и отвечает на том из своих языков, на котором говорит звонящий.' },
          { q: 'Голосовой бот и ИИ-администратор — одно и то же?', a: 'Почти. «Голосовым ботом» часто называют меню по сценарию, а ИИ-администратор ведёт естественный разговор, понимает вопросы, заданные своими словами, и его можно перебить, как человека.' },
        ],
      },
      closing: {
        heading: 'Позвоните своему администратору.',
        body: 'Начните с бесплатного тарифа, подключите номер и позвоните на него сами. Или запишитесь на 30-минутную демонстрацию на ваших звонках.',
      },
    },
  },
};

export default solution;
