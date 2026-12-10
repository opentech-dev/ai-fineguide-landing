import type { Translations } from './types';

export const ro: Translations = {
  // --- Navbar ---
  nav: {
    overview: 'Acasă',
    platform: 'Platformă',
    assistants: 'Asistenți AI',
    crm: 'CRM',
    voiceQa: 'Voice QA',
    voiceAi: 'Telefonie AI',
    workspace: 'Workspace',
    // Secțiuni pe pagina principală, nu pagini separate. Legate din footer ca
    // modulele din spatele lor să fie accesibile altfel decât prin derulare.
    messages: 'Mesaje și Inbox',
    campaigns: 'Campanii',
    automations: 'Automatizări',
    pricing: 'Prețuri',
    enterprise: 'Enterprise',
    partners: 'Parteneri',
    contact: 'Contact',
    blog: 'Blog',
    signIn: 'Autentificare',
    dashboard: 'Dashboard',
    menuLabel: 'Meniu',
  },

  // --- Footer ---
  footer: {
    tagline: 'Platforma de nouă generație care reunește conversațiile, CRM-ul, apelurile și workspace-ul pe o singură fundație, construită nativ pe AI.',
    product: 'Produs',
    company: 'Companie',
    about: 'Despre noi',
    compare: 'Comparații',
    scheduleDemo: 'Programează un demo',
    enterprise: 'Enterprise',
    partners: 'Parteneri',
    contact: 'Contact',
    privacy: 'Confidențialitate',
    terms: 'Termeni',
    copyright: 'Toate drepturile rezervate.',
  },

  // --- Homepage meta ---
  indexMeta: {
    title: 'Fineguide | CRM cu AI și automatizare pentru afaceri',
    description:
      'CRM cu inteligență artificială: asistenți AI pe site și în mesagerie, oportunități, sarcini, inbox comun, apeluri AI și evaluarea apelurilor. Începe gratuit.',
  },

  // --- Hero ---
  hero: {
    title: 'Transformă felul în care afacerea ta comunică cu clienții.',
    subtitle:
      'Conversațiile, CRM-ul, canalele și fluxurile de lucru, reunite într-o singură platformă construită pe AI de la bun început.',
    ctaPrimary: 'Începe acum',
    ctaSecondary: 'Programează un demo',
  },

  // --- Photography alt text ---
  photos: {
    teamOffice: 'Colegi care discută la o masă comună, într-un birou open space',
    channelsPhone: 'Un client care scrie unei companii de pe telefon',
    agentHeadset: 'Un agent de suport în timpul unui apel, la biroul său',
    tabletReview: 'Analiza rapoartelor pe tabletă',
  },

  // --- Overview intro ---
  overview: {
    eyebrow: 'Platforma',
    body:
      'Fineguide reunește într-o singură platformă asistenții AI, CRM-ul, telefonia, canalele de chat și workspace-ul echipei. Fiecare conversație, fișă de client, apel și document intern sunt conectate în același sistem.',
    modules: [
      {
        name: 'Asistenți',
        desc: 'AI care răspunde clienților pe web, WhatsApp, Telegram, Instagram, Messenger, Slack și Discord.',
      },
      {
        name: 'CRM',
        desc: 'Contacte, companii, tranzacții și pipeline-uri, sarcini, verificarea dublurilor și rapoarte de vânzări.',
      },
      {
        name: 'Voice',
        desc: 'Controlul calității pe fiecare apel, plus agenți AI pentru apeluri primite și efectuate.',
      },
      {
        name: 'Mesaje',
        desc: 'Fiecare conversație gestionată de asistenți, într-un inbox de echipă cu coadă de rutare, predare către un om și rapoarte proprii.',
      },
      {
        name: 'Inbox',
        desc: 'Email adevărat: conectează-ți propriile căsuțe și domenii prin IMAP și SMTP, cu reguli de rutare.',
      },
      {
        name: 'Workspace',
        desc: 'Documente, decizii și cunoștințe de echipă, alături de fișa clientului.',
      },
      {
        name: 'Automatizări',
        desc: 'Automatizări n8n, pe o instanță găzduită de Fineguide pentru tine sau pe propria ta instanță, plus acțiuni pentru asistenți și webhook-uri care leagă Fineguide de restul aplicațiilor tale.',
      },
      {
        name: 'QA & Analytics',
        desc: 'Evaluează fiecare interacțiune, urmărește performanța echipelor și descoperă ce merită îmbunătățit.',
      },
    ],
  },

  // --- Assistants spread ---
  assistantsSpread: {
    eyebrow: 'Asistenți',
    title: 'AI care gestionează fiecare conversație.',
    body:
      'Pune la lucru asistenți care învață din documentele tale, respectă regulile tale și notează ce contează. Îi întâmpină pe clienți pe toate canalele pe care ești prezent și transformă fiecare conversație în date structurate, gata de folosit de echipa ta.',
    features: [
      'Canale: Web · WhatsApp · Telegram · Instagram · Messenger · Slack · Discord',
      'Cunoștințe din URL-uri, documente și PDF-uri',
      'Personalitate, voce și reguli de escaladare configurabile',
      'Extrage intenția și datele clientului direct în lead-urile din CRM',
      'Monitorizarea conversațiilor în timp real, rapoarte și feedback continuu',
    ],
    screenshotAlt: 'Dashboard analytics asistenți Fineguide',
  },

  // --- CRM spread ---
  crmSpread: {
    eyebrow: 'CRM',
    title: 'O singură fișă a clientului. Toată echipa. Toate conversațiile.',
    body:
      'Vânzările văd tranzacția. Suportul vede tichetul. Call center-ul vede coada. Toată lumea vede același client, același istoric și același context, fără exporturi și importuri între aplicații.',
    features: [
      'Pipeline-uri și etape, vizualizări Kanban și tabel',
      'Sarcini, responsabili și termene',
      'Fișe de companie cu email și istoric propriu',
      'Verificarea dublurilor, cu un om care confirmă fiecare unire',
      'Câmpuri personalizate completate automat de asistenți',
    ],
    screenshotAlt: 'Ilustrație a unei fișe de client legate de o conversație, un grafic, o sarcină, o înregistrare de apel și o companie',
  },

  // --- Voice spread (dark) ---
  voiceSpread: {
    eyebrow: 'Voice',
    title: 'Fiecare apel, evaluat și structurat.',
    body:
      'Voice QA evaluează apelurile automat, pe departamente, după regulile tale și în limbile pe care le vorbește echipa ta. Cu Telefonia AI, aceiași asistenți care îți gestionează chatul răspund și la telefon.',
    features: [
      'Transcriere și evaluare automată pe fiecare apel',
      'Criterii de evaluare și ponderi pentru fiecare departament',
      'Feedback pentru agenți și dashboard-uri cu evoluția în timp',
      'Se conectează la sistemul tău de telefonie prin SIP',
      'Agenți AI în apeluri reale, primite și efectuate',
    ],
    screenshotAlt: 'Ilustrație: o înregistrare de apel devine transcriere și apoi un scor',
  },

  // --- Mesaje și Inbox ---
  conversations: {
    eyebrow: 'Mesaje și Inbox',
    title: 'Fiecare conversație ajunge acolo unde un om o poate prelua.',
    body:
      'Chatul și emailul ajung într-un singur inbox al echipei, cu o coadă de rutare, reguli și departamente în spate. Asistentul rezolvă ce poate; când nu mai poate, un coleg are deja în față conversația și fișa clientului.',
    linkLabel: 'Descoperă Mesaje și Inbox',
  },
  // --- Campanii (telefonie outbound) ---
  campaigns: {
    eyebrow: 'Campanii',
    title: 'Campanii de apeluri care se derulează singure.',
    body:
      'Creează o audiență, alege scopul apelului și lasă asistenții să parcurgă lista. Testează mai întâi pe numărul tău, urmărește campania în timp real și pune-o pe pauză oricând.',
    linkLabel: 'Descoperă campaniile',
  },

  // --- Workspace + Automations ---
  workspaceAutomations: {
    workspace: {
      eyebrow: 'Workspace',
      title: 'Documentele echipei, lângă fișa clientului.',
      body:
        'Un editor bazat pe blocuri pentru playbook-uri, brief-uri și cunoștințe de echipă, conectat la aceleași contacte și clienți cu care echipa ta lucrează deja.',
      features: [
        'Editor cu blocuri și comenzi slash',
        'Foldere ierarhice, reorganizate prin drag-and-drop',
        'Căutare după titlul documentului',
        'Coș de gunoi cu recuperare',
      ],
    },
    automations: {
      eyebrow: 'Automatizări',
      title: 'Leagă Fineguide de restul aplicațiilor tale.',
      body:
        'Rulezi automatizări n8n pe o instanță găzduită de Fineguide pentru tine sau o conectezi pe cea pe care o folosești deja. Le dai asistenților acțiuni care apelează propriile tale sisteme și trimiți ce se întâmplă într-o conversație către orice adresă care primește webhook-uri.',
      linkLabel: 'Descoperă automatizările',
      features: [
        'O instanță n8n găzduită de Fineguide pentru tine sau propria ta instanță, conectată la cont',
        'Imporți ca acțiune a asistentului un workflow n8n care pornește de la un webhook',
        'Acțiuni personalizate create dintr-o comandă cURL lipită, cu secrete salvate și un panou de test',
        'Webhook-uri pentru mesaje, sesiuni, tichete, evaluări și informațiile colectate',
        'Formularele trimise prin Facebook Lead Ads, transmise mai departe ca eveniment webhook',
        'Sute de integrări gata făcute prin n8n',
      ],
    },
  },

  // --- Numbers ---
  numbers: {
    eyebrow: 'În cifre',
    items: [
      {
        figure: '1.500+',
        prose: 'de conversații în noiembrie 2026 în care un client a scris unei firme și asistentul ei Fineguide i-a răspuns. Conturile noastre de test nu sunt numărate.',
      },
      {
        figure: '24/7',
        prose: 'asistenți care răspund pe fiecare canal conectat, inclusiv noaptea și în weekend.',
      },
      {
        figure: '30',
        prose: 'de limbi pentru rapoartele de calitate a apelurilor. Apelurile telefonice AI vorbesc 14, iar widgetul de chat de pe site este disponibil în 24.',
      },
      {
        figure: 'O singură',
        prose: 'platformă în locul celor șapte aplicații pe care altfel le-ai lega cu sârmă.',
      },
    ],
  },

  // --- Industries ---
  industries: {
    eyebrow: 'Gândit pentru',
    body:
      'Cu Fineguide, echipele de vânzări califică lead-urile mai repede. Echipele de suport fac față volumelor mari fără să angajeze mai mulți oameni. Call center-ele evaluează fiecare apel și îndrumă agenții pe baza dovezilor din spatele fiecărei note. Echipele de customer success păstrează o imagine unitară a fiecărui cont, pe toate canalele.',
    audiences: 'Vânzări · Suport · Customer success · Operațiuni call center',
  },

  // --- Integrations ribbon ---
  security: {
    eyebrow: 'Securitate',
    title: 'Datele tale, în condițiile tale.',
    body:
      'Când ai nevoie, Fineguide poate fi instalat pe propria ta infrastructură, printr-un contract enterprise, așa că tu decizi ce iese din rețeaua ta. Te sprijinim și la evaluările de conformitate și auditurile de securitate.',
    linkLabel: 'Vezi opțiunile Enterprise',
  },

  moduleLinks: {
    assistants: 'Descoperă Asistenții',
    crm: 'Descoperă CRM-ul',
  },

  integrationsRibbon: {
    eyebrow: 'Se integrează cu aplicațiile pe care le folosești deja',
    items: [
      'WhatsApp',
      'Telegram',
      'Instagram',
      'Messenger',
      'Slack',
      'Discord',
      'AmoCRM',
      'Kommo',
      'Zendesk',
      'HelpScout',
      'n8n',
    ],
  },

  // --- Final CTA ---
  finalCta: {
    heading: 'Gata să aduci totul într-un singur loc?',
    body:
      'Vezi în 30 de minute cum ar funcționa Fineguide în afacerea ta.',
    ctaPrimary: 'Începe acum',
    ctaSecondary: 'Vorbește cu echipa de vânzări',
  },

  // --- AI Assistants page ---
  assistantsPage: {
    meta: {
      title: 'Asistenți AI pentru WhatsApp, Telegram și web | Fineguide',
      description:
        'Asistenți AI care învață din documentele tale, respectă regulile tale și rețin ce contează, pe web, WhatsApp, Telegram, Instagram, Messenger, Slack și Discord.',
    },
    hero: {
      title: 'Asistenți AI care gestionează',
      titleAccent: ' conversațiile.',
      subtitle:
        'Asistenți care învață din documentele tale, respectă regulile tale și notează ce contează, pe toate canalele pe care ești prezent.',
      ctaPrimary: 'Începe acum',
      ctaSecondary: 'Programează un demo',
    },
    intro: {
      eyebrow: 'Modulul Asistenți',
      body:
        'Fiecare asistent este un AI configurabil care întâmpină clienții, răspunde la întrebări, califică lead-uri și scrie date structurate în CRM. Tu decizi ce știe, cum vorbește, când predă conversația unui om și ce informații reține, apoi îl activezi pe canalele pe care clienții tăi le folosesc deja.',
      screenshotAlt: 'Analytics asistent Fineguide, sesiuni, satisfacție, sentiment',
    },
    channels: {
      eyebrow: 'Canale',
      heading: 'Un singur asistent. Toate canalele.',
      body:
        'Îl configurezi o singură dată. Asistentul apare acolo unde sunt clienții tăi: în widgetul de pe site, în inboxurile rețelelor sociale, în aplicațiile de mesagerie și, prin integrările CRM, chiar în aplicațiile pe care echipa ta le folosește deja.',
      groups: [
        {
          label: 'Direct',
          items: 'Widget web · WhatsApp · Telegram · Instagram · Messenger · Slack · Discord',
        },
        {
          label: 'Integrări CRM',
          items: 'AmoCRM · Kommo',
        },
      ],
    },
    configuration: {
      eyebrow: 'Configurare',
      heading: 'Ajustează fiecare detaliu.',
      body:
        'Setările implicite funcționează din prima. Când ai nevoie de mai mult, poți ajusta personalitatea, cunoștințele, vocea, extragerea datelor, acțiunile și predarea către un om.',
      blocks: [
        {
          title: 'Personalitate',
          body:
            'Prompt de sistem, stil de comunicare și nivel de detaliu. Adaugă tonul brandului tău sau limitează asistentul la un anumit rol.',
        },
        {
          title: 'Bază de cunoștințe',
          body:
            'Încarcă documente, adaugă URL-uri sau atașează PDF-uri. Asistentul răspunde din cunoștințele pe care i le dai, iar tu îl poți limita doar la ce a învățat de la tine.',
        },
        {
          title: 'Voce',
          body:
            'Vocea cu care vorbește asistentul în apelurile telefonice și în modul de conversație vocală al widgetului de pe site. Alege o voce anume sau doar genul vocii, masculină ori feminină, și ascultă cum sună înainte de lansare.',
        },
        {
          title: 'Variabile de sesiune',
          body:
            'Definește câmpurile pe care asistentul le extrage din conversație (nume, intenție, buget, problemă) și ele ajung automat în lead-urile din CRM.',
        },
        {
          title: 'Acțiuni',
          body:
            'Apelează propriile tale sisteme direct din conversație: o acțiune HTTP creată dintr-o comandă cURL lipită sau un workflow n8n importat ca acțiune. Programează întâlniri prin propriul tău sistem de programări, deschide tichete, transferă conversația unui coleg.',
        },
        {
          title: 'Predare către un coleg',
          body:
            'Conversația trece la un om, după reguli clare, când clientul cere asta sau când asistentul ajunge la limitele stabilite de tine.',
        },
      ],
    },
    extraction: {
      eyebrow: 'De la conversație la CRM',
      heading: 'Fiecare chat devine o fișă structurată.',
      body:
        'Ce făcea înainte un agent, copiind notițe din chat într-un tabel, se întâmplă acum automat, cât conversația este încă în desfășurare.',
      steps: [
        'Clientul începe o conversație pe orice canal conectat',
        'Asistentul identifică intenția, extrage câmpurile pe care le-ai definit și răspunde pe baza informațiilor tale',
        'Un lead este creat în CRM, sau fuzionat cu un contact existent, fără introducere manuală',
        'Câmpurile personalizate completează lead-ul, așa că datele pot fi căutate, segmentate și folosite în automatizări',
        'Conversațiile în desfășurare se adună într-un singur loc, iar rapoartele se grupează pe asistent, canal și perioadă',
      ],
    },
    leadAnatomy: {
      eyebrow: 'Anatomia unui lead',
      heading: 'Un lead înseamnă mai mult decât un nume și un număr de telefon.',
      body:
        'Asistenții rețin automat informațiile care contează pentru tine, pe fiecare canal. Datele de identificare sunt incluse. Câmpurile personalizate, precum bugetul, serviciul solicitat sau data mutării, le definești tu, pentru afacerea ta.',
      card: {
        title: 'Lead #4218',
        meta: 'WhatsApp · acum 2 minute',
        fields: [
          { label: 'Nume', value: 'Maria Popescu', ai: false },
          { label: 'Telefon', value: '+40 720 123 456', ai: false },
          { label: 'Email', value: 'maria.p@example.com', ai: false },
          { label: 'Serviciu solicitat', value: 'Voice QA · 5 agenți', ai: true },
          { label: 'Buget', value: '€2.000 - €4.000 / lună', ai: true },
          { label: 'Intenție', value: 'Prețuri și demo', ai: true },
          { label: 'Etapă', value: 'Calificat', ai: false },
          { label: 'Următoarea acțiune', value: 'Programare apel', ai: false },
        ],
        footerLabel: 'AI',
        footerNote:
          'Câmpurile marcate AI sunt completate de asistent pe baza conversației. Le poți defini pe ale tale în configurarea asistentului.',
      },
      industries: {
        heading: 'Fiecare afacere, alte câmpuri.',
        body: 'Ce captezi depinde de ce trebuie să știe echipa ta:',
        list: [
          {
            label: 'Imobiliare',
            fields: 'Tip proprietate · Camere · Buget · Dată mutare · Status finanțare',
          },
          {
            label: 'B2B SaaS',
            fields: 'Mărimea companiei · Caz de utilizare · Termen de decizie · Instrumente actuale · Interes pentru un pilot',
          },
          {
            label: 'Sănătate',
            fields: 'Serviciu solicitat · Asigurare · Dată preferată · Specialist · Sursa recomandării',
          },
        ],
      },
    },
    finalCta: {
      heading: 'Gata să-ți pui asistentul la treabă?',
      body: 'Vezi în 30 de minute un asistent configurat pentru afacerea ta.',
      ctaPrimary: 'Începe acum',
      ctaSecondary: 'Programează un demo',
    },
  },

  // --- CRM page ---
  crmPage: {
    meta: {
      title: 'CRM construit pe o singură fișă de client | Fineguide.ai',
      description:
        'Un CRM organizat în jurul fișei de client: contacte, companii, tranzacții, sarcini și dubluri, cu asistenți care rețin persoana în timpul conversației.',
    },
    hero: {
      title: 'O singură fișă de client. Toate echipele.',
      titleAccent: ' Toate conversațiile.',
      subtitle:
        'Asistentul reține persoana și programează revenirea. Echipa ta duce tranzacția mai departe. Toată lumea citește aceeași fișă, fără dansul exporturilor și importurilor între unelte.',
      ctaPrimary: 'Începe acum',
      ctaSecondary: 'Programează un demo',
    },
    intro: {
      eyebrow: 'Modulul CRM',
      screenshotAlt: 'Doi colegi la birou, discutând despre un client peste un caiet deschis',
    },
    surfaces: {
      eyebrow: 'În interiorul CRM-ului',
      heading: 'Șase ecrane, o singură fișă de client.',
      body:
        'Fiecare ecran este o altă vedere asupra acelorași date, așa că nu dublezi munca, nu pierzi contextul și nu te întrebi care unealtă are ultima versiune.',
      items: [
        {
          name: 'Contacte',
          desc: 'Oamenii cu care lucrezi, fiecare cu toate numerele de telefon pe care le are, cu emailul și cu identitatea de pe fiecare aplicație de mesagerie de unde a scris.',
        },
        {
          name: 'Companii',
          desc: 'Fișe de cont cu adresa lor de email, așa că un mesaj de la billing@ ajunge la companie chiar dacă nimeni de acolo nu este încă un contact. O persoană poate aparține mai multor companii.',
        },
        {
          name: 'Tranzacții',
          desc: 'Pipeline-ul tău ca tablă sau ca tabel, cu valoare, monedă, probabilitate, dată estimată de închidere și un responsabil. Salvezi o vedere și o împarți cu echipa.',
        },
        {
          name: 'Sarcini',
          desc: 'Reveniri și apeluri programate, pe table pe care le denumești tu, ca tabel sau ca un calendar. Fiecare sarcină știe dacă a creat-o un om, un asistent sau o conversație.',
        },
        {
          name: 'Dubluri',
          desc: 'Fineguide caută în fundal aceeași persoană înregistrată de două ori și pune perechile aici, cu dovezile, ca cineva să confirme sau să respingă.',
        },
        {
          name: 'Rapoarte',
          desc: 'Pipeline deschis, prognoză ponderată, rata de câștig, media zilelor până la câștig, tranzacții pe etape și un clasament pe responsabili.',
        },
      ],
    },
    customerRecord: {
      eyebrow: 'Fișa de client',
      heading: 'Identitate care rezistă schimbării de canal.',
      body:
        'Un client care scrie luni pe WhatsApp și sună marți este același client. Fineguide îl leagă după adresa de email, după numărul de telefon și după identitatea pe care o are în fiecare aplicație de mesagerie, și de acolo ține fișa întreagă.',
      bullets: [
        'Cine scrie de pe Telegram, WhatsApp, Instagram sau Facebook devine automat contact, cu identitatea aceea păstrată lângă celelalte',
        'Emailul primit așază firul sub fiecare persoană externă din el și creează contactele de care are nevoie',
        'Dublurile sunt găsite după asemănarea numelui și după semnale clare, cum ar fi un număr de WhatsApp pe care îl ai deja, apoi sunt confirmate de un om, niciodată unite pe ascuns',
        'O unire mută dintr-o dată toate tranzacțiile, sarcinile, conversațiile, etichetele și fișierele, și păstrează fișa înlocuită în loc să o șteargă',
        'O pagină per client: ce s-a întâmplat, conversațiile lui, emailul, tranzacțiile, sarcinile, fișierele și comentariile echipei',
      ],
    },
    work: {
      eyebrow: 'Lucrul pe pipeline',
      heading: 'O structură pe care echipa chiar o respectă.',
      body:
        'Un pipeline este util doar dacă are câmpurile potrivite felului în care vinzi. Etapele, motivele, tipurile de sarcini și câmpurile proprii le definești tu, iar raportarea urmează ce ai setat.',
      blocks: [
        {
          title: 'Etape și prognoză',
          body:
            'Fiecare etapă are o probabilitate, iar prognoza ponderează fiecare tranzacție deschisă după etapa în care se află.',
        },
        {
          title: 'De ce se închid tranzacțiile',
          body:
            'La câștig sau la pierdere se cere un motiv, din liste definite de organizația ta, ca raportul să spună mai mult decât câte.',
        },
        {
          title: 'Tranzacții care stau pe loc',
          body:
            'Stabilești cât poate sta o tranzacție într-o etapă. Peste acest termen, tabla o marchează ca neatinsă, în loc să o lase să se stingă în tăcere.',
        },
        {
          title: 'Câmpurile tale',
          body:
            'Adaugi câmpuri la contacte, companii, tranzacții și sarcini: text, număr, dată, bifă sau o listă din care alegi. Filtrezi și cauți după ele. Câmpurile pe care le adună asistentul apar singure aici, marcate ca munca lui.',
        },
        {
          title: 'Tipuri de sarcini',
          body:
            'Definești felurile de muncă pe care le face echipa, fiecare cu câmpurile lui și cu valorile implicite pentru prioritate, durată, termen, responsabil și departament.',
        },
        {
          title: 'Calendar',
          body:
            'Sarcinile se sincronizează în ambele sensuri cu Google Calendar, așa că o revenire programată în CRM este și în agendă, și invers.',
        },
      ],
    },
    dataFlow: {
      eyebrow: 'Datele intră și ies',
      heading: 'Fără copiat și lipit între sisteme.',
      body:
        'Fișele vin din conversațiile pe care le ai oricum, din fișierele pe care le ai deja și din sistemele pe care le folosești deja.',
      bullets: [
        'Asistenții rețin persoana în timpul conversației și programează o sarcină de revenire, în loc să lase o notă pe care nu o citește nimeni',
        'Imporți contacte din CSV, TSV, XLS sau XLSX, potrivești tu coloanele și lași importul să ruleze în fundal',
        'Exporți în CSV contactele selectate, alegând ce câmpuri și în ce ordine, inclusiv cele proprii',
        'Webhook-urile asistenților trimit fiecare mesaj, tichet și câmp colectat către propriile tale sisteme sau către n8n, pe loc',
        'Un API REST cu cheile tale acoperă contacte, companii, tranzacții, sarcini, etichete, comentarii și câmpuri proprii',
        'Contactele și companiile au un id extern, așa că o sincronizare din ERP-ul sau magazinul tău poate rula din nou fără să facă duplicate',
      ],
    },
    finalCta: {
      heading: 'Gata cu jonglatul între taburi.',
      body: 'Vezi cum se compară CRM-ul Fineguide cu setul de unelte pe care îl folosești azi.',
      ctaPrimary: 'Începe acum',
      ctaSecondary: 'Programează un demo',
    },
  },

  // --- Voice QA page ---
  voiceQaPage: {
    meta: {
      title: 'Voice QA: fiecare apel, evaluat automat | Fineguide',
      description:
        'Evaluare AI pe fiecare apel înregistrat, după regulile tale, pe departamente. Citate din apel în spatele fiecărei note și rapoarte pe agent și regulă.',
    },
    hero: {
      title: 'Fiecare apel, evaluat',
      titleAccent: ' și structurat.',
      subtitle:
        'Fiecare înregistrare ajunsă în Fineguide este transcrisă și evaluată după regulile tale, cu replicile din apel care justifică fiecare notă. Gata cu ascultatul a zece apeluri pe săptămână.',
      ctaPrimary: 'Începe acum',
      ctaSecondary: 'Programează un demo',
    },
    intro: {
      eyebrow: 'Modulul Voice QA',
      screenshotAlt: 'Un manager de calitate cu căști, ascultând un apel și notând pe o fișă',
    },
    process: {
      eyebrow: 'Cum funcționează',
      heading: 'Cinci pași. Fiecare apel.',
      body:
        'Un manager de calitate care ascultă zece apeluri pe zi vede o fărâmă din ce se întâmplă la telefon. Voice QA le ascultă pe toate, aplică de fiecare dată aceleași reguli și are feedbackul gata cât încă mai contează.',
      steps: [
        'Apelurile ajung prin încărcare, prin API sau automat, de la un operator conectat.',
        'AI-ul transcrie apelul și separă cele două părți, ca să citești un dialog între agent și client, nu un perete de text. Detectează singur limba vorbită, chiar și când apelul schimbă limba pe parcurs.',
        'Apelul este evaluat după regulile departamentului său. AI-ul stabilește întâi despre ce categorii de reguli este vorba, ca o întrebare de facturare să nu fie depunctată fiindcă îi lipsește o regulă de vânzare.',
        'Fiecare regulă vine cu o notă, cu raționamentul din spate, cu trei până la cinci citate directe din apel și cu o sugestie pentru agent.',
        'Managerii văd scorul pe departament și pe agent, ce reguli trec și care cad, și cum se mișcă totul de la o săptămână la alta.',
      ],
    },
    sources: {
      eyebrow: 'Cum ajung apelurile',
      heading: 'Le încarci, le trimiți sau le lași să vină.',
      body:
        'Voice QA evaluează înregistrări. Cum ajung ele în platformă rămâne alegerea ta, iar nimic nu este procesat, sau taxat, până nu ceri tu.',
      items: [
        {
          name: 'Încărcare',
          desc: 'Adaugi o înregistrare sau un teanc, până la 50 MB fiecare. Păstrarea, transcrierea și evaluarea sunt trei alegeri separate, așa că un clic greșit nu cheltuie credite.',
        },
        {
          name: 'API',
          desc: 'Trimiți o înregistrare, un link către ea sau o transcriere pe care o ai deja. Tot pe acolo citești scorurile, transcrierile și cifrele din rapoarte.',
        },
        {
          name: 'Operatori conectați',
          desc: 'O centrală telefonică conectată (centrala virtuală Moldcell are un șablon gata făcut) și aplicația Fineguide de înregistrare a apelurilor pentru Android aduc singure apelurile noi, verificate în fiecare minut.',
        },
        {
          name: 'Evaluare automată',
          desc: 'O activezi pe departament și fiecare apel sosit este evaluat fără ca cineva să îl deschidă. Departamentul are nevoie de cel puțin o regulă înainte să se evalueze ceva.',
        },
        {
          name: 'Numere excluse',
          desc: 'Excluzi un număr, de exemplu unul intern, iar apelurile lui nu mai sunt procesate și nu mai apar în liste.',
        },
      ],
    },
    configuration: {
      eyebrow: 'Configurare',
      heading: 'Reguli pe departament, modelul tău de notare.',
      body:
        'Fiecare echipă are propriul prag de calitate. Voice QA te lasă să îl scrii, cu reguli și ponderi diferite pe departament, și cu un singur motor care duce în paralel apelurile de vânzări, de suport și de retenție.',
      blocks: [
        {
          title: 'Departamente',
          body:
            'Organizezi pe echipă, pe locație sau pe funcție. Fiecare departament are regulile lui, setările lui și rapoartele lui.',
        },
        {
          title: 'Categorii și reguli',
          body:
            'Scrii cum sună un apel bun: deschiderea, descoperirea nevoii, tratarea obiecțiilor, conformitatea, grupate pe categorii. Până la 50 de reguli per departament.',
        },
        {
          title: 'Fix sau ponderat',
          body:
            'Notezi fiecare regulă din același maxim sau dai fiecărei reguli ponderea ei. Procentul final urmează ponderile tale, nu ale noastre.',
        },
        {
          title: 'Reguli care nu se aplică',
          body:
            'O regulă pe care apelul nu a avut ocazia să o atingă este marcată drept neaplicabilă și scoasă din total, în loc să fie notată cu zero. Regulile pot fi puse doar pe apeluri primite, doar pe apeluri date sau pe ambele.',
        },
        {
          title: 'Fișa agentului',
          body:
            'Fișa este gata imediat ce apelul a fost evaluat, cu citatele din spatele fiecărei note și cu o sugestie pentru fiecare regulă, și poate fi trimisă automat agentului pe email.',
        },
        {
          title: 'Fișa de client',
          body:
            'Apelurile se leagă de un contact după numărul de telefon și ajung pe aceeași cronologie ca discuțiile și tichetele. Clientul este o singură poveste, nu trei.',
        },
      ],
    },
    callResult: {
      eyebrow: 'La fiecare apel',
      heading: 'Nota, și motivul din spatele ei.',
      body:
        'O cifră singură pornește o ceartă. Fiecare notă dată de Voice QA are în spate cuvintele care au produs-o, așa că discuția cu agentul începe de la dovezi, nu de la păreri.',
      blocks: [
        {
          title: 'Transcrierea',
          body:
            'Ambele părți ale apelului, separate, fără mesajul automat de la început.',
        },
        {
          title: 'Regulă cu regulă',
          body:
            'O notă, raționamentul, trei până la cinci citate directe și o sugestie concretă. Citatele rămân în limba vorbită de client, chiar dacă raportul este scris în alta.',
        },
        {
          title: 'Cum s-a simțit clientul',
          body:
            'Starea lui urmărită pe tot parcursul apelului, nu doar rezumată la final, o notă de satisfacție și motivul pentru care a sunat.',
        },
        {
          title: 'Câmpuri definite de tine',
          body:
            'Îi spui AI-ului ce să mai rețină din fiecare apel, de exemplu produsul menționat, tipul reclamației sau un concurent numit, ca text, număr, da sau nu, ori listă de ales. Numele, compania, telefonul și emailul apelantului vin oricum.',
        },
        {
          title: 'Înregistrarea',
          body:
            'Se ascultă chiar lângă notă, ca să auzi tu momentul.',
        },
        {
          title: 'Limba raportului',
          body:
            'Concluziile, raționamentele și sugestiile vin în limba pe care o alegi, din 30, indiferent în ce limbă a fost apelul.',
        },
      ],
    },
    reporting: {
      eyebrow: 'Cazuri și rapoarte',
      heading: 'Un apel este un incident. Zece sunt un tipar.',
      body:
        'Notele individuale îi spun agentului cum s-a descurcat. Vederile de deasupra lor îți arată unde pierde clienți operațiunea.',
      blocks: [
        {
          title: 'Cazuri',
          body:
            'Grupezi până la zece apeluri despre aceeași problemă a aceluiași client și evaluezi cazul ca întreg: dacă s-a rezolvat, cât a durat, cu câți oameni a trebuit să vorbească clientul și cum i s-a schimbat starea de la primul apel la ultimul.',
        },
        {
          title: 'Pe departament și pe agent',
          body:
            'Scorul mediu, cum se compară cu luna trecută și cine este cel mai în față și cel mai în urmă.',
        },
        {
          title: 'Pe regulă',
          body:
            'Ce reguli trece echipa și pe care cade mereu, ca instruirea să meargă unde este nevoie.',
        },
        {
          title: 'În timp',
          body:
            'Scorul, minutele procesate și numărul de apeluri, zi cu zi.',
        },
        {
          title: 'Către sistemele tale',
          body:
            'Fiecare apel terminat poate fi trimis către webhookul tău sau către AmoCRM ori Kommo.',
        },
      ],
      footer:
        'Evaluarea se taxează pe minut de audio, cu un minim de un minut per apel. Transcrierea fără evaluare costă jumătate.',
    },
    finalCta: {
      heading: 'Gata cu eșantioanele. Începe să evaluezi.',
      body: 'Vezi Voice QA lucrând pe înregistrările tale, într-un tur de 30 de minute.',
      ctaPrimary: 'Începe acum',
      ctaSecondary: 'Programează un demo',
    },
  },

  // --- Workspace page ---
  workspacePage: {
    meta: {
      title: 'Workspace: documente lângă clienții tăi | Fineguide.ai',
      description:
        'Editor pe blocuri pentru playbook-uri, brief-uri și cunoștințele echipei, cu foldere, favorite, legături între documente și dosare legate de contacte.',
    },
    hero: {
      title: 'Documentele echipei,',
      titleAccent: ' lângă fișa clientului.',
      subtitle:
        'Un editor bazat pe blocuri pentru playbook-uri, brief-uri și cunoștințe de echipă, în același produs cu contactele și clienții cu care echipa ta lucrează deja.',
      ctaPrimary: 'Începe acum',
      ctaSecondary: 'Programează un demo',
    },
    intro: {
      eyebrow: 'Modulul Workspace',
      body:
        'Workspace este un editor structurat (blocuri, ierarhie, comenzi slash) integrat în același produs cu CRM-ul și conversațiile tale. Scrii un playbook o singură dată, iar cei care au nevoie de el îl găsesc acolo unde lucrează deja.',
      screenshotAlt: 'Editor de documente Workspace Fineguide cu meniul de comenzi slash',
    },
    editor: {
      eyebrow: 'Editorul',
      heading: 'Blocuri, nu pagini goale.',
      body:
        'Titluri, liste, liste de bifat, citate, cod, tabele, imagini și fișiere. Blocurile se combină liber între ele. Comenzile slash grăbesc scrisul, iar scurtăturile de tastatură, tot restul.',
      blocks: [
        {
          title: 'Structură pe blocuri',
          body:
            'Titluri, paragrafe, liste, liste de bifat, citate, cod și tabele. Tragi ca să reordonezi, indentezi ca să imbrici și adaugi imagini și fișiere direct în pagină.',
        },
        {
          title: 'Comenzi slash',
          body:
            'Tastezi „/” și ai la îndemână toate tipurile de blocuri și scurtăturile. Fără căutat prin meniuri, fără pauze de formatare.',
        },
        {
          title: 'Legături între documente',
          body:
            'Trimiți către alt document direct din text. Un clic îl deschide, așa că un playbook duce imediat la brief-ul sau lista de verificare de care depinde.',
        },
      ],
    },
    structure: {
      eyebrow: 'Organizare',
      heading: 'Ierarhie, favorite și recuperare.',
      body:
        'Workspace se organizează după felul în care gândește echipa ta: foldere pentru departamente, documente pentru playbook-uri, recente și favorite pentru ce ai deschis săptămâna trecută.',
      bullets: [
        'Ierarhie de foldere și documente cu reordonare drag-and-drop',
        'Recente și favorite pentru documentele pe care le folosești zilnic',
        'Căutare după titlul documentului, în tot workspace-ul',
        'Coș de gunoi cu recuperare, așa că nimic nu se pierde definitiv la ștergere',
      ],
    },
    connected: {
      eyebrow: 'Conectat la clienții tăi',
      heading: 'Dosare care știu despre cine vorbesc.',
      body:
        'Un document de tip dosar poartă contactele la care se referă, împreună cu propriile proprietăți. Cine deschide dosarul vede imediat despre cine este vorba, iar notițele, fișierele și deciziile rămân împreună, nu împrăștiate prin conversații de chat.',
    },
    finalCta: {
      heading: 'Gata să aduci totul într-un singur loc?',
      body: 'Vezi în 30 de minute workspace-ul, CRM-ul și asistenții lucrând împreună.',
      ctaPrimary: 'Începe acum',
      ctaSecondary: 'Programează un demo',
    },
  },

  // --- Telefonie AI page ---
  voiceAiPage: {
    // Aceleași afirmații ca în en.ts, verificate în cod; lista a ce produsul NU
    // face este impusă de scripts/verify-claims.mjs.
    meta: {
      title: 'Telefonie AI: agenți AI care răspund la telefon | Fineguide',
      description:
        'Agenți AI pe numerele tale, prin SIP. Recunosc apelanții din CRM, fac legătura cu echipa la cerere și sună liste întregi. Plătești doar minutele convorbite.',
    },
    hero: {
      title: 'Asistentul care',
      titleAccent: ' răspunde la telefon.',
      subtitle:
        'Asistenții pe care îi folosești deja în chat, acum pe numerele tale de telefon. Recunosc cine sună, fac legătura cu un coleg când li se cere și sună liste întregi când ai nevoie.',
      ctaPrimary: 'Începe acum',
      ctaSecondary: 'Programează un demo',
    },
    intro: {
      eyebrow: 'Telefonie AI',
      screenshotAlt: 'O operatoare de call center cu căști, în mijlocul unei convorbiri',
    },
    inbound: {
      eyebrow: 'Apeluri primite',
      heading: 'La numerele tale răspunde asistentul pe care îl alegi.',
      body:
        'Nu trebuie să treci pe un număr închiriat de la noi. Conectezi sistemul telefonic pe care îl ai, alegi ce asistent răspunde la fiecare număr și ce se întâmplă când biroul e închis.',
      items: [
        {
          name: 'Numerele tale',
          desc: 'Conectează operatorul sau centrala printr-un cont SIP standard, apoi alocă fiecare număr asistentului care trebuie să răspundă.',
        },
        {
          name: 'Apelanți recunoscuți',
          desc: 'Activează salutul pe nume: un apelant al cărui număr e în CRM este salutat pe prenume.',
        },
        {
          name: 'Program de lucru',
          desc: 'În afara programului stabilit, lasă apelul să sune în continuare, redirecționează-l către alt număr sau răspunde cu un mesaj care preia o cerere de revenire.',
        },
        {
          name: 'Un om când contează',
          desc: 'Un apelant care cere să vorbească cu un om este transferat la numărul call center-ului, doar în programul acestuia, dacă l-ai setat. Altfel, lasă o cerere de revenire care ajunge în CRM ca sarcină.',
        },
      ],
    },
    // Din 2026-10-17 există un singur motor vocal în timp real, fără alegere de
    // motor sau de model. Nu numim furnizorii din spatele lui.
    voice: {
      eyebrow: 'În timpul apelului',
      heading: 'Alege vocea și limbile.',
      body:
        'Aceeași configurare a asistentului pe care o folosești în chat, cu alegerile pe care le adaugă un apel. Totul se setează separat pentru fiecare asistent.',
      items: [
        {
          term: 'Gândit pentru apeluri live',
          desc: 'Fiecare apel rulează pe un singur motor vocal în timp real, care ascultă și răspunde în timp ce apelantul vorbește. Nu ai de ales un motor sau un model: tu alegi vocea și limbile.',
        },
        {
          term: 'Voci',
          desc: 'Alege o voce anume sau doar genul vocii, masculină ori feminină, și ascultă cum sună înainte ca asistentul să intre în funcțiune.',
        },
        {
          term: 'Limbi',
          desc: 'Paisprezece: engleză, română, rusă, spaniolă, franceză, germană, italiană, portugheză, poloneză, turcă, arabă, japoneză, coreeană și chineză. Un asistent poate vorbi mai multe și răspunde în limba în care vorbește apelantul.',
        },
        {
          term: 'Întreruperi',
          desc: 'Apelantul poate vorbi peste asistent, iar acesta se oprește să asculte, ca un om. Un detector de voce face ca zgomotul de pe linie să nu-l întrerupă.',
        },
        {
          term: 'Ce știe',
          desc: 'Baza de cunoștințe, căutarea web și acțiunile personalizate configurate pentru chat funcționează și la telefon, iar asistentul așteaptă rezultatul real înainte să răspundă.',
        },
      ],
    },
    outbound: {
      eyebrow: 'Apeluri efectuate',
      heading: 'Sună o listă întreagă, nu număr cu număr.',
      body:
        'Apelurile către clienți pornesc ca o campanie: o audiență, un script și un program, parcurse de asistenți în ritmul ales de tine.',
      bullets: [
        'Campanii de prospectare, sondaj și promoție, fiecare cu raportul potrivit tipului ei',
        'Răspunsuri la sondaje și rezultate ale promoțiilor extrase din fiecare apel încheiat',
        'Un apel de test pe propriul telefon înainte să fie sunat vreun contact real',
        'Reîncercări când nu se răspunde sau e ocupat, cu intervalul ales de tine',
        'Ore de apelare pentru fiecare zi a săptămânii, ca o campanie să sune doar când permiți tu',
      ],
      linkLabel: 'Vezi campaniile',
    },
    afterCall: {
      eyebrow: 'După apel',
      heading: 'Ce rămâne și cât costă.',
      body:
        'Fiecare apel lasă o transcriere pe care echipa o poate citi și un cost pe care îl poți estima dinainte.',
      items: [
        {
          term: 'Transcriere',
          desc: 'Fiecare apel telefonic se salvează ca transcriere în istoricul conversațiilor, în același loc cu conversațiile de chat.',
        },
        {
          term: 'Sarcini de revenire',
          desc: 'Cererile de revenire ajung pe panoul de sarcini cu numărul apelantului și o notă scurtă despre ce a vrut.',
        },
        {
          term: 'Pe minut, de la preluare',
          desc: 'Apelurile consumă din portofelul comun de credite din momentul în care sunt preluate, nu cât timp sună, cu rotunjire la secundă și minimum un minut.',
        },
        {
          term: 'Tarife',
          desc: '10 credite pe minut, oricare ar fi vocea și limba asistentului, dacă planul tău nu are tarife proprii.',
        },
        {
          term: 'Fără facturi surpriză',
          desc: 'Un apel pornește doar dacă portofelul acoperă primul minut, așa că un sold epuizat oprește apelurile, fără să se acumuleze datorii.',
        },
      ],
    },
    finalCta: {
      heading: 'Ascultă-l chiar pe telefonul tău.',
      body: 'Conectează un număr, alege o voce și sună-l chiar tu. Sau vezi Telefonia AI, campaniile și restul platformei într-un singur demo.',
      ctaPrimary: 'Începe acum',
      ctaSecondary: 'Programează un demo',
    },
  },

  // --- Pagina Automatizări (n8n, acțiuni pentru asistenți, webhook-uri) ---
  // Aceleași afirmații ca în en.ts, inclusiv editorul vizual de fluxuri (planurile plătite).
  automationsPage: {
    meta: {
      title: 'Automatizarea fluxurilor de lucru cu AI și n8n | Fineguide',
      description:
        'Editor vizual de fluxuri cu pași AI, n8n găzduit pentru tine sau al tău, acțiuni pentru asistenți dintr-o comandă cURL și webhook-uri pentru conversații.',
    },
    hero: {
      title: 'Leagă conversația',
      titleAccent: ' de restul afacerii tale.',
      subtitle:
        'Rulezi automatizări n8n pe o instanță găzduită de Fineguide pentru tine, le dai asistenților acțiuni care apelează propriile tale sisteme și trimiți ce se întâmplă într-o conversație acolo unde trebuie să ajungă.',
      ctaPrimary: 'Începe acum',
      ctaSecondary: 'Programează un demo',
    },
    intro: {
      eyebrow: 'Automatizări',
      screenshotAlt: 'Analiza rapoartelor pe tabletă, la birou',
    },
    builder: {
      eyebrow: 'Editor de fluxuri',
      heading: 'Desenezi automatizarea, pas cu pas.',
      body:
        'Pe planurile plătite, Fineguide are propriul editor vizual de fluxuri de lucru: un declanșator sus, pașii sub el și căi separate acolo unde fluxul se ramifică. Lucrează cu aceleași contacte, dealuri, inbox și apeluri ca restul platformei, iar un ghid inclus explică fiecare parte.',
      items: [
        {
          name: 'Declanșatori',
          desc: 'Un chat început sau rezolvat, informații colectate actualizate, un contact creat dintr-un chat, o cerere de suport, un email sosit într-o căsuță, un apel primit, transcris sau evaluat în Voice QA, un contact, deal, companie sau sarcină creată ori modificată, un program cu ore și zile sau o cerere trimisă de un formular ori alt sistem la adresa proprie a fluxului.',
        },
        {
          name: 'Pași',
          desc: 'Dacă / altfel, căi separate, „pentru fiecare” și așteptare; creezi, modifici sau ștergi contacte, dealuri, companii și sarcini, cauți înregistrări, muți un deal în altă etapă, adaugi etichete și comentarii; rutezi o conversație de email, trimiți un email, anunți un coleg; clasifici, rezumi și extragi date din text cu AI; și faci cereri HTTP către alte sisteme.',
        },
        {
          name: 'Șabloane',
          desc: '12 fluxuri gata făcute, de exemplu rutarea unui email nou, escaladarea unuia fără răspuns, rezumatul apelului pe contact, coaching după un apel cu scor mic, dealuri stagnante în diminețile zilelor lucrătoare și o sarcină pentru fiecare cerere de suport. Fiecare devine ciorna ta, cu notițe pe canvas despre ce trebuie schimbat.',
        },
        {
          name: 'Teste',
          desc: 'Rulezi fluxul pe un chat, apel, email sau înregistrare reală și citești ce ar face, în propoziții, pas cu pas. Un test nu scrie nimic, nu trimite nimic și nu anunță pe nimeni; schimbi valori ca să încerci alt caz și salvezi testele pe care vrei să le repeți.',
        },
        {
          name: 'Secrete',
          desc: 'Cheile API se salvează o singură dată pentru organizație, fiecare cu adresele exacte la care poate fi trimisă, și se folosesc după nume în pașii HTTP. O cheie salvată nu mai este afișată niciodată și nu apare în istoricul rulărilor.',
        },
        {
          name: 'Rulări și credite',
          desc: 'Fiecare rulare se păstrează cu ce a primit fiecare pas, ce a produs și cât a costat. Pașii pot reîncerca și pot lua o cale de rezervă când eșuează, modificările unui flux activ așteaptă până le publici, iar fiecare pas executat costă cel puțin un credit.',
        },
      ],
    },
    n8n: {
      eyebrow: 'Automatizări n8n',
      heading: 'Găzduit pentru tine sau propria ta instanță.',
      body:
        'În n8n se face munca ce iese din Fineguide: sistemul de facturare, depozitul, un API intern sau oricare dintre sutele de servicii pe care n8n le conectează deja.',
      items: [
        {
          name: 'Găzduit de Fineguide',
          desc: 'Fineguide îți pregătește o instanță n8n și o conectează la contul tău, fără nimic de instalat sau de întreținut.',
        },
        {
          name: 'Propria ta instanță',
          desc: 'Folosești deja n8n? O conectezi cu adresa ei și un token API și îți păstrezi workflow-urile pe care le ai.',
        },
        {
          name: 'Workflow-uri ca acțiuni',
          desc: 'Imporți un workflow n8n care pornește de la un webhook, iar el devine o acțiune pe care asistentul o poate apela în mijlocul conversației.',
        },
        {
          name: 'Sute de integrări',
          desc: 'Tot ce conectează n8n îți stă la îndemână, fără să aștepți să construim noi o integrare.',
        },
      ],
    },
    actions: {
      eyebrow: 'Acțiuni pentru asistenți',
      heading: 'Lasă asistentul să apeleze sistemele tale.',
      body:
        'O acțiune este o cerere HTTP pe care asistentul o poate face în timp ce vorbește cu un client, de exemplu ca să verifice o comandă, să caute disponibilitatea sau să rezerve un interval în sistemul pe care îl folosești deja.',
      items: [
        {
          term: 'Dintr-o comandă cURL',
          desc: 'Lipești o comandă cURL, iar acțiunea se construiește din ea: adresa, metoda, antetele și conținutul cererii.',
        },
        {
          term: 'Secrete salvate',
          desc: 'Păstrezi cheile API și tokenurile ca secrete salvate și le folosești în acțiuni, în loc să le scrii în fiecare cerere.',
        },
        {
          term: 'Testezi înainte de lansare',
          desc: 'Rulezi acțiunea din panoul de test și vezi ce răspunde sistemul tău, înainte ca asistentul să o folosească cu un client.',
        },
        {
          term: 'În conversație',
          desc: 'Asistentul apelează acțiunea când cererea clientului o cere și răspunde cu ce a întors sistemul tău.',
        },
        {
          term: 'Cât costă',
          desc: 'Un răspuns care are nevoie de 2 până la 4 acțiuni costă 2 credite, iar unul cu 5 până la 7 acțiuni costă 3, în loc de 1 cât costă de obicei.',
        },
      ],
    },
    webhooks: {
      eyebrow: 'Webhook-uri',
      heading: 'Trimite fiecare eveniment unde trebuie să ajungă.',
      body:
        'Îi dai asistentului o adresă de webhook și alegi evenimentele despre care să anunțe. Fiecare ajunge în momentul în care se întâmplă, gata pentru n8n sau pentru orice sistem cu un endpoint HTTP.',
      bullets: [
        'Un mesaj trimis sau primit',
        'O sesiune deschisă sau o sesiune închisă',
        'Un tichet creat',
        'Un răspuns evaluat de client',
        'O actualizare a informațiilor pe care le colectează asistentul',
        'Un formular de lead trimis pe pagina ta de Facebook, prin Facebook Lead Ads',
        'Un antet opțional la fiecare apel, ca endpoint-ul tău să poată verifica de unde vine',
      ],
    },
    finalCta: {
      heading: 'Conectează prima automatizare.',
      body:
        'Conectează n8n, dă-i asistentului o acțiune pe care o poate apela și renunță la munca manuală pentru acea parte.',
      ctaPrimary: 'Începe acum',
      ctaSecondary: 'Programează un demo',
    },
  },

  // --- Pagina Mesaje și Inbox ---
  messagesPage: {
    meta: {
      title: 'Inbox comun pentru chat și email | Fineguide',
      description:
        'Nouă canale de chat și emailul tău într-o singură coadă, cu rutare, departamente și o predare prin care colegul primește toată conversația.',
    },
    hero: {
      title: 'Fiecare conversație.',
      titleAccent: ' Un singur inbox.',
      subtitle:
        'Asistentul rezolvă ce poate. Când nu mai poate, un coleg are deja în față conversația, fișa clientului și tot istoricul.',
      ctaPrimary: 'Începe acum',
      ctaSecondary: 'Programează un demo',
    },
    intro: {
      eyebrow: 'Mesaje și Inbox',
      screenshotAlt: 'Un client care scrie unei companii de pe telefon',
    },
    channels: {
      eyebrow: 'O singură coadă',
      heading: 'Nouă canale, fără niciun inbox separat.',
      body:
        'Un client care scrie azi pe WhatsApp și săptămâna viitoare pe Instagram este o singură persoană cu un singur istoric. Canalul arată doar pe unde a venit mesajul; nu este un criteriu de arhivare.',
      items: [
        {
          name: 'Aplicații de mesagerie',
          desc: 'WhatsApp, Telegram, Instagram și Messenger, conectate o singură dată și gestionate apoi exact ca restul cozii.',
        },
        {
          name: 'Chat de echipă',
          desc: 'Slack și Discord, pentru comunitățile și canalele interne unde se află deja clienții tăi.',
        },
        {
          name: 'Site-ul tău',
          desc: 'Widgetul de chat de pe propriul site, cu interfața în 24 de limbi și un mod de conversație vocală pentru vizitatorii care preferă să vorbească.',
        },
        {
          name: 'Chat nativ în CRM',
          desc: 'Conversațiile din amoCRM și Kommo ajung în aceeași coadă ca toate celelalte.',
        },
      ],
    },
    handover: {
      eyebrow: 'Predarea',
      heading: 'Partea la care greșesc cele mai multe aplicații.',
      body:
        'Escaladarea nu este o notificare. Este o coadă cu reguli, o evidență a celui care a preluat conversația și garanția că doi oameni nu răspund niciodată aceluiași client în același timp.',
      items: [
        {
          term: 'O singură coadă',
          desc: 'Conversațiile neatribuite și escaladările care așteaptă să fie acceptate sau refuzate stau într-o singură coadă, ca nimic să nu aștepte într-un loc unde nu se uită nimeni.',
        },
        {
          term: 'Predare între departamente',
          desc: 'Când muți o conversație la alt departament, responsabilul actual este eliminat și conversația este redistribuită în echipa respectivă, în loc să rămână la cineva care nu o mai urmărește.',
        },
        {
          term: 'Detectarea suprapunerilor',
          desc: 'Afli când un coleg are deschisă aceeași conversație și din nou când începe să scrie în ea.',
        },
        {
          term: 'Răspunsuri salvate',
          desc: 'Răspunsuri partajate de toată echipa, inserate direct cu „/”, nu copiate dintr-un document pe care nu îl mai actualizează nimeni.',
        },
        {
          term: 'Program de lucru',
          desc: 'Un răspuns automat în afara programului, valabil pentru toată echipa și separat de programul personal al fiecărui agent, ca cele două să nu se contrazică.',
        },
      ],
    },
    email: {
      eyebrow: 'Inbox',
      heading: 'Email adevărat, nu un formular de contact.',
      body:
        'Conectează căsuța de pe care trimiți deja, prin IMAP și SMTP. Pentru că răspunsurile pleacă din propria ta căsuță, livrabilitatea și reputația de expeditor rămân ale tale.',
      bullets: [
        'Conectează-ți propriile căsuțe și propriile domenii prin IMAP și SMTP',
        'Regulile de rutare decid cărei căsuțe îi aparține un mesaj și cine îl preia',
        'Semnături pentru fiecare căsuță, ca răspunsurile să poarte numele celui care le trimite',
        'Rapoarte pentru fiecare căsuță, alături de cele de chat, nu într-o aplicație separată',
        'Conversațiile se atașează fișei clientului din CRM',
      ],
    },
    safety: {
      eyebrow: 'AI pe email, în siguranță',
      heading: 'Trei măsuri de siguranță, active din start.',
      body:
        'Când lasă AI-ul să răspundă la email-uri, cele mai multe echipe devin precaute, pe bună dreptate. De aceea, aceste protecții sunt active implicit, nu setări pe care trebuie să le descoperi singur.',
      items: [
        {
          term: 'Oprit implicit',
          desc: 'O căsuță nouă este doar pentru oameni. Răspunsurile AI le activezi intenționat, pentru fiecare căsuță, după ce ai văzut ce ar fi răspuns.',
        },
        {
          term: 'O pauză înainte de trimitere',
          desc: 'Răspunsurile așteaptă înainte să plece, ca un coleg care citește deja conversația să o poată prelua, iar clientul să nu primească două răspunsuri.',
        },
        {
          term: 'O limită fermă pe conversație',
          desc: 'După un număr stabilit de răspunsuri AI într-o conversație, AI-ul se oprește și predă conversația unui om, ca două sisteme automate să nu-și răspundă la nesfârșit.',
        },
      ],
    },
    finalCta: {
      heading: 'Adu toate canalele într-o singură coadă.',
      body:
        'Conectează un canal, urmărește cum lucrează asistentul și preia conversația oricând vrei. Predarea către un om este prima parte pe care am construit-o.',
      ctaPrimary: 'Începe acum',
      ctaSecondary: 'Programează un demo',
    },
  },

  // --- Pagina Campanii (telefonie outbound) ---
  campaignsPage: {
    meta: {
      title: 'Campanii de apeluri care se derulează singure | Fineguide',
      description:
        'Creează o audiență, alege scopul apelului și lasă asistenții AI să parcurgă lista. Testează mai întâi pe numărul tău, apoi urmărește campania în timp real.',
    },
    hero: {
      title: 'Campanii de apeluri',
      titleAccent: ' care se derulează singure.',
      subtitle:
        'Alegi lista, iar asistenții sună contactele în ritmul tău, cu atâtea apeluri simultane câte setezi, cu rezultatul urmărit pentru fiecare.',
      ctaPrimary: 'Începe acum',
      ctaSecondary: 'Programează un demo',
    },
    intro: {
      eyebrow: 'Campanii',
      screenshotAlt: 'Un telefon de birou într-un spațiu open-space, cu notițe alături',
    },
    types: {
      eyebrow: 'Trei tipuri de campanie',
      heading: 'Scopul apelului schimbă ce se întâmplă după el.',
      body:
        'O campanie nu înseamnă doar formarea automată a numerelor. Fiecare tip se încheie altfel: unul cu o conversație, altul cu un set de date, altul cu o pâlnie de conversie. Rapoartele urmează această logică.',
      items: [
        {
          name: 'Prospectare',
          desc: 'Apeluri fără un format fix. Asistentul deschide conversația și o duce unde trebuie, iar tot dialogul rămâne salvat ca transcriere.',
        },
        {
          name: 'Sondaj',
          desc: 'Un chestionar structurat. Răspunsurile sunt extrase la finalul fiecărui apel și agregate pe toată campania, ca să citești un rezultat, nu un teanc de înregistrări.',
        },
        {
          name: 'Promoție',
          desc: 'O ofertă limitată în timp. Fiecare rezultat (acceptat, refuzat, revenire cerută) devine o etapă, așa că raportul se citește ca o pâlnie de conversie, nu ca un jurnal de apeluri.',
        },
      ],
    },
    audience: {
      eyebrow: 'Construirea listei',
      heading: 'Cine este sunat și ce se întâmplă când nu răspunde.',
      body:
        'Audiențele pornesc de la contactele pe care le ai deja. Tu decizi când se reîncearcă un apel, iar singura regulă fixă este cea care contează: cine refuză nu mai este sunat.',
      items: [
        {
          term: 'Audiențe',
          desc: 'Încarcă un fișier CSV, alege din contactele existente, filtrează după etichetă sau combină toate trei variantele într-o singură listă.',
        },
        {
          term: 'Segmente',
          desc: 'Salvează un filtru ca segment reutilizabil și folosește-l în campaniile viitoare, în loc să refaci aceeași listă de fiecare dată.',
        },
        {
          term: 'Reapelări',
          desc: 'Contactul este sunat din nou dacă nu răspunde sau are ocupat, după intervalul setat pentru fiecare situație. Un contact care refuză nu mai este sunat în acea campanie.',
        },
        {
          term: 'Ore de apelare',
          desc: 'Stabilești orele în care campania poate suna, pentru fiecare zi a săptămânii. În afara lor, nimeni de pe listă nu este sunat.',
        },
        {
          term: 'Apeluri de test',
          desc: 'Rulează campania pe numărul tău și ascultă exact ce ar auzi un client, înainte ca vreun contact real să fie sunat.',
        },
        {
          term: 'Control în timp real',
          desc: 'Pune pe pauză o campanie activă, reia-o sau oprește-o definitiv. Progresul și statusul fiecărui contact rămân vizibile tot timpul.',
        },
      ],
    },
    telephony: {
      eyebrow: 'Sistemul tău telefonic',
      heading: 'Folosește numerele pe care le ai deja.',
      body:
        'Campaniile folosesc telefonia pe care o ai deja, nu un număr închiriat de la noi, așa că numerele, ID-ul de apelant și costurile cu operatorul rămân cele de azi.',
      bullets: [
        'Conectează operatorul sau centrala ta printr-un cont SIP standard',
        'Alocă fiecare număr pentru apeluri primite asistentului care trebuie să răspundă',
        'La apelurile primite, transferă apelantul către echipa ta sau preia o cerere de revenire ca sarcină în CRM',
        'Fiecare apel rămâne ca transcriere alături de conversațiile de chat',
        'Taxare pe minut, de la preluarea apelului, cu minimum un minut',
      ],
    },
    finalCta: {
      heading: 'Testează prima campanie pe numărul tău.',
      body:
        'Creează o listă, dă un apel de test și ascultă ce ar auzi clienții tăi. Niciun contact real nu este sunat până nu decizi tu.',
      ctaPrimary: 'Începe acum',
      ctaSecondary: 'Programează un demo',
    },
  },

  // --- Pricing Page ---
  pricingMeta: {
    title: 'Prețuri | Fineguide CRM cu AI: planuri de la €0 pe lună',
    description:
      'Planuri de la €0 la €500 pe lună sau cu 20% mai puțin plătite anual. Vezi ce include fiecare: credite, locuri în echipă, cunoștințe și suport.',
  },
  pricingPage: {
    heading: 'Plătești pentru ce face AI-ul.<br /><span class="text-[var(--color-primary)]">Restul este inclus.</span>',
    subtitle:
      'Fiecare plan funcționează pe bază de credite. Le consumă răspunsurile AI, ciornele de email scrise de AI și minutele de apel. CRM-ul, Mesajele, rapoartele și emailurile pe care le citești și le trimiți nu consumă niciodată credite.',
    bullets: ['Plan gratuit, fără card', 'Fără taxe de instalare', 'Anulezi oricând'],
  },

  pricingExplainer: {
    eyebrow: 'Ce cumpără un credit',
    items: [
      { value: '1 credit', term: 'Un răspuns AI', desc: 'Un răspuns obișnuit al unui asistent, pe orice canal. O ciornă de răspuns la email scrisă de AI costă tot 1 credit.' },
      { value: '12 credite', term: 'Un minut de evaluare a apelurilor', desc: 'Voice QA transcrie apelul și îl evaluează după criteriile tale.' },
      { value: '10 credite', term: 'Un minut de apel telefonic AI', desc: 'Telefonia AI răspunde sau sună, cu minutele numărate din momentul în care se răspunde.' },
      { value: '0 credite', term: 'Incluse în plan', desc: 'CRM-ul, Mesajele, rapoartele, citirea și trimiterea emailurilor.' },
    ],
  },

  pricingPlans: {
    perMonth: '/lună',
    freeLabel: 'pentru totdeauna',
    periodLabel: 'Perioada de facturare',
    monthly: 'Lunar',
    yearly: 'Anual',
    yearlySave: 'economisești 20%',
    currencyLabel: 'Monedă',
    billedMonthly: 'Facturat lunar',
    billedYearly: 'Facturat {yearTotal} pe an. Economisești {yearSaving}.',
    freeBilling: 'Fără card',
    yearlyTopupNote: '15% reducere pe planurile anuale',
    mostPopular: 'Cel mai popular',
    ctaFree: 'Începe gratuit',
    ctaPaid: 'Începe acum',
    labels: {
      credits: 'Credite',
      team: 'Echipă',
      knowledge: 'Bază de cunoștințe',
      extraCredits: 'Credite suplimentare',
      support: 'Suport',
    },
    footnote: 'Creditele și spațiul pentru cunoștințe sunt comune pentru toată organizația ta.',
    yearlyNote:
      'Planurile anuale se plătesc o dată pe an. Creditele vin în continuare în fiecare lună, iar locurile suplimentare se facturează lunar.',
    usdNote: 'Prețuri afișate în dolari americani. Deocamdată cardul este debitat cu aceeași sumă în euro.',
    plans: [
      {
        name: 'Free',
        desc: 'Încearcă platforma cu propriul tău conținut.',
        credits: '200, o singură dată',
        creditsNote: 'Aproximativ 200 de răspunsuri AI. Nu se reînnoiesc.',
        team: 'Tu + 1 coleg',
        teamNote: 'Fără locuri suplimentare pe Free',
        knowledge: 'Aproximativ 200 de documente',
        knowledgeNote: '1M caractere',
        extraCredits: '{topup0} pentru 1.000',
        support: 'Comunitate',
      },
      {
        name: 'Starter',
        desc: 'O echipă mică ce pune la treabă primul asistent.',
        credits: '3.000 în fiecare lună',
        creditsNote: 'Aproximativ 3.000 de răspunsuri AI sau 250 de minute de evaluare a apelurilor',
        team: 'Tu + 3 colegi',
        teamNote: 'Apoi {seat1} de persoană pe lună',
        knowledge: 'Aproximativ 1.000 de documente',
        knowledgeNote: '5M caractere',
        extraCredits: '{topup1} pentru 1.000',
        support: 'Email',
      },
      {
        name: 'Business',
        desc: 'O echipă în creștere, cu volum zilnic constant.',
        credits: '8.000 în fiecare lună',
        creditsNote: 'Aproximativ 8.000 de răspunsuri AI sau 660 de minute de evaluare a apelurilor',
        team: 'Tu + 5 colegi',
        teamNote: 'Apoi {seat2} de persoană pe lună',
        knowledge: 'Aproximativ 2.000 de documente',
        knowledgeNote: '10M caractere',
        extraCredits: '{topup2} pentru 1.000',
        support: 'Prioritar',
      },
      {
        name: 'Premium',
        desc: 'Mai multe echipe sau un volum mare de apeluri și conversații.',
        credits: '25.000 în fiecare lună',
        creditsNote: 'Aproximativ 25.000 de răspunsuri AI sau 2.080 de minute de evaluare a apelurilor',
        team: 'Tu + 10 colegi',
        teamNote: 'Apoi {seat3} de persoană pe lună',
        knowledge: 'Aproximativ 4.000 de documente',
        knowledgeNote: '20M caractere',
        extraCredits: '{topup3} pentru 1.000',
        support: 'Dedicat',
      },
    ],
  },

  pricingRunOut: {
    eyebrow: 'Când se termină creditele',
    heading: 'AI-ul se oprește. Echipa ta lucrează în continuare.',
    subtitle:
      'Cumperi credite oricând și AI-ul pornește din nou imediat. Pe un plan plătit poți activa și reîncărcarea automată, ca să primești credite înainte de oprire, până la o limită lunară pe care o alegi.',
    pausesLabel: 'Se oprește',
    pauses: [
      'Răspunsurile AI, pe toate canalele, și ciornele AI din Inbox',
      'Evaluarea apelurilor',
      'Apelurile telefonice AI noi. Un apel deja început se termină normal.',
    ],
    keepsLabel: 'Funcționează în continuare',
    keeps: ['CRM și contacte', 'Mesajele, la care răspunde echipa ta', 'Citirea și trimiterea emailurilor', 'Datele și setările tale'],
  },

  pricingAddons: {
    eyebrow: 'Opțiuni suplimentare',
    heading: 'Ai nevoie de mai mult? Adaugi doar ce îți lipsește.',
    subtitle:
      'Locurile, creditele și spațiul pentru cunoștințe se vând separat, ca să nu schimbi planul doar pentru că ai nevoie de mai mult dintr-unul.',
    items: [
      {
        icon: 'seat',
        title: 'Locuri suplimentare',
        body: 'Inviți mai multe persoane decât acoperă planul, oricând. Fiecare persoană în plus se facturează lunar, împreună cu planul. Free nu are locuri suplimentare.',
        rates: [
          { label: 'Starter', value: '{seat1} / persoană' },
          { label: 'Business', value: '{seat2} / persoană' },
          { label: 'Premium', value: '{seat3} / persoană' },
        ],
      },
      {
        icon: 'credit',
        title: 'Credite suplimentare',
        body: 'Cumperi credite când ai nevoie, pe orice plan, inclusiv Free. Se adaugă la sold și rămân acolo cât timp păstrezi același plan. Pe un plan anual costă cu 15% mai puțin.',
        rates: [
          { label: 'Free', value: '{topup0} / 1.000' },
          { label: 'Starter', value: '{topup1} / 1.000' },
          { label: 'Business', value: '{topup2} / 1.000' },
          { label: 'Premium', value: '{topup3} / 1.000' },
        ],
      },
      {
        icon: 'context',
        title: 'Context Packs',
        body: 'Mai mult loc pentru documentele, paginile și PDF-urile pe care le citesc asistenții, pe orice plan. Fiecare pachet este o plată lunară separată, la care poți renunța oricând.',
        rates: [
          { label: 'Per pachet, pe lună', value: '{pack}' },
          { label: 'Spațiu adăugat', value: '+5M caractere' },
          { label: 'Aproximativ', value: '1.000 de documente' },
        ],
      },
    ],
    footnote:
      'Un Context Pack poate fi eliminat doar dacă tot conținutul încape fără el. Dacă nu încape, șterge mai întâi o parte din conținut.',
  },

  pricingCredits: {
    eyebrow: 'Detaliile',
    heading: 'Cum se numără creditele',
    items: [
      {
        term: 'Răspunsuri AI',
        desc: 'Un răspuns obișnuit costă 1 credit. Când asistentul trebuie să facă mai multe acțiuni ca să răspundă, de exemplu să caute o informație sau să actualizeze CRM-ul, răspunsul costă mai mult: 2 credite pentru 2 până la 4 acțiuni, 3 pentru 5 până la 7. Fișierele și imaginile din chat nu costă nimic în plus.',
      },
      {
        term: 'Evaluarea apelurilor',
        desc: 'Voice QA folosește 12 credite pentru fiecare minut de apel, cu minimum un minut pe apel.',
      },
      {
        term: 'Apeluri telefonice AI',
        desc: 'Se numără din momentul în care se răspunde, nu cât timp sună, cu minimum un minut: 10 credite pe minut, dacă planul tău nu are tarife proprii. Conversațiile vocale din widgetul site-ului se numără ca răspunsuri AI.',
      },
      {
        term: 'Emailul din Inbox',
        desc: 'Citirea și trimiterea emailurilor sunt gratuite. O ciornă de răspuns scrisă de AI, cu butonul Draft reply, costă 1 credit, iar răspunsurile scrise de AI în modurile AI ale Inboxului se numără ca răspunsuri AI.',
      },
      {
        term: 'Mereu gratuit',
        desc: 'CRM-ul, Mesajele, rapoartele și integrările nu folosesc niciodată credite.',
      },
    ],
  },

  pricingEnterprise: {
    heading: 'Ai nevoie de un plan Enterprise?',
    subtitle: 'Pentru volume mari, integrări personalizate sau cerințe speciale de conformitate, oferim soluții adaptate.',
    features: [
      'Pachete de credite personalizate',
      'Reduceri de volum',
      'Suport prioritar și SLA',
      'Account manager dedicat',
    ],
    cta: 'Contactează-ne',
  },

  pricingFaq: {
    heading: 'Întrebări despre prețuri',
    subtitle: 'Regulile, pe înțelesul tuturor.',
    currency: { q: 'În ce monedă plătesc?', a: 'Clienții din Europa plătesc în euro. În restul lumii plata se face în dolari americani, la prețurile în dolari. Țara din datele tale de facturare decide moneda.' },
    items: [
      { q: 'Ce este un credit?', a: 'Creditele plătesc munca făcută de AI. Un răspuns AI obișnuit costă 1 credit, un minut de evaluare a apelurilor 12, un minut de apel telefonic AI 10, iar o ciornă de răspuns la email scrisă de AI 1. CRM-ul, Mesajele, rapoartele, citirea și trimiterea emailurilor sunt incluse în plan.' },
      { q: 'Creditele nefolosite se reportează?', a: 'Nu. Pe un plan plătit creditele se reîncarcă la fiecare dată de facturare, iar ce nu ai folosit nu se reportează. Cele 200 de credite de pe Free se primesc o singură dată și nu se reîncarcă.' },
      { q: 'Ce se întâmplă cu creditele cumpărate?', a: 'Se adaugă la sold și nu au dată de expirare, dar aparțin planului tău actual. Dacă schimbi planul sau anulezi, creditele cumpărate și nefolosite nu se mută cu tine.' },
      { q: 'Pot schimba planul?', a: 'Da, oricând. Trecerea de la Free la un plan plătit începe imediat. Trecerea între planuri plătite, în sus sau în jos, se aplică de la următoarea dată de facturare.' },
      { q: 'Cum anulez?', a: 'Anulezi din setările de facturare. Planul rămâne activ până la finalul lunii pe care ai plătit-o, apoi contul trece pe planul Free.' },
      { q: 'Cine ocupă un loc?', a: 'Toți cei pe care îi inviți, inclusiv invitațiile încă neacceptate. Tu, ca proprietar al contului, nu ești numărat, așa că Starter te acoperă pe tine și pe 3 colegi.' },
      { q: 'Ce se întâmplă când baza de cunoștințe e plină?', a: 'Primești o avertizare la 85%. Când e plină, documentele și paginile noi nu se mai adaugă până nu ștergi conținut, adaugi un Context Pack sau treci pe un plan mai mare.' },
      { q: 'Cum funcționează facturarea anuală?', a: 'Plătești 12 luni odată și economisești 20%. Creditele vin în continuare în fiecare lună, creditele suplimentare costă cu 15% mai puțin, iar locurile suplimentare se facturează lunar. Alegi lunar sau anual când te abonezi; ca să schimbi mai târziu, anulezi și te abonezi din nou cu cealaltă opțiune. Free nu are opțiune anuală.' },
      { q: 'Pot încerca înainte să plătesc?', a: 'Da. Planul Free rămâne al tău, cu 200 de credite și loc pentru tine și un coleg. Nu ai nevoie de card.' },
    ],
  },

  // --- Enterprise Page ---
  enterpriseMeta: {
    title: 'Enterprise: on-premise și consultanță | Fineguide.ai',
    description:
      'Planuri personalizate, instalare on-premise, adaptarea platformei, SLA-uri și consultanță prin contract, pentru echipe cu cerințe de securitate sau scalare.',
  },
  enterprisePage: {
    hero: {
      title: 'Enterprise, în condițiile',
      titleAccent: ' tale.',
      subtitle:
        'Servicii dedicate pentru echipele care lucrează la scară mare: planuri personalizate, instalare on-premise, adaptarea platformei și consultanță, fiecare stabilită prin contractul tău.',
      cta: 'Contactează echipa de vânzări',
    },
    service: {
      eyebrow: 'Serviciu dedicat',
      heading: 'O echipă care îți cunoaște afacerea.',
      body:
        'Serviciul enterprise este stabilit printr-un contract și oferit de o echipă care îți învață procesele, sistemele și clienții, de la onboarding până la extindere.',
      items: [
        'Account manager dedicat',
        'Responsabil de onboarding și asistență la migrare',
        'Suport prioritar, cu SLA-uri trecute în contract',
        'Evaluări trimestriale și contribuții la roadmap',
      ],
    },
    onPremise: {
      eyebrow: 'Instalare on-premise',
      heading: 'Rulează Fineguide pe infrastructura ta.',
      body:
        'Pentru echipele din industrii reglementate sau cu cerințe stricte privind suveranitatea datelor, putem instala Fineguide pe propria ta infrastructură, ca serviciu stabilit prin contract, în rețeaua ta și după politicile tale de securitate și regulile tale de conformitate. Tu decizi ce iese, dacă iese ceva, din perimetrul tău.',
      items: [
        {
          title: 'Mediul tău',
          body: 'Instalat pe infrastructura pe care o deții sau o alegi. Noi facem și sprijinim instalarea conform contractului; infrastructura rămâne a ta.',
        },
        {
          title: 'Perimetrul tău',
          body: 'Datele rămân în interiorul rețelei tale. Nu există trafic către servicii terțe decât dacă îl permiți tu.',
        },
        {
          title: 'Condițiile tale de serviciu',
          body: 'Nivelul serviciului, orele de suport, instruirea și un account manager dedicat, stabilite în contract, nu promise pe o pagină web.',
        },
        {
          title: 'Conformitatea ta',
          body: 'Sprijin pentru evaluări de conformitate, audituri de securitate și verificări periodice după cadrele în care lucrezi, cum ar fi HIPAA, ISO 27001 sau reglementări regionale.',
        },
      ],
    },
    adaptation: {
      eyebrow: 'Adaptare',
      heading: 'Adaptat felului în care lucrezi.',
      body:
        'Nu există două organizații mari care să funcționeze la fel. Prin contract, adaptăm Fineguide la a ta, cu integrări personalizate cu sistemele interne, instalări white-label și personalizări care urmează felul în care lucrează efectiv echipa ta.',
      items: [
        'Integrări personalizate cu sistemele tale interne',
        'Instalare white-label, cu identitatea brandului tău',
        'Workflow-uri și module personalizate',
        'Linie directă către echipa de produs',
      ],
    },
    consultancy: {
      eyebrow: 'Consultanță',
      heading: 'Strategie, nu doar software.',
      body:
        'Consultanții Fineguide lucrează alături de echipa ta: proiectează asistenții, analizează fluxul conversațiilor și ajustează procesele, astfel încât platforma să aducă rezultate măsurabile din prima zi.',
      items: [
        'Strategie de implementare și lansare',
        'Designul conversațiilor și optimizarea asistenților',
        'Consultanță operațională pentru vânzări, suport și call center',
        'Instruire și sprijin pentru adoptare, pentru echipa ta',
      ],
    },
    plans: {
      eyebrow: 'Planuri',
      heading: 'Prețuri pe măsura volumului tău.',
      body:
        'Prețuri în funcție de volum, pachete de credite personalizate și instalări pentru mai multe organizații, construite în jurul consumului tău, nu limitate de el.',
      items: [
        'Pachete de credite personalizate și prețuri în funcție de volum',
        'Instalare pentru mai multe organizații, pe unități de business',
        'Contracte anuale cu termeni flexibili de reînnoire',
      ],
    },
    contactBlock: {
      heading: 'Vorbește cu noi.',
      subtitle:
        'Spune-ne despre echipa ta și revenim în cel mult o zi lucrătoare cu o propunere personalizată.',
      emailLabel: 'Email',
      email: 'enterprise@fineguide.ai',
      phoneLabel: 'Telefon',
      ctaLabel: 'Programează o discuție detaliată',
    },
    finalCta: {
      heading: 'Când ești gata, suntem aici.',
      subtitle: 'Scrie-ne, iar noi ne ocupăm de rest.',
      ctaLabel: 'Contactează echipa de vânzări',
    },
  },

  // --- Partners Page ---
  partnersMeta: {
    title: 'Program de parteneriat: comision de 20% | Fineguide.ai',
    description:
      'Devino partener Fineguide. Câștigi 20% din fiecare factură plătită de clienții aduși de tine și poți ceda o parte din ea ca reducere pentru ei.',
  },
  partnersPage: {
    hero: {
      title: 'Crește alături de',
      titleAccent: ' Fineguide.',
      subtitle:
        'Pentru agenții, integratori și consultanți care le aduc Fineguide clienților lor. Primești 20% din fiecare factură pe care o plătesc și, dacă vrei, le oferi o parte din ea ca reducere.',
      cta: 'Devino partener',
    },
    intro: {
      eyebrow: 'Programul de parteneri',
      heading: 'Expertiza ta, platforma noastră, venituri împărțite.',
      paragraphs: [
        'Fineguide este o platformă AI pentru relația cu clienții: asistenți AI pe toate canalele, un CRM comun, agenți AI pentru apeluri telefonice și verificarea calității fiecărui apel. Companiile obțin cel mai mult din ea alături de cineva care le cunoaște deja sistemele și clienții. Aici intervin partenerii.',
        'Lucrăm cu integratori și furnizori de servicii care conectează Fineguide la CRM-ul, liniile telefonice și canalele de mesagerie ale clienților lor și îi ajută să comunice mai bine cu propriii clienți. Tu păstrezi relația cu clientul și serviciile pe care le construiești în jurul ei. Noi ne ocupăm de platformă și împărțim veniturile cu tine cât timp clientul rămâne.',
      ],
      points: [
        { title: 'Tu', body: 'Aduci clientul, configurezi Fineguide în jurul sistemelor lui și îți facturezi propriile servicii.' },
        { title: 'Noi', body: 'Ne ocupăm de platformă și o îmbunătățim continuu, așa că ce configurezi tu devine tot mai bun.' },
        { title: 'Împreună', body: '20% din ce plătește fiecare client către Fineguide ajunge la tine, lună de lună.' },
      ],
    },
    commission: {
      eyebrow: 'Comisionul partenerilor',
      figure: '20%',
      heading: 'Din fiecare factură plătită de clienții tăi.',
      body:
        'Nu este un bonus unic de recomandare. În fiecare lună în care un client adus de tine plătește Fineguide, 20% din factură este al tău, cât timp rămâne client.',
    },
    discounts: {
      eyebrow: 'Reduceri pentru clienții tăi',
      heading: 'Păstrezi toți cei 20% sau îi împarți.',
      body:
        'Cei 20% sunt ai tăi și îi împarți cum vrei. Îi păstrezi integral sau oferi clienților aduși de tine o reducere din ei, ca să închizi mai ușor vânzarea. Alegi reducerea pentru fiecare client, iar partea ta se calculează mereu din prețul de listă.',
      discountLabel: 'Reducere client',
      keepLabel: 'Păstrezi',
      rows: [
        { discount: '0%', keep: '20%' },
        { discount: '5%', keep: '15%' },
        { discount: '10%', keep: '10%' },
      ],
      example: 'La fiecare $100 din prețul de listă, cu o reducere de 10%, clientul tău plătește $90, iar $10 sunt ai tăi.',
    },
    whyBuy: {
      eyebrow: 'De ce vor cumpăra clienții tăi',
      heading: 'Ușor de început, cu o platformă întreagă în care să crească.',
      body:
        'Nu vinzi un singur instrument. Fineguide reunește asistenți AI, un CRM comun, apeluri și cunoștințele echipei pe o singură platformă, iar clienții tăi pot începe pe planul Free, cu 200 de credite și fără card, apoi trec la un plan plătit când se amortizează.',
      items: [
        { title: 'Asistenți AI', body: 'Răspund clienților pe web, WhatsApp, Telegram, Instagram, Messenger, Slack și Discord.', href: '/ai-assistants', image: '/images/photos/channels-phone.jpg' },
        { title: 'CRM', body: 'Conversațiile, lead-urile și sarcinile pe aceeași fișă de client.', href: '/crm', image: '/images/photos/account-review.jpg' },
        { title: 'Voice QA', body: 'Fiecare apel transcris și evaluat după criteriile stabilite de fiecare departament.', href: '/voice-qa', image: '/images/photos/call-review.jpg' },
        { title: 'Telefonie AI', body: 'Agenți AI în apeluri live, primite și inițiate.', href: '/voice-ai', image: '/images/photos/agent-call.jpg' },
      ],
      linkLabel: 'Descoperă platforma',
    },
    earnings: {
      eyebrow: 'Cum câștigi',
      heading: 'Comision pe care îl poți verifica, factură cu factură.',
      body:
        'Fiecare factură plătită de un client adus de tine se adaugă la soldul tău. Procentul se înregistrează pe fiecare plată în momentul în care o câștigi, așa că o schimbare ulterioară a procentului nu modifică ce ai câștigat deja.',
      items: [
        {
          title: 'Fără dată de expirare',
          body: 'Primești comision din fiecare factură pe care o plătește clientul tău, lună de lună, nu doar din prima.',
        },
        {
          title: 'Clienții rămân ai tăi',
          body: 'Primești un cod de recomandare. Odată legat de tine, un cont rămâne legat de tine și nu este mutat niciodată la alt partener.',
        },
        {
          title: 'Bani sau credite',
          body: 'Retragi soldul în dolari americani când ajunge la $200 sau transformi orice parte din el în credite Fineguide pentru contul tău.',
        },
        {
          title: 'Un portal doar al tău',
          body: 'partners.fineguide.ai îți arată clienții, fiecare comision și fiecare plată, și exportă registrul comisioanelor oricând ai nevoie.',
        },
      ],
      imageAlt: 'Un consultant într-o cafenea, zâmbind în timp ce se uită la telefon',
    },
    audience: {
      eyebrow: 'Pentru cine este',
      heading: 'Pentru cei care consiliază deja afaceri.',
      body:
        'De obicei, partenerii sunt aproape de client cu mult înaintea noastră. Dacă clienții te întreabă despre suport, vânzări sau call center, Fineguide îți oferă ceva concret de pus în fața lor.',
      items: [
        'Agenții digitale și de marketing',
        'Integratori software și firme de consultanță IT',
        'Consultanți pentru call center și suport clienți',
        'Specialiști în CRM și automatizări',
      ],
      imageAlt: 'Un consultant care îi explică unei antreprenoare un plan schițat pe hârtie',
    },
    steps: {
      eyebrow: 'Cum devii partener',
      imageAlt: 'Proprietara unei agenții vorbind la telefon lângă fereastra biroului',
      heading: 'Trei pași ca să devii partener.',
      items: [
        {
          title: 'Înregistrează-te în Fineguide',
          body: 'Creează-ți contul Fineguide. Este gratuit și nu ai nevoie de card. Dacă ai deja un cont, treci direct la pasul 2.',
          link: { label: 'Înregistrează-te', href: 'https://app.fineguide.ai/register' },
        },
        {
          title: 'Intră în portalul de parteneri',
          body: 'Deschide partners.fineguide.ai și intră cu contul tău Fineguide.',
          link: { label: 'Deschide portalul de parteneri', href: 'https://partners.fineguide.ai' },
        },
        {
          title: 'Completează formularul de partener',
          body: 'Spune-ne despre compania ta, site-ul tău și clienții cu care lucrezi. Analizăm fiecare cerere și îți răspundem în cel mult o zi lucrătoare. După aprobare, portalul îți dă linkul de recomandare și poți începe să aduci clienți.',
        },
      ],
    },
    faq: {
      heading: 'Întrebări frecvente ale partenerilor',
      items: [
        { q: 'Cine poate deveni partener?', a: 'Integratori, firme de consultanță IT, specialiști în CRM și automatizări, consultanți pentru suport clienți și call center, precum și agenții care consiliază companii în vânzări, suport sau relația cu clienții. Dacă clienții tăi vin la tine pentru aceste lucruri, ești potrivit.' },
        { q: 'Trebuie să fiu client Fineguide?', a: 'Ai nevoie de un cont Fineguide ca să aplici, iar planul Free este suficient. Nu ai nevoie de un plan plătit ca să devii partener.' },
        { q: 'Cum sunt legați clienții de mine?', a: 'Prin linkul tău de recomandare. Când un client își creează contul din el, acel cont este legat de tine din prima zi. Contează primul partener de care este legat un cont, iar contul nu este mutat niciodată la alt partener.' },
        { q: 'Ce se întâmplă dacă un client se înregistrează fără linkul meu?', a: 'Scrie-ne la contact@fineguide.ai cu datele clientului. Verificăm și legăm noul cont de tine.' },
        { q: 'Pot să le facturez clienților propriile mele servicii?', a: 'Da. Configurarea, integrarea, instruirea și suportul continuu sunt serviciile tale, cu prețurile și facturile tale. Comisionul de 20% vine în plus.' },
        { q: 'Cât timp primesc comision?', a: 'Cât timp clientul continuă să plătească. Nu există o dată de expirare, așa că primești comision lună de lună, nu doar în primul an.' },
        { q: 'Cum funcționează reducerile pentru clienții mei?', a: 'Stabilești în portalul de parteneri o reducere pentru fiecare client, de până la 20%. Ea se scade din partea ta: dacă îi oferi unui client 10% reducere, păstrezi 10% din prețul de listă.' },
        { q: 'Pot vedea cât plătesc clienții mei?', a: 'Da. Portalul îți arată clienții, plățile lor și comisionul pe care ți l-a adus fiecare, iar registrul de comisioane îl poți exporta oricând.' },
        { q: 'Cum și când sunt plătit?', a: 'Soldul tău crește pe măsură ce clienții plătesc. Când ajunge la $200 îl poți retrage prin transfer bancar, într-un cont IBAN, un cont bancar din SUA sau prin SWIFT. Poți transforma oricând orice parte din el în credite Fineguide.' },
        { q: 'Ce se întâmplă dacă un client renunță?', a: 'Comisionul se oprește când se opresc plățile lui. Tot ce ai câștigat până atunci rămâne în soldul tău.' },
        { q: 'Costă ceva să devin partener?', a: 'Nu. Parteneriatul este gratuit.' },
      ],
    },
    contactBlock: {
      heading: 'Devino partener.',
      subtitle: 'Trei pași, câteva minute.',
      questions: 'Ai întrebări înainte?',
      emailLabel: 'Email',
      email: 'contact@fineguide.ai',
      emailSubject: 'Parteneriat',
      callLabel: 'Preferi să vorbim întâi?',
      ctaLabel: 'Programează o discuție',
    },
    finalCta: {
      heading: 'Adu Fineguide clienților tăi.',
      subtitle: 'Te înregistrezi, deschizi portalul de parteneri și completezi formularul. Durează câteva minute.',
      ctaLabel: 'Mergi la portalul de parteneri',
      ctaHref: 'https://partners.fineguide.ai',
    },
  },

  // --- Pagina Despre ---
  // Aceleași fapte despre proprietate ca în en.ts, afișate vizibil pe pagină.
  aboutMeta: {
    title: 'Despre Fineguide.AI | Compania, fondatorul, contact',
    description:
      'Fineguide.AI este o platformă de CRM și automatizare bazată pe AI, operată de EightCell Labs, Inc., o corporație din Delaware. Despre companie, fondator și contact.',
  },
  aboutPage: {
    hero: {
      eyebrow: 'Despre noi',
      title: 'Compania din spatele',
      titleAccent: ' Fineguide.AI.',
      subtitle:
        'Fineguide.AI este o platformă de CRM și automatizare a afacerii construită pe AI, pentru echipele care vorbesc zilnic cu clienții, oriunde ar lucra.',
    },
    company: {
      eyebrow: 'Ce este Fineguide',
      heading: 'O singură platformă pentru tot ce ține de clienții tăi.',
      body:
        'Fineguide reunește asistenți AI, un CRM, un inbox comun, apeluri telefonice AI și evaluarea calității apelurilor pe o singură platformă, ca o afacere să răspundă fiecărui client, să păstreze o singură fișă pentru fiecare și să vadă cum a decurs fiecare apel. AI-ul preia partea repetitivă; echipa ta păstrează relațiile.',
      audienceLabel: 'Pentru cine este',
      audience: [
        'Antreprenori care vor ca fiecare solicitare să primească răspuns, inclusiv în afara programului',
        'Echipe de vânzări care califică lead-uri și lucrează pe un pipeline',
        'Echipe de suport care împart un singur inbox pentru chat și email',
        'Echipe de call center care evaluează apelurile și derulează campanii de apeluri',
      ],
    },
    platform: {
      eyebrow: 'Platforma',
      heading: 'Ce face Fineguide.',
      items: [
        {
          name: 'Asistenți AI',
          desc: 'Răspund clienților pe site, WhatsApp, Telegram, Instagram, Messenger, Slack și Discord, din cunoștințele pe care le primesc de la tine, și scriu în CRM ce află.',
        },
        {
          name: 'CRM',
          desc: 'Contacte, companii, tranzacții și pipeline-uri, sarcini, verificarea dublurilor și rapoarte de vânzări, toate pe aceeași fișă de client.',
        },
        {
          name: 'Mesaje și Inbox',
          desc: 'Un inbox de echipă pentru toate canalele de chat și pentru emailul tău, cu coadă de rutare, departamente și predare către un om.',
        },
        {
          name: 'Telefonie AI și Campanii',
          desc: 'Apeluri telefonice AI pe numerele tale, prin SIP, primite și efectuate, plus campanii de apeluri de prospectare, sondaj și promoție.',
        },
        {
          name: 'Voice QA',
          desc: 'Fiecare apel înregistrat este transcris și evaluat după regulile tale, pe departamente, cu citatele din spatele fiecărei note.',
        },
        {
          name: 'Workspace',
          desc: 'Documente pe blocuri pentru playbook-uri, brief-uri și dosare legate de contactele tale.',
        },
        {
          name: 'Automatizări',
          desc: 'Automatizări n8n pe o instanță găzduită de Fineguide pentru tine sau pe propria ta instanță, plus acțiuni pentru asistenți și webhook-uri.',
        },
      ],
    },
    origin: {
      eyebrow: 'Unde suntem',
      heading: 'Operat de EightCell Labs, Inc.',
      body:
        'Fineguide.AI este operat de EightCell Labs, Inc., o corporație din Delaware, 3 Germay Dr, Unit 4 #3469, Wilmington, DE 19804, Statele Unite ale Americii. Telefon +1 408 313 8452, email ops@fineguide.ai. Fineguide lucrează cu companii din toată lumea; acest site este disponibil în română, engleză și rusă.',
    },
    founder: {
      eyebrow: 'Compania și fondatorul',
      heading: 'Cine deține Fineguide.AI.',
      name: 'Liviu Maftuleac',
      role: 'Fondator, proprietar și deținător',
      body:
        'Liviu Maftuleac este unicul fondator, proprietar și deținător al Fineguide.AI. Este, de asemenea, unicul fondator, proprietar și deținător al EightCell Labs.',
    },
    advisors: {
      eyebrow: 'Consilieri',
      body:
        'Corneliu Maftuleac este consilier. Nu deține nicio parte din Fineguide.AI sau EightCell Labs și nu are nicio atribuire în cadrul acestora.',
    },
    contact: {
      heading: 'Scrie-ne.',
      body: 'Pentru întrebări despre companie, despre platformă sau despre o colaborare, scrie-ne.',
      emailLabel: 'Email',
      email: 'contact@fineguide.ai',
      linkLabel: 'Mergi la pagina de contact',
    },
  },

  // --- Contact Page ---
  contactMeta: {
    // Must differ from the English title - two URLs with the same <title> make
    // Google pick one and drop the other from the index.
    title: 'Contactează echipa Fineguide.ai',
    description: 'Contactează echipa Fineguide pentru întrebări, suport tehnic sau ca să discutăm cum te poate ajuta platforma noastră AI în afacerea ta.',
  },
  contact: {
    heading: 'Contactează-ne',
    subtitle: 'Vrei să afli cum poate Fineguide să schimbe felul în care comunici cu clienții? Scrie-ne și îți răspundem cât mai repede.',
    talkHeading: 'Hai să vorbim',
    talkText: 'Fie că vrei să automatizezi suportul, să atragi mai multe lead-uri sau să integrezi AI în procesele tale, suntem aici să te ajutăm.',
    emailLabel: 'Email',
    phoneLabel: 'Telefon',
    demoLabel: 'Programează un demo',
    demoSubtext: 'Prezentare personalizată a platformei',
    responseNote: 'De obicei răspundem în 2-4 ore în zilele lucrătoare.',
    demoCta: 'Programează demo',
    formHeading: 'Trimite-ne un mesaj',
    nameLabel: 'Nume',
    namePlaceholder: 'Numele tău',
    emailFieldLabel: 'Email',
    emailPlaceholder: 'email@companie.com',
    subjectLabel: 'Subiect',
    subjectDefault: 'Alege un subiect',
    subjectOptions: ['Întrebare vânzări', 'Suport tehnic', 'Parteneriat', 'Întrebare generală', 'Altul'],
    messageLabel: 'Mesaj',
    messagePlaceholder: 'Spune-ne cum te putem ajuta...',
    submitButton: 'Trimite mesaj',
    submitting: 'Se trimite...',
    successMessage: 'Mulțumim! Mesajul tău a fost trimis. Îți răspundem cât mai curând.',
    errorMessage: 'A apărut o eroare. Te rugăm să încerci din nou.',
    botCheckFailed: 'Nu am putut confirma că ești o persoană. Te rugăm să încerci din nou.',
    botCheckChallenge: 'Bifează caseta din partea de jos a paginii pentru a confirma că ești o persoană.',
    validationName: 'Numele este obligatoriu.',
    validationEmail: 'Te rugăm să introduci o adresă de email validă.',
    validationMessage: 'Mesajul este obligatoriu.',
    faqHeading: 'Întrebări frecvente',
    faqSubheading: 'Despre procesul de contact și suport',
    faq: [
      { q: 'Cât de repede primesc răspuns?', a: 'De obicei răspundem în 2-4 ore în zilele lucrătoare (luni-vineri, 9:00-18:00). Pentru urgențe, te rugăm să menționezi acest lucru în mesaj.' },
      { q: 'Pot programa un demo în loc?', a: 'Bineînțeles! Poți <a href="/ro/schedule-demo/">programa un demo personalizat</a> pentru a vedea Fineguide în acțiune. Specialiștii noștri îți vor prezenta platforma în funcție de nevoile tale.' },
      { q: 'Ce informații ar trebui să includ?', a: 'Include numele companiei, provocările actuale cu clienții și ce vrei să obții cu automatizarea AI. Cu cât ne dai mai multe detalii, cu atât răspunsul nostru va fi mai util.' },
    ],
  },

  // --- Schedule Demo Page ---
  scheduleDemoMeta: {
    title: 'Programează un demo | Fineguide.ai',
    description: 'Programează un demo personalizat al platformei Fineguide și află cum califici mai multe lead-uri, oferi suport mai bun și automatizezi munca repetitivă.',
  },
  scheduleDemo: {
    heading: 'Programează un demo<br class="hidden sm:block" /> personalizat',
    subtitle: 'Află cum poate Fineguide să schimbe felul în care comunici cu clienții, într-o demonstrație adaptată nevoilor și domeniului tău.',
    stats: [
      { value: '30 min', label: 'Demo personalizat' },
      { value: 'Live', label: 'Prezentare a platformei' },
      { value: 'Pe măsură', label: 'Adaptat domeniului tău' },
      { value: 'Gratuit', label: 'Fără obligații' },
    ],
    bullets: ['Fără presiune de vânzări', 'Exemple din domeniul tău', 'Sesiune de întrebări și răspunsuri'],
    calendarHeading: 'Alege o dată convenabilă',
    calendarSubtext: 'Folosește calendarul de mai jos pentru a-ți programa demo-ul',
    expectHeading: 'Ce include demo-ul',
    expectSubtext: 'Specialiștii noștri vor prezenta platforma într-o sesiune adaptată nevoilor tale.',
    expectCards: [
      { title: 'Prezentare a platformei', text: 'Parcurgem asistenții AI, CRM-ul, workspace-ul, Voice QA, Telefonia AI și automatizările n8n, ca un tot unitar.', duration: '~15 minute' },
      { title: 'Exemple din domeniul tău', text: 'Cazuri reale, adaptate domeniului și modelului tău de afaceri.', duration: '~10 minute' },
      { title: 'Întrebări și răspunsuri', text: 'Întreabă despre implementare, prețuri, integrări și cum se potrivește Fineguide în workflow-ul tău.', duration: '~5 minute' },
    ],
    faqHeading: 'Întrebări frecvente',
    faqSubheading: 'Despre procesul de demo',
    faq: [
      { q: 'Cât durează demo-ul?', a: 'Demo-ul standard durează 30 de minute, dar îl putem adapta nevoilor tale. Ne concentrăm pe funcționalitățile cele mai relevante pentru tine.' },
      { q: 'Este un apel de vânzări?', a: 'Nu te presăm în niciun fel. Este o demonstrație de produs care te ajută să decizi dacă Fineguide se potrivește afacerii tale. Vrem să-ți fim de folos și să-ți răspundem la întrebări.' },
      { q: 'Pot aduce și echipa?', a: 'Absolut! Te încurajăm să inviți colegii relevanți. Cu cât mai mult context avem despre nevoile tale, cu atât mai bine putem personaliza demo-ul.' },
      { q: 'Ce fac dacă trebuie să reprogramez?', a: 'Nicio problemă! Răspunde la email-ul de confirmare sau contactează-ne direct. Suntem flexibili și găsim cu plăcere un moment potrivit pentru toată lumea.' },
    ],
  },
  // --- Profilul fondatorului (/ro/about/liviu-maftuleac/) ---
  founderMeta: {
    title: 'Liviu Maftuleac, fondatorul Fineguide.AI | Fineguide',
    description:
      'Liviu Maftuleac este unicul fondator, proprietar și deținător al Fineguide.AI și EightCell Labs. Profilul și articolele lui de pe blogul Fineguide.',
  },
  founderPage: {
    eyebrow: 'Fondator',
    role: 'Fondator, proprietar și deținător al Fineguide.AI și EightCell Labs',
    body:
      'Liviu Maftuleac a fondat Fineguide.AI, platforma de CRM și automatizare a afacerilor construită în jurul AI. Este unicul ei fondator, proprietar și deținător, precum și unicul fondator, proprietar și deținător al EightCell Labs.',
    companiesHeading: 'Companii',
    companies: [
      { name: 'Fineguide.AI', desc: 'Platformă de CRM și automatizare construită în jurul AI: asistenți AI, CRM, inbox comun, apeluri AI și evaluarea apelurilor.', href: 'https://fineguide.ai/' },
      { name: 'EightCell Labs', desc: 'O companie pe care a fondat-o și o deține.' },
    ],
    articlesHeading: 'Articole',
    articlesNote: 'Tot ce a scris Liviu pe blogul Fineguide, de la cele mai noi. Articolele sunt în limba în care au fost publicate.',
    minRead: 'min de citit',
    profileLink: 'Profilul lui Liviu Maftuleac',
  },
};
