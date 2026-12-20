import type { Translations } from './types';

export const ro: Translations = {
  // --- Navbar ---
  nav: {
    overview: 'Acasă',
    platform: 'Platformă',
    assistants: 'Asistenți AI',
    crm: 'CRM',
    voiceQa: 'Evaluarea apelurilor',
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
    tagline: 'O singură platformă pentru fiecare conversație cu clienții: asistenți AI pe chat și telefon, un inbox comun, un CRM și evaluarea apelurilor.',
    product: 'Produs',
    company: 'Companie',
    about: 'Despre noi',
    compare: 'Comparații',
    scheduleDemo: 'Programați o demonstrație',
    enterprise: 'Enterprise',
    partners: 'Parteneri',
    contact: 'Contact',
    privacy: 'Confidențialitate',
    terms: 'Termeni',
    copyright: 'Toate drepturile rezervate.',
  },

  // --- Homepage meta ---
  indexMeta: {
    title: 'Fineguide | Asistenți AI, CRM și evaluarea apelurilor într-o platformă',
    description:
      'AI care răspunde la chaturi și apeluri, un inbox comun, un CRM care se completează singur și o notă pentru fiecare apel. O platformă pentru fiecare conversație cu clienții. Începeți gratuit.',
  },

  // --- Hero ---
  hero: {
    title: 'Transformați felul în care afacerea dumneavoastră comunică cu clienții.',
    subtitle:
      'Conversațiile, CRM-ul, canalele și fluxurile de lucru, reunite într-o singură platformă construită pe AI de la bun început.',
    ctaPrimary: 'Începeți acum',
    ctaSecondary: 'Programați o demonstrație',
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
        desc: 'AI care răspunde clienților pe web, WhatsApp, Telegram, Instagram, Messenger și Slack.',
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
        desc: 'Email adevărat: conectați-vă propriile căsuțe și domenii prin IMAP și SMTP, cu reguli care sortează emailurile noi.',
      },
      {
        name: 'Workspace',
        desc: 'Documente, decizii și cunoștințe de echipă, alături de fișa clientului.',
      },
      {
        name: 'Automatizări',
        desc: 'Automatizări n8n, pe o instanță găzduită de Fineguide pentru dumneavoastră sau pe instanța dvs. proprie, plus acțiuni pentru asistenți și webhook-uri care leagă Fineguide de restul aplicațiilor dvs.',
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
      'Puneți la lucru asistenți care învață din documentele dumneavoastră, respectă regulile dvs. și notează ce contează. Îi întâmpină pe clienți pe toate canalele pe care sunteți prezenți și transformă fiecare conversație în date structurate, gata de folosit de echipa dvs.',
    features: [
      'Canale: Web · WhatsApp · Telegram · Instagram · Messenger · Slack',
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
      'Voice QA evaluează apelurile automat, pe departamente, după regulile dumneavoastră și în limbile pe care le vorbește echipa. Cu Telefonia AI, aceiași asistenți care vă gestionează chatul răspund și la telefon.',
    features: [
      'Transcriere și evaluare automată pe fiecare apel',
      'Criterii de evaluare și ponderi pentru fiecare departament',
      'Feedback pentru agenți și dashboard-uri cu evoluția în timp',
      'Se conectează la sistemul dumneavoastră de telefonie prin SIP',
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
    linkLabel: 'Descoperiți Mesaje și Inbox',
  },
  // --- Campanii (telefonie outbound) ---
  campaigns: {
    eyebrow: 'Campanii',
    title: 'Campanii de apeluri care se derulează singure.',
    body:
      'Creați o audiență, alegeți scopul apelului și lăsați asistenții să parcurgă lista. Testați mai întâi pe numărul dumneavoastră, urmăriți campania în timp real și puneți-o pe pauză oricând.',
    linkLabel: 'Descoperiți campaniile',
  },

  // --- Workspace + Automations ---
  workspaceAutomations: {
    workspace: {
      eyebrow: 'Workspace',
      title: 'Documentele echipei, lângă fișa clientului.',
      body:
        'Un editor bazat pe blocuri pentru playbook-uri, brief-uri și cunoștințe de echipă, conectat la aceleași contacte și clienți cu care echipa dumneavoastră lucrează deja.',
      features: [
        'Editor cu blocuri și comenzi slash',
        'Foldere ierarhice, reorganizate prin drag-and-drop',
        'Căutare după titlul documentului',
        'Coș de gunoi cu recuperare',
      ],
    },
    automations: {
      eyebrow: 'Automatizări',
      title: 'Legați Fineguide de restul aplicațiilor dumneavoastră.',
      body:
        'Rulați automatizări n8n pe o instanță găzduită de Fineguide pentru dumneavoastră sau o conectați pe cea pe care o folosiți deja. Le dați asistenților acțiuni care apelează propriile dvs. sisteme și trimiteți ce se întâmplă într-o conversație către orice adresă care primește webhook-uri.',
      linkLabel: 'Descoperiți automatizările',
      features: [
        'O instanță n8n găzduită de Fineguide pentru dumneavoastră sau propria dvs. instanță, conectată la cont',
        'Importați ca acțiune a asistentului un workflow n8n care pornește de la un webhook',
        'Acțiuni personalizate create dintr-o comandă cURL lipită, cu secrete salvate și un panou de test',
        'Webhook-uri pentru mesaje, sesiuni, tichete, evaluări și informațiile colectate',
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
        prose: 'platformă în locul celor șapte aplicații pe care altfel le-ați lega cu sârmă.',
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
    title: 'Datele dumneavoastră, în condițiile dumneavoastră.',
    body:
      'Când aveți nevoie, Fineguide poate fi instalat pe propria dvs. infrastructură, printr-un contract enterprise, așa că dumneavoastră decideți ce iese din rețeaua dvs. Vă sprijinim și la evaluările de conformitate și auditurile de securitate.',
    linkLabel: 'Vedeți opțiunile Enterprise',
  },

  moduleLinks: {
    assistants: 'Descoperiți Asistenții',
    crm: 'Descoperiți CRM-ul',
  },

  integrationsRibbon: {
    eyebrow: 'Se integrează cu aplicațiile pe care le folosiți deja',
    items: [
      'WhatsApp',
      'Telegram',
      'Instagram',
      'Messenger',
      'Slack',
      'AmoCRM',
      'Kommo',
      'Zendesk',
      'HelpScout',
      'n8n',
    ],
  },

  // --- Final CTA ---
  finalCta: {
    heading: 'Gata să aduceți totul într-un singur loc?',
    body:
      'Vedeți în 30 de minute cum ar funcționa Fineguide în afacerea dumneavoastră.',
    ctaPrimary: 'Începeți acum',
    ctaSecondary: 'Vorbiți cu echipa de vânzări',
  },

  // --- AI Assistants page ---
  assistantsPage: {
    meta: {
      title: 'Asistent virtual AI pentru WhatsApp, Telegram și site | Fineguide',
      description:
        'Asistenți AI care învață din documentele dumneavoastră, respectă regulile dvs. și rețin ce contează, pe web, WhatsApp, Telegram, Instagram, Messenger și Slack.',
    },
    hero: {
      title: 'Asistenți AI care gestionează',
      titleAccent: ' conversațiile.',
      subtitle:
        'Asistenți care învață din documentele dumneavoastră, respectă regulile dvs. și notează ce contează, pe toate canalele pe care sunteți prezenți.',
      ctaPrimary: 'Începeți acum',
      ctaSecondary: 'Programați o demonstrație',
    },
    intro: {
      eyebrow: 'Modulul Asistenți',
      body:
        'Fiecare asistent este un AI configurabil care întâmpină clienții, răspunde la întrebări, califică lead-uri și scrie date structurate în CRM. Dumneavoastră decideți ce știe, cum vorbește, când predă conversația unui om și ce informații reține, apoi îl activați pe canalele pe care clienții dvs. le folosesc deja.',
      screenshotAlt: 'Analytics asistent Fineguide, sesiuni, satisfacție, sentiment',
    },
    channels: {
      eyebrow: 'Canale',
      heading: 'Un singur asistent. Toate canalele.',
      body:
        'Îl configurați o singură dată. Asistentul apare acolo unde sunt clienții dumneavoastră: în widgetul de pe site, în inboxurile rețelelor sociale, în aplicațiile de mesagerie și, prin integrările CRM, chiar în aplicațiile pe care echipa le folosește deja.',
      groups: [
        {
          label: 'Direct',
          items: 'Widget web · WhatsApp · Telegram · Instagram · Messenger · Slack',
        },
        {
          label: 'Integrări CRM',
          items: 'AmoCRM · Kommo',
        },
      ],
    },
    configuration: {
      eyebrow: 'Configurare',
      heading: 'Ajustați fiecare detaliu.',
      body:
        'Setările implicite funcționează din prima. Când aveți nevoie de mai mult, puteți ajusta personalitatea, cunoștințele, vocea, extragerea datelor, acțiunile și predarea către un om.',
      blocks: [
        {
          title: 'Personalitate',
          body:
            'Prompt de sistem, stil de comunicare și nivel de detaliu. Adăugați tonul brandului dumneavoastră sau limitați asistentul la un anumit rol.',
        },
        {
          title: 'Bază de cunoștințe',
          body:
            'Încărcați documente, adăugați URL-uri sau atașați PDF-uri. Asistentul răspunde din cunoștințele pe care i le dați, și îl puteți limita doar la ce a învățat de la dumneavoastră.',
        },
        {
          title: 'Voce',
          body:
            'Vocea cu care vorbește asistentul în apelurile telefonice și în modul de conversație vocală al widgetului de pe site. Alegeți o voce anume sau doar genul vocii, masculină ori feminină, și ascultați cum sună înainte de lansare.',
        },
        {
          title: 'Variabile de sesiune',
          body:
            'Definiți câmpurile pe care asistentul le extrage din conversație (nume, intenție, buget, problemă) și ele ajung automat pe contactul clientului din CRM.',
        },
        {
          title: 'Acțiuni',
          body:
            'Apelați propriile dumneavoastră sisteme direct din conversație: o acțiune HTTP creată dintr-o comandă cURL lipită sau un workflow n8n importat ca acțiune. Programați întâlniri prin propriul dvs. sistem de programări, deschideți tichete, transferați conversația unui coleg.',
        },
        {
          title: 'Predare către un coleg',
          body:
            'Conversația trece la un om, după reguli clare, când clientul cere asta sau când asistentul ajunge la limitele stabilite de dumneavoastră.',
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
        'Asistentul identifică intenția, extrage câmpurile pe care le-ați definit și răspunde pe baza informațiilor dumneavoastră',
        'Persoana devine contact în CRM, sau este recunoscută în contactul pe care îl aveți deja, fără introducere manuală',
        'Câmpurile personalizate completează contactul, așa că datele pot fi căutate, segmentate și folosite în automatizări',
        'Conversațiile în desfășurare se adună într-un singur loc, iar rapoartele se grupează pe asistent, canal și perioadă',
      ],
    },
    leadAnatomy: {
      eyebrow: 'Anatomia unui contact',
      heading: 'Un contact înseamnă mai mult decât un nume și un număr de telefon.',
      body:
        'Asistenții scriu automat pe contactul clientului informațiile care contează pentru dumneavoastră, pe fiecare canal. Datele de identificare sunt incluse. Câmpurile personalizate, precum bugetul, serviciul solicitat sau data mutării, le definiți dumneavoastră, pentru afacerea dvs.',
      card: {
        title: 'Contact',
        meta: 'WhatsApp · acum 2 minute',
        fields: [
          { label: 'Nume', value: 'Maria Popescu', ai: false },
          { label: 'Telefon', value: '+40 720 123 456', ai: false },
          { label: 'Email', value: 'maria.p@example.com', ai: false },
          { label: 'Serviciu solicitat', value: 'Voice QA · 5 agenți', ai: true },
          { label: 'Buget', value: '€2.000 - €4.000 / lună', ai: true },
          { label: 'Intenție', value: 'Prețuri și demo', ai: true },
          { label: 'Conversație', value: 'Chat WhatsApp, atașat', ai: false },
        ],
        footerLabel: 'AI',
        footerNote:
          'Câmpurile marcate AI sunt completate pe contact de asistent, pe baza conversației. Le puteți defini pe ale dumneavoastră în configurarea asistentului.',
      },
      industries: {
        heading: 'Fiecare afacere, alte câmpuri.',
        body: 'Ce captați depinde de ce trebuie să știe echipa dumneavoastră:',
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
      heading: 'Gata să vă puneți asistentul la treabă?',
      body: 'Vedeți în 30 de minute un asistent configurat pentru afacerea dumneavoastră.',
      ctaPrimary: 'Începeți acum',
      ctaSecondary: 'Programați o demonstrație',
    },
  },

  // --- CRM page ---
  crmPage: {
    meta: {
      title: 'Program CRM cu AI: o singură fișă de client | Fineguide',
      description:
        'Un CRM organizat în jurul fișei de client: contacte, companii, oportunități, sarcini și dubluri, cu asistenți care rețin persoana în timpul conversației.',
    },
    hero: {
      title: 'O singură fișă de client. Toate echipele.',
      titleAccent: ' Toate conversațiile.',
      subtitle:
        'Asistentul reține persoana și programează revenirea. Echipa dumneavoastră duce oportunitatea mai departe. Toată lumea citește aceeași fișă, fără exporturi și importuri nesfârșite între programe.',
      ctaPrimary: 'Începeți acum',
      ctaSecondary: 'Programați o demonstrație',
    },
    intro: {
      eyebrow: 'Modulul CRM',
      screenshotAlt: 'Doi colegi la birou, discutând despre un client peste un caiet deschis',
    },
    surfaces: {
      eyebrow: 'În interiorul CRM-ului',
      heading: 'Șase ecrane, o singură fișă de client.',
      body:
        'Fiecare ecran este o altă vedere asupra acelorași date, așa că nu dublați munca, nu pierdeți contextul și nu vă întrebați care unealtă are ultima versiune.',
      items: [
        {
          name: 'Contacte',
          desc: 'Oamenii cu care lucrați, fiecare cu toate numerele de telefon pe care le are, cu emailul și cu identitatea de pe fiecare aplicație de mesagerie de unde a scris.',
        },
        {
          name: 'Companii',
          desc: 'Fișe de cont cu adresa lor de email, așa că un mesaj de la billing@ ajunge la companie chiar dacă nimeni de acolo nu este încă un contact. O persoană poate aparține mai multor companii.',
        },
        {
          name: 'Oportunități',
          desc: 'Pipeline-ul dumneavoastră ca panou sau ca tabel, cu valoare, monedă, probabilitate, dată estimată de închidere și un responsabil. Salvați o vizualizare și o partajați cu echipa.',
        },
        {
          name: 'Sarcini',
          desc: 'Reveniri și apeluri programate, pe panouri pe care le denumiți dumneavoastră, ca tabel sau ca un calendar. Fiecare sarcină știe dacă a creat-o un om, un asistent sau o conversație.',
        },
        {
          name: 'Dubluri',
          desc: 'Fineguide caută în fundal aceeași persoană înregistrată de două ori și pune perechile aici, cu dovezile, ca cineva să confirme sau să respingă.',
        },
        {
          name: 'Rapoarte',
          desc: 'Pipeline deschis, prognoză ponderată, rata de câștig, media zilelor până la câștig, oportunități pe etape și un clasament pe responsabili.',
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
        'Din fiecare email primit, persoanele externe devin contacte, iar conversația este pusă pe fișa expeditorului sau a companiei lui',
        'Dublurile sunt găsite după asemănarea numelui și după semnale clare, cum ar fi un număr de WhatsApp pe care îl aveți deja, apoi sunt confirmate de un om, niciodată unite pe ascuns',
        'O comasare mută dintr-o dată toate oportunitățile, sarcinile, conversațiile, etichetele și fișierele, și păstrează fișa înlocuită în loc să o șteargă',
        'O pagină per client: ce s-a întâmplat, conversațiile lui, emailul, oportunitățile, sarcinile, fișierele și comentariile echipei',
      ],
    },
    work: {
      eyebrow: 'Lucrul pe pipeline',
      heading: 'O structură pe care echipa chiar o respectă.',
      body:
        'Un pipeline este util doar dacă are câmpurile potrivite felului în care vindeți. Etapele, motivele, tipurile de sarcini și câmpurile personalizate le definiți dumneavoastră, iar raportarea urmează ce ați setat.',
      blocks: [
        {
          title: 'Etape și prognoză',
          body:
            'Fiecare etapă are o probabilitate, iar prognoza ponderează fiecare oportunitate deschisă după etapa în care se află.',
        },
        {
          title: 'De ce se închid oportunitățile',
          body:
            'La câștig sau la pierdere puteți înregistra un motiv, din liste definite de organizația dumneavoastră, ca raportul să spună mai mult decât câte.',
        },
        {
          title: 'Oportunități care stau pe loc',
          body:
            'Stabiliți cât poate sta o oportunitate într-o etapă. Peste acest termen, panoul o marchează ca inactivă, în loc să o lase să se stingă în tăcere.',
        },
        {
          title: 'Câmpurile dumneavoastră',
          body:
            'Adăugați câmpuri la contacte, companii, oportunități și sarcini: text, număr, dată, bifă sau o listă din care alegeți. Filtrați și căutați după ele. Câmpurile pe care le adună asistentul apar singure pe contact, marcate ca munca lui.',
        },
        {
          title: 'Tipuri de sarcini',
          body:
            'Definiți felurile de muncă pe care le face echipa, fiecare cu câmpurile lui și cu valorile implicite pentru prioritate, durată, termen, responsabil și departament.',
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
        'Fișele vin din conversațiile pe care le aveți oricum, din fișierele pe care le aveți deja și din sistemele pe care le folosiți deja.',
      bullets: [
        'Asistenții rețin persoana în timpul conversației și programează o sarcină de revenire, în loc să lase o notă pe care nu o citește nimeni',
        'Importați contacte din CSV, TSV, XLS sau XLSX, potriviți dumneavoastră coloanele și lăsați importul să ruleze în fundal',
        'Exportați în CSV contactele selectate, alegând ce câmpuri și în ce ordine, inclusiv cele proprii',
        'Webhook-urile asistenților trimit fiecare mesaj, tichet și câmp colectat către propriile dumneavoastră sisteme sau către n8n, pe loc',
        'Un API REST cu cheile dumneavoastră acoperă contacte, companii, oportunități, sarcini, etichete, comentarii și câmpuri personalizate',
        'Contactele și companiile au un id extern, așa că o sincronizare din ERP-ul sau magazinul dumneavoastră poate rula din nou fără să facă duplicate',
      ],
    },
    finalCta: {
      heading: 'Gata cu săritul dintr-o filă în alta.',
      body: 'Vedeți cum se compară CRM-ul Fineguide cu setul de unelte pe care îl folosiți azi.',
      ctaPrimary: 'Începeți acum',
      ctaSecondary: 'Programați o demonstrație',
    },
  },

  // --- Voice QA page ---
  voiceQaPage: {
    meta: {
      title: 'Voice QA: fiecare apel, evaluat automat | Fineguide',
      description:
        'Evaluare AI pe fiecare apel înregistrat, după regulile dumneavoastră, pe departamente. Citate din apel în spatele fiecărei note și rapoarte pe agent și regulă.',
    },
    hero: {
      title: 'Fiecare apel, evaluat',
      titleAccent: ' și structurat.',
      subtitle:
        'Fiecare înregistrare ajunsă în Fineguide este transcrisă și evaluată după regulile dumneavoastră, cu replicile din apel care justifică fiecare notă. Gata cu ascultatul a zece apeluri pe săptămână.',
      ctaPrimary: 'Începeți acum',
      ctaSecondary: 'Programați o demonstrație',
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
        'AI-ul transcrie apelul și separă cele două părți, ca să citiți un dialog între agent și client, nu un perete de text. Detectează singur limba vorbită, chiar și când apelul schimbă limba pe parcurs.',
        'Apelul este evaluat după regulile departamentului său. AI-ul stabilește întâi despre ce categorii de reguli este vorba, ca o întrebare de facturare să nu fie depunctată fiindcă îi lipsește o regulă de vânzare.',
        'Fiecare regulă vine cu o notă, cu raționamentul din spate, cu trei până la cinci citate directe din apel și cu o sugestie pentru agent.',
        'Managerii văd scorul pe departament și pe agent, ce reguli trec și care cad, și cum se mișcă totul de la o săptămână la alta.',
      ],
    },
    sources: {
      eyebrow: 'Cum ajung apelurile',
      heading: 'Le încărcați, le trimiteți sau le lăsați să vină.',
      body:
        'Voice QA evaluează înregistrări. Cum ajung ele în platformă rămâne alegerea dumneavoastră, iar nimic nu este procesat, sau taxat, până nu cereți acest lucru.',
      items: [
        {
          name: 'Încărcare',
          desc: 'Adăugați o înregistrare sau un teanc, până la 50 MB fiecare. Păstrarea, transcrierea și evaluarea sunt trei alegeri separate, așa că un clic greșit nu cheltuie credite.',
        },
        {
          name: 'API',
          desc: 'Trimiteți o înregistrare, un link către ea sau o transcriere pe care o aveți deja. Tot pe acolo citiți scorurile, transcrierile și cifrele din rapoarte.',
        },
        {
          name: 'Operatori conectați',
          desc: 'O centrală telefonică conectată (centrala virtuală Moldcell are un șablon gata făcut) și aplicația Fineguide de înregistrare a apelurilor pentru Android aduc singure apelurile noi, verificate în fiecare minut.',
        },
        {
          name: 'Evaluare automată',
          desc: 'O activați pe departament și fiecare apel sosit este evaluat fără ca cineva să îl deschidă. Departamentul are nevoie de cel puțin o regulă înainte să se evalueze ceva.',
        },
        {
          name: 'Numere excluse',
          desc: 'Excludeți un număr, de exemplu unul intern, iar apelurile lui nu mai sunt procesate și nu mai apar în liste.',
        },
      ],
    },
    configuration: {
      eyebrow: 'Configurare',
      heading: 'Reguli pe departament, modelul dumneavoastră de notare.',
      body:
        'Fiecare echipă are propriul prag de calitate. Voice QA vă lasă să îl scrieți, cu reguli și ponderi diferite pe departament, și cu un singur motor care duce în paralel apelurile de vânzări, de suport și de retenție.',
      blocks: [
        {
          title: 'Departamente',
          body:
            'Organizați pe echipă, pe locație sau pe funcție. Fiecare departament are regulile lui, setările lui și rapoartele lui.',
        },
        {
          title: 'Categorii și reguli',
          body:
            'Scrieți cum sună un apel bun: deschiderea, descoperirea nevoii, tratarea obiecțiilor, conformitatea, grupate pe categorii. Până la 50 de reguli per departament.',
        },
        {
          title: 'Fix sau ponderat',
          body:
            'Notați fiecare regulă din același maxim sau dați fiecărei reguli ponderea ei. Procentul final urmează ponderile dumneavoastră, nu ale noastre.',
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
          title: 'Câmpuri definite de dumneavoastră',
          body:
            'Îi spuneți AI-ului ce să mai rețină din fiecare apel, de exemplu produsul menționat, tipul reclamației sau un concurent numit, ca text, număr, da sau nu, ori listă de ales. Numele, compania, telefonul și emailul apelantului vin oricum.',
        },
        {
          title: 'Înregistrarea',
          body:
            'Se ascultă chiar lângă notă, ca să auziți dumneavoastră momentul.',
        },
        {
          title: 'Limba raportului',
          body:
            'Concluziile, raționamentele și sugestiile vin în limba pe care o alegeți, din 30, indiferent în ce limbă a fost apelul.',
        },
      ],
    },
    reporting: {
      eyebrow: 'Cazuri și rapoarte',
      heading: 'Un apel este un incident. Zece sunt un tipar.',
      body:
        'Notele individuale îi spun agentului cum s-a descurcat. Vederile de deasupra lor vă arată unde pierde clienți operațiunea.',
      blocks: [
        {
          title: 'Cazuri',
          body:
            'Grupați până la zece apeluri despre aceeași problemă a aceluiași client și evaluați cazul ca întreg: dacă s-a rezolvat, cât a durat, cu câți oameni a trebuit să vorbească clientul și cum i s-a schimbat starea de la primul apel la ultimul.',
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
          title: 'Către sistemele dumneavoastră',
          body:
            'Fiecare apel terminat poate fi trimis către webhookul dumneavoastră sau către AmoCRM ori Kommo.',
        },
      ],
      footer:
        'Evaluarea se taxează pe minut de audio, cu un minim de un minut per apel. Transcrierea fără evaluare costă jumătate.',
    },
    finalCta: {
      heading: 'Gata cu eșantioanele. Începeți să evaluați.',
      body: 'Vedeți Voice QA lucrând pe înregistrările dumneavoastră, într-un tur de 30 de minute.',
      ctaPrimary: 'Începeți acum',
      ctaSecondary: 'Programați o demonstrație',
    },
  },

  // --- Workspace page ---
  workspacePage: {
    meta: {
      title: 'Workspace: documente lângă clienții dumneavoastră | Fineguide.ai',
      description:
        'Editor pe blocuri pentru playbook-uri, brief-uri și cunoștințele echipei, cu foldere, favorite, căutare după titlu, coș din care puteți restaura și dosare legate de contacte.',
    },
    hero: {
      title: 'Documentele echipei,',
      titleAccent: ' lângă fișa clientului.',
      subtitle:
        'Un editor bazat pe blocuri pentru playbook-uri, brief-uri și cunoștințe de echipă, în același produs cu contactele și clienții cu care echipa dumneavoastră lucrează deja.',
      ctaPrimary: 'Începeți acum',
      ctaSecondary: 'Programați o demonstrație',
    },
    intro: {
      eyebrow: 'Modulul Workspace',
      body:
        'Workspace este un editor structurat (blocuri, ierarhie, comenzi slash) integrat în același produs cu CRM-ul și conversațiile dumneavoastră. Scrieți un playbook o singură dată, iar cei care au nevoie de el îl găsesc acolo unde lucrează deja.',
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
            'Titluri, paragrafe, liste, liste de bifat, citate, cod și tabele. Indentați ca să imbricați și adăugați imagini și fișiere direct în pagină.',
        },
        {
          title: 'Comenzi slash',
          body:
            'Tastați „/” și aveți la îndemână toate tipurile de blocuri și scurtăturile. Fără căutat prin meniuri, fără pauze de formatare.',
        },
        {
          title: 'Imagini și fișiere',
          body:
            'Puneți o imagine sau un fișier în pagină și rămân în document lângă text, așa că un brief și materialele la care trimite stau împreună.',
        },
      ],
    },
    structure: {
      eyebrow: 'Organizare',
      heading: 'Ierarhie, favorite și recuperare.',
      body:
        'Workspace se organizează după felul în care gândește echipa dumneavoastră: foldere pentru departamente, documente pentru playbook-uri, recente și favorite pentru ce ați deschis săptămâna trecută.',
      bullets: [
        'Ierarhie de foldere și documente cu reordonare drag-and-drop',
        'Recente și favorite pentru documentele pe care le folosiți zilnic',
        'Căutare după titlul documentului, în tot workspace-ul',
        'Coș de gunoi cu recuperare, așa că nimic nu se pierde definitiv la ștergere',
      ],
    },
    connected: {
      eyebrow: 'Conectat la clienții dumneavoastră',
      heading: 'Dosare care știu despre cine vorbesc.',
      body:
        'Un document de tip dosar poartă contactele la care se referă, împreună cu propriile proprietăți. Cine deschide dosarul vede imediat despre cine este vorba, iar notițele, fișierele și deciziile rămân împreună, nu împrăștiate prin conversații de chat.',
    },
    finalCta: {
      heading: 'Gata să aduceți totul într-un singur loc?',
      body: 'Vedeți în 30 de minute workspace-ul, CRM-ul și asistenții lucrând împreună.',
      ctaPrimary: 'Începeți acum',
      ctaSecondary: 'Programați o demonstrație',
    },
  },

  // --- Telefonie AI page ---
  voiceAiPage: {
    // Aceleași afirmații ca în en.ts, verificate în cod; lista a ce produsul NU
    // face este impusă de scripts/verify-claims.mjs.
    meta: {
      title: 'Agent vocal AI care răspunde la telefon | Fineguide',
      description:
        'Agenți AI pe numerele dumneavoastră, prin SIP. Recunosc apelanții din CRM, fac legătura cu echipa și sună liste întregi. Plătiți doar minutele vorbite.',
    },
    hero: {
      title: 'Asistentul care',
      titleAccent: ' răspunde la telefon.',
      subtitle:
        'Asistenții pe care îi folosiți deja în chat, acum pe numerele dumneavoastră de telefon. Recunosc cine sună, fac legătura cu un coleg când li se cere și sună liste întregi când aveți nevoie.',
      ctaPrimary: 'Începeți acum',
      ctaSecondary: 'Programați o demonstrație',
    },
    intro: {
      eyebrow: 'Telefonie AI',
      screenshotAlt: 'O operatoare de call center cu căști, în mijlocul unei convorbiri',
    },
    inbound: {
      eyebrow: 'Apeluri primite',
      heading: 'La numerele dumneavoastră răspunde asistentul pe care îl alegeți.',
      body:
        'Nu trebuie să treceți pe un număr închiriat de la noi. Conectați sistemul telefonic pe care îl aveți, alegeți ce asistent răspunde la fiecare număr și ce se întâmplă când biroul e închis.',
      linkLabel: 'Vedeți recepționistul AI pentru firme mici',
      items: [
        {
          name: 'Numerele dumneavoastră',
          desc: 'Conectați operatorul sau centrala printr-un cont SIP standard, apoi alocați fiecare număr asistentului care trebuie să răspundă.',
        },
        {
          name: 'Apelanți recunoscuți',
          desc: 'Activați salutul pe nume: un apelant al cărui număr e în CRM este salutat pe prenume.',
        },
        {
          name: 'Program de lucru',
          desc: 'În afara programului stabilit, lăsați apelul să sune în continuare, redirecționați-l către alt număr sau răspundeți cu un mesaj care preia o cerere de revenire.',
        },
        {
          name: 'Un om când contează',
          desc: 'Un apelant care cere să vorbească cu un om este transferat la numărul call center-ului, doar în programul acestuia, dacă l-ați setat. Altfel, lasă o cerere de revenire care ajunge în CRM ca sarcină.',
        },
      ],
    },
    // Din 2026-10-17 există un singur motor vocal în timp real, fără alegere de
    // motor sau de model. Nu numim furnizorii din spatele lui.
    voice: {
      eyebrow: 'În timpul apelului',
      heading: 'Alegeți vocea și limbile.',
      body:
        'Aceeași configurare a asistentului pe care o folosiți în chat, cu alegerile pe care le adaugă un apel. Totul se setează separat pentru fiecare asistent.',
      items: [
        {
          term: 'Gândit pentru apeluri live',
          desc: 'Fiecare apel rulează pe un singur motor vocal în timp real, care ascultă și răspunde în timp ce apelantul vorbește. Nu aveți de ales un motor sau un model: dumneavoastră alegeți vocea și limbile.',
        },
        {
          term: 'Voci',
          desc: 'Alegeți o voce anume sau doar genul vocii, masculină ori feminină, și ascultați cum sună înainte ca asistentul să intre în funcțiune.',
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
      heading: 'Sunați o listă întreagă, nu număr cu număr.',
      body:
        'Apelurile către clienți pornesc ca o campanie: o audiență, un script și un program, parcurse de asistenți în ritmul ales de dumneavoastră.',
      bullets: [
        'Campanii de prospectare, sondaj și promoție, fiecare cu raportul potrivit tipului ei',
        'Răspunsuri la sondaje și rezultate ale promoțiilor extrase din fiecare apel încheiat',
        'Un apel de test pe propriul telefon înainte să fie sunat vreun contact real',
        'Reîncercări când nu se răspunde sau e ocupat, cu intervalul ales de dumneavoastră',
        'Ore de apelare pentru fiecare zi a săptămânii, ca o campanie să sune doar când permiteți dumneavoastră',
      ],
      linkLabel: 'Vedeți campaniile',
    },
    afterCall: {
      eyebrow: 'După apel',
      heading: 'Ce rămâne și cât costă.',
      body:
        'Fiecare apel lasă o transcriere pe care echipa o poate citi și un cost pe care îl puteți estima dinainte.',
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
          desc: '10 credite pe minut, oricare ar fi vocea și limba asistentului, dacă planul dumneavoastră nu are tarife proprii.',
        },
        {
          term: 'Fără costuri neașteptate',
          desc: 'Un apel pornește doar dacă portofelul acoperă primul minut, așa că un sold epuizat oprește apelurile, fără să se acumuleze datorii.',
        },
      ],
    },
    finalCta: {
      heading: 'Ascultați-l chiar pe telefonul dumneavoastră.',
      body: 'Conectați un număr, alegeți o voce și sunați-l chiar dumneavoastră. Sau vedeți Telefonia AI, campaniile și restul platformei într-un singur demo.',
      ctaPrimary: 'Începeți acum',
      ctaSecondary: 'Programați o demonstrație',
    },
  },

  // --- Pagina Automatizări (n8n, acțiuni pentru asistenți, webhook-uri) ---
  // Aceleași afirmații ca în en.ts, inclusiv editorul vizual de fluxuri (planurile plătite).
  automationsPage: {
    meta: {
      title: 'Editor vizual de fluxuri cu pași AI, n8n și webhook-uri | Fineguide',
      description:
        'Editor vizual de fluxuri cu pași AI și șabloane gata făcute, apoi n8n găzduit pentru dumneavoastră sau propriul n8n, acțiuni pentru asistenți dintr-o comandă cURL și webhook-uri.',
    },
    hero: {
      title: 'Legați conversația',
      titleAccent: ' de restul afacerii dumneavoastră.',
      subtitle:
        'Rulați automatizări n8n pe o instanță găzduită de Fineguide pentru dumneavoastră, le dați asistenților acțiuni care apelează propriile dvs. sisteme și trimiteți ce se întâmplă într-o conversație acolo unde trebuie să ajungă.',
      ctaPrimary: 'Începeți acum',
      ctaSecondary: 'Programați o demonstrație',
    },
    intro: {
      eyebrow: 'Automatizări',
      screenshotAlt: 'Analiza rapoartelor pe tabletă, la birou',
    },
    builder: {
      eyebrow: 'Editor de fluxuri',
      heading: 'Desenați automatizarea, pas cu pas.',
      body:
        'Pe planurile plătite, Fineguide are propriul editor vizual de fluxuri de lucru: un declanșator sus, pașii sub el și căi separate acolo unde fluxul se ramifică. Lucrează cu aceleași contacte, dealuri, inbox și apeluri ca restul platformei, iar un ghid inclus explică fiecare parte.',
      items: [
        {
          name: 'Declanșatori',
          desc: 'Un chat început sau rezolvat, informații colectate actualizate, un contact creat dintr-un chat, o cerere de suport, un email sosit într-o căsuță, un apel primit, transcris sau evaluat în Voice QA, un contact, deal, companie sau sarcină creată ori modificată, un program cu ore și zile sau o cerere trimisă de un formular ori alt sistem la adresa proprie a fluxului.',
        },
        {
          name: 'Pași',
          desc: 'Dacă / altfel, căi separate, „pentru fiecare” și așteptare; creați, modificați sau ștergeți contacte, dealuri, companii și sarcini, căutați înregistrări, mutați un deal în altă etapă, adăugați etichete și comentarii; rutați o conversație de email, trimiteți un email, trimiteți un șablon WhatsApp, anunțați un coleg; clasificați, rezumați și extrageți date din text cu AI; și faceți cereri HTTP către alte sisteme.',
        },
        {
          name: 'Șabloane',
          desc: '12 fluxuri gata făcute, de exemplu rutarea unui email nou, escaladarea unuia fără răspuns, rezumatul apelului pe contact, coaching după un apel cu scor mic, dealuri stagnante în diminețile zilelor lucrătoare și o sarcină pentru fiecare cerere de suport. Fiecare devine ciorna dumneavoastră, cu notițe pe canvas despre ce trebuie schimbat.',
        },
        {
          name: 'Teste',
          desc: 'Rulați fluxul pe un chat, apel, email sau înregistrare reală și citiți ce ar face, în propoziții, pas cu pas. Un test nu scrie nimic, nu trimite nimic și nu anunță pe nimeni; schimbați valori ca să încercați alt caz și salvați testele pe care vreți să le repetați.',
        },
        {
          name: 'Secrete',
          desc: 'Cheile API se salvează o singură dată pentru organizație, fiecare cu adresele exacte la care poate fi trimisă, și se folosesc după nume în pașii HTTP. O cheie salvată nu mai este afișată niciodată și nu apare în istoricul rulărilor.',
        },
        {
          name: 'Rulări și credite',
          desc: 'Fiecare rulare se păstrează 30 de zile după ce se termină, cu ce a primit fiecare pas, ce a produs și cât a costat. Pașii pot reîncerca și pot lua o cale de rezervă când eșuează, modificările unui flux activ așteaptă până le publicați, iar fiecare pas executat costă cel puțin un credit.',
        },
      ],
    },
    n8n: {
      eyebrow: 'Automatizări n8n',
      heading: 'Găzduit pentru dumneavoastră sau instanța proprie.',
      body:
        'În n8n se face munca ce iese din Fineguide: sistemul de facturare, depozitul, un API intern sau oricare dintre sutele de servicii pe care n8n le conectează deja.',
      items: [
        {
          name: 'Găzduit de Fineguide',
          desc: 'Fineguide vă pregătește o instanță n8n și o conectează la contul dumneavoastră, fără nimic de instalat sau de întreținut.',
        },
        {
          name: 'Propria dumneavoastră instanță',
          desc: 'Folosiți deja n8n? O conectați cu adresa ei și un token API și vă păstrați workflow-urile pe care le aveți.',
        },
        {
          name: 'Workflow-uri ca acțiuni',
          desc: 'Importați un workflow n8n care pornește de la un webhook, iar el devine o acțiune pe care asistentul o poate apela în mijlocul conversației.',
        },
        {
          name: 'Sute de integrări',
          desc: 'Tot ce conectează n8n vă stă la îndemână, fără să așteptați să construim noi o integrare.',
        },
      ],
    },
    actions: {
      eyebrow: 'Acțiuni pentru asistenți',
      heading: 'Lăsați asistentul să apeleze sistemele dumneavoastră.',
      body:
        'O acțiune este o cerere HTTP pe care asistentul o poate face în timp ce vorbește cu un client, de exemplu ca să verifice o comandă, să caute disponibilitatea sau să rezerve un interval în sistemul pe care îl folosiți deja.',
      items: [
        {
          term: 'Dintr-o comandă cURL',
          desc: 'Lipiți o comandă cURL, iar acțiunea se construiește din ea: adresa, metoda, antetele și conținutul cererii.',
        },
        {
          term: 'Secrete salvate',
          desc: 'Păstrați cheile API și tokenurile ca secrete salvate și le folosiți în acțiuni, în loc să le scrieți în fiecare cerere.',
        },
        {
          term: 'Testați înainte de lansare',
          desc: 'Rulați acțiunea din panoul de test și vedeți ce răspunde sistemul dumneavoastră, înainte ca asistentul să o folosească cu un client.',
        },
        {
          term: 'În conversație',
          desc: 'Asistentul apelează acțiunea când cererea clientului o cere și răspunde cu ce a întors sistemul dumneavoastră.',
        },
        {
          term: 'Cât costă',
          desc: 'Un răspuns care are nevoie de 2 până la 4 acțiuni costă 2 credite, iar unul cu 5 până la 7 acțiuni costă 3, în loc de 1 cât costă de obicei.',
        },
      ],
    },
    webhooks: {
      eyebrow: 'Webhook-uri',
      heading: 'Trimiteți fiecare eveniment unde trebuie să ajungă.',
      body:
        'Îi dați asistentului o adresă de webhook și alegeți evenimentele despre care să anunțe. Fiecare ajunge în momentul în care se întâmplă, gata pentru n8n sau pentru orice sistem cu un endpoint HTTP.',
      bullets: [
        'Un mesaj trimis sau primit',
        'O sesiune deschisă sau o sesiune închisă',
        'Un tichet creat',
        'Un răspuns evaluat de client',
        'O actualizare a informațiilor pe care le colectează asistentul',
        'Un mesaj livrat sau unul refuzat de canal',
        'Un antet opțional la fiecare apel, ca endpoint-ul dumneavoastră să poată verifica de unde vine',
      ],
    },
    finalCta: {
      heading: 'Conectați prima automatizare.',
      body:
        'Conectați n8n, dați-i asistentului o acțiune pe care o poate apela și renunțați la munca manuală pentru acea parte.',
      ctaPrimary: 'Începeți acum',
      ctaSecondary: 'Programați o demonstrație',
    },
  },

  // --- Pagina Mesaje și Inbox ---
  messagesPage: {
    meta: {
      title: 'Inbox comun pentru chat și email | Fineguide',
      description:
        'Opt canale de chat și emailul dumneavoastră într-o singură coadă, cu rutare, departamente și o predare prin care colegul primește toată conversația.',
    },
    hero: {
      title: 'Fiecare conversație.',
      titleAccent: ' Un singur inbox.',
      subtitle:
        'Asistentul rezolvă ce poate. Când nu mai poate, un coleg are deja în față conversația, fișa clientului și tot istoricul.',
      ctaPrimary: 'Începeți acum',
      ctaSecondary: 'Programați o demonstrație',
    },
    intro: {
      eyebrow: 'Mesaje și Inbox',
      screenshotAlt: 'Un client care scrie unei companii de pe telefon',
    },
    channels: {
      eyebrow: 'O singură coadă',
      heading: 'Opt canale, fără niciun inbox separat.',
      body:
        'Un client care scrie azi pe WhatsApp și săptămâna viitoare pe Instagram este o singură persoană cu un singur istoric. Canalul arată doar pe unde a venit mesajul; nu este un criteriu de arhivare.',
      items: [
        {
          name: 'Aplicații de mesagerie',
          desc: 'WhatsApp, Telegram, Instagram și Messenger, conectate o singură dată și gestionate apoi exact ca restul cozii.',
        },
        {
          name: 'Chat de echipă',
          desc: 'Slack, pentru comunitățile și canalele interne unde se află deja clienții dumneavoastră.',
        },
        {
          name: 'Site-ul dumneavoastră',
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
          desc: 'Când mutați o conversație la alt departament, responsabilul actual este eliminat și conversația este redistribuită în echipa respectivă, în loc să rămână la cineva care nu o mai urmărește.',
        },
        {
          term: 'Detectarea suprapunerilor',
          desc: 'Aflați când un coleg are deschisă aceeași conversație și din nou când începe să scrie în ea.',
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
        'Conectați căsuța de pe care trimiteți deja, prin IMAP și SMTP. Pentru că răspunsurile pleacă din propria căsuță, livrabilitatea și reputația de expeditor rămân ale dumneavoastră.',
      bullets: [
        'Conectați-vă propriile căsuțe și propriile domenii prin IMAP și SMTP',
        'Regulile sortează emailurile noi la sosire, după căsuță, expeditor sau subiect, către o persoană, un departament sau o etichetă',
        'Fiecare căsuță aparține unui departament, așa că fiecare echipă își vede emailurile ei',
        'Fiecare persoană are semnătura ei, ca răspunsurile să poarte numele celui care le trimite',
        'Conversațiile se atașează fișei clientului din CRM',
      ],
    },
    safety: {
      eyebrow: 'AI pe email, ca ajutor',
      heading: 'Trei moduri în care AI-ul ajută înainte să răspundă un om.',
      body:
        'Pe email, AI-ul citește și sortează, iar echipa dumneavoastră scrie răspunsurile. Fiecare dintre ele rulează ca un workflow pe care îl porniți, pe planurile plătite.',
      items: [
        {
          term: 'Sortat la sosire',
          desc: 'Un workflow pe fiecare email primit lasă AI-ul să clasifice mesajul, ca reclamație, întrebare despre o comandă sau lead nou, și să-l eticheteze ori să-l trimită persoanei potrivite.',
        },
        {
          term: 'Rezumat pentru cine îl preia',
          desc: 'AI-ul poate rezuma o conversație lungă sau poate extrage detalii precum numărul comenzii, ca colegul care răspunde să aibă faptele în față.',
        },
        {
          term: 'Fără emailuri automate în coadă',
          desc: 'Răspunsurile automate, mesajele returnate și listele de email nu deschid niciodată o conversație, așa că în coadă rămân doar emailurile scrise de oameni.',
        },
      ],
    },
    finalCta: {
      heading: 'Aduceți toate canalele într-o singură coadă.',
      body:
        'Conectați un canal, urmăriți cum lucrează asistentul și preluați conversația oricând vreți. Predarea către un om este prima parte pe care am construit-o.',
      ctaPrimary: 'Începeți acum',
      ctaSecondary: 'Programați o demonstrație',
    },
  },

  // --- Pagina Campanii (telefonie outbound) ---
  campaignsPage: {
    meta: {
      title: 'Campanii de apeluri care se derulează singure | Fineguide',
      description:
        'Creați o audiență, alegeți scopul apelului și lăsați asistenții AI să parcurgă lista. Testați mai întâi pe numărul dumneavoastră, apoi urmăriți campania în timp real.',
    },
    hero: {
      title: 'Campanii de apeluri',
      titleAccent: ' care se derulează singure.',
      subtitle:
        'Alegeți lista, iar asistenții sună contactele în ritmul dumneavoastră, cu atâtea apeluri simultane câte setați, cu rezultatul urmărit pentru fiecare.',
      ctaPrimary: 'Începeți acum',
      ctaSecondary: 'Programați o demonstrație',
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
          desc: 'Un chestionar structurat. Răspunsurile sunt extrase la finalul fiecărui apel și agregate pe toată campania, ca să citiți un rezultat, nu un teanc de înregistrări.',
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
        'Audiențele pornesc de la contactele pe care le aveți deja. Dumneavoastră decideți când se reîncearcă un apel, iar singura regulă fixă este cea care contează: cine refuză nu mai este sunat.',
      items: [
        {
          term: 'Audiențe',
          desc: 'Încărcați un fișier CSV, alegeți din contactele existente, filtrați după etichetă sau combinați toate trei variantele într-o singură listă.',
        },
        {
          term: 'Segmente',
          desc: 'Salvați o listă ca segment și folosiți-o în campaniile viitoare, în loc să o refaceți de fiecare dată. Un segment păstrează contactele cu care a fost salvat.',
        },
        {
          term: 'Reapelări',
          desc: 'Contactul este sunat din nou dacă nu răspunde sau are ocupat, după intervalul setat pentru fiecare situație. Un contact care refuză nu mai este sunat în acea campanie.',
        },
        {
          term: 'Ore de apelare',
          desc: 'Stabiliți orele în care campania poate suna, pentru fiecare zi a săptămânii. În afara lor, nimeni de pe listă nu este sunat.',
        },
        {
          term: 'Apeluri de test',
          desc: 'Rulați campania pe numărul dumneavoastră și ascultați exact ce ar auzi un client, înainte ca vreun contact real să fie sunat.',
        },
        {
          term: 'Control în timp real',
          desc: 'Puneți pe pauză o campanie activă, reluați-o sau opriți-o definitiv. Progresul și statusul fiecărui contact rămân vizibile tot timpul.',
        },
      ],
    },
    telephony: {
      eyebrow: 'Sistemul dumneavoastră telefonic',
      heading: 'Folosiți numerele pe care le aveți deja.',
      body:
        'Campaniile folosesc telefonia pe care o aveți deja, nu un număr închiriat de la noi, așa că numerele, ID-ul de apelant și costurile cu operatorul rămân cele de azi.',
      bullets: [
        'Conectați operatorul sau centrala dumneavoastră printr-un cont SIP standard',
        'Alocați fiecare număr pentru apeluri primite asistentului care trebuie să răspundă',
        'La apelurile primite, transferă apelantul către echipa dumneavoastră sau preia o cerere de revenire ca sarcină în CRM',
        'Fiecare apel rămâne ca transcriere alături de conversațiile de chat',
        'Taxare pe minut, de la preluarea apelului, cu minimum un minut',
      ],
    },
    finalCta: {
      heading: 'Testați prima campanie pe numărul dumneavoastră.',
      body:
        'Creați o listă, dați un apel de test și ascultați ce ar auzi clienții dumneavoastră. Niciun contact real nu este sunat până nu decideți.',
      ctaPrimary: 'Începeți acum',
      ctaSecondary: 'Programați o demonstrație',
    },
  },

  // --- Pricing Page ---
  pricingMeta: {
    title: 'Prețuri | Fineguide CRM cu AI: planuri de la €0 pe lună',
    description:
      'Planuri de la €0 la €500 pe lună sau cu 20% mai puțin plătite anual. Vedeți ce include fiecare: credite, locuri în echipă, cunoștințe și suport.',
  },
  pricingPage: {
    heading: 'Plătiți pentru ce face AI-ul.<br /><span class="text-[var(--color-primary)]">Restul este inclus.</span>',
    subtitle:
      'Fiecare plan funcționează pe bază de credite. Le consumă răspunsurile AI, evaluarea apelurilor și minutele de apel. CRM-ul, Mesajele, rapoartele și emailurile pe care le citiți și le trimiteți nu consumă niciodată credite.',
    bullets: ['Plan gratuit, fără card', 'Fără taxe de instalare', 'Anulați oricând'],
  },

  pricingExplainer: {
    eyebrow: 'Ce cumpără un credit',
    items: [
      { value: '1 credit', term: 'Un răspuns AI', desc: 'Un răspuns obișnuit al unui asistent, pe orice canal.' },
      { value: '12 credite', term: 'Un minut de evaluare a apelurilor', desc: 'Voice QA transcrie apelul și îl evaluează după criteriile dumneavoastră.' },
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
    yearlySave: 'economisiți 20%',
    currencyLabel: 'Monedă',
    billedMonthly: 'Facturat lunar',
    billedYearly: 'Facturat {yearTotal} pe an. Economisiți {yearSaving}.',
    freeBilling: 'Fără card',
    yearlyTopupNote: '15% reducere pe planurile anuale',
    mostPopular: 'Cel mai popular',
    ctaFree: 'Începeți gratuit',
    ctaPaid: 'Începeți acum',
    labels: {
      credits: 'Credite',
      team: 'Echipă',
      knowledge: 'Bază de cunoștințe',
      extraCredits: 'Credite suplimentare',
      support: 'Suport',
    },
    footnote: 'Creditele și spațiul pentru cunoștințe sunt comune pentru toată organizația dumneavoastră.',
    yearlyNote:
      'Planurile anuale se plătesc o dată pe an. Creditele vin în continuare în fiecare lună, iar locurile suplimentare se facturează lunar.',
    usdNote: 'Prețuri afișate în dolari americani. Deocamdată cardul este debitat cu aceeași sumă în euro.',
    plans: [
      {
        name: 'Free',
        desc: 'Încercați platforma cu propriul dumneavoastră conținut.',
        credits: '200, o singură dată',
        creditsNote: 'Aproximativ 200 de răspunsuri AI. Nu se reînnoiesc.',
        team: 'Dumneavoastră + 1 coleg',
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
        team: 'Dumneavoastră + 3 colegi',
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
        team: 'Dumneavoastră + 5 colegi',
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
        team: 'Dumneavoastră + 10 colegi',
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
    heading: 'AI-ul se oprește. Echipa dumneavoastră lucrează în continuare.',
    subtitle:
      'Cumpărați credite oricând și AI-ul pornește din nou imediat. Pe un plan plătit puteți activa și reîncărcarea automată, ca să primiți credite înainte de oprire, până la o limită lunară pe care o alegeți.',
    pausesLabel: 'Se oprește',
    pauses: [
      'Răspunsurile AI, pe toate canalele',
      'Evaluarea apelurilor',
      'Apelurile telefonice AI noi. Un apel deja început se termină normal.',
    ],
    keepsLabel: 'Funcționează în continuare',
    keeps: ['CRM și contacte', 'Mesajele, la care răspunde echipa dumneavoastră', 'Citirea și trimiterea emailurilor', 'Datele și setările dumneavoastră'],
  },

  pricingAddons: {
    eyebrow: 'Opțiuni suplimentare',
    heading: 'Aveți nevoie de mai mult? Adăugați doar ce vă lipsește.',
    subtitle:
      'Locurile, creditele și spațiul pentru cunoștințe se vând separat, ca să nu schimbați planul doar pentru că aveți nevoie de mai mult dintr-unul.',
    items: [
      {
        icon: 'seat',
        title: 'Locuri suplimentare',
        body: 'Invitați mai multe persoane decât acoperă planul, oricând. Fiecare persoană în plus se facturează lunar, împreună cu planul. Free nu are locuri suplimentare.',
        rates: [
          { label: 'Starter', value: '{seat1} / persoană' },
          { label: 'Business', value: '{seat2} / persoană' },
          { label: 'Premium', value: '{seat3} / persoană' },
        ],
      },
      {
        icon: 'credit',
        title: 'Credite suplimentare',
        body: 'Cumpărați credite când aveți nevoie, pe orice plan, inclusiv Free. Se adaugă la sold și rămân acolo cât timp păstrați același plan. Pe un plan anual costă cu 15% mai puțin.',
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
        body: 'Mai mult loc pentru documentele, paginile și PDF-urile pe care le citesc asistenții, pe orice plan. Fiecare pachet este o plată lunară separată, la care puteți renunța oricând.',
        rates: [
          { label: 'Per pachet, pe lună', value: '{pack}' },
          { label: 'Spațiu adăugat', value: '+5M caractere' },
          { label: 'Aproximativ', value: '1.000 de documente' },
        ],
      },
    ],
    footnote:
      'Un Context Pack poate fi eliminat doar dacă tot conținutul încape fără el. Dacă nu încape, ștergeți mai întâi o parte din conținut.',
  },

  pricingCredits: {
    eyebrow: 'Detaliile',
    heading: 'Cum se numără creditele',
    items: [
      {
        term: 'Răspunsuri AI',
        desc: 'Un răspuns obișnuit costă 1 credit. Când asistentul trebuie să facă mai multe acțiuni ca să răspundă, de exemplu să caute o informație sau să actualizeze CRM-ul, răspunsul costă mai mult: 2 credite pentru 2 până la 4 acțiuni, 3 pentru 5 până la 7. Când răspunsul se referă la un fișier trimis de client, de exemplu o fotografie, un mesaj vocal, un document sau un video, costă cu 1 credit în plus pentru fiecare fișier.',
      },
      {
        term: 'Evaluarea apelurilor',
        desc: 'Voice QA folosește 12 credite pentru fiecare minut de apel, cu minimum un minut pe apel.',
      },
      {
        term: 'Apeluri telefonice AI',
        desc: 'Se numără din momentul în care se răspunde, nu cât timp sună, cu minimum un minut: 10 credite pe minut, dacă planul dumneavoastră nu are tarife proprii. Conversațiile vocale din widgetul site-ului se numără ca răspunsuri AI.',
      },
      {
        term: 'Emailul din Inbox',
        desc: 'Citirea, sortarea și trimiterea emailurilor în Inbox-ul comun sunt gratuite: nu consumă credite.',
      },
      {
        term: 'Mereu gratuit',
        desc: 'CRM-ul, Mesajele, rapoartele și integrările nu folosesc niciodată credite.',
      },
    ],
  },

  pricingEnterprise: {
    heading: 'Aveți nevoie de un plan Enterprise?',
    subtitle: 'Pentru volume mari, integrări personalizate sau cerințe speciale de conformitate, oferim soluții adaptate.',
    features: [
      'Pachete de credite personalizate',
      'Reduceri de volum',
      'Suport prioritar și SLA',
      'Account manager dedicat',
    ],
    cta: 'Contactați-ne',
  },

  pricingFaq: {
    heading: 'Întrebări despre prețuri',
    subtitle: 'Regulile, pe înțelesul tuturor.',
    currency: { q: 'În ce monedă plătesc?', a: 'Clienții din Europa plătesc în euro. În restul lumii plata se face în dolari americani, la prețurile în dolari. Țara din datele dumneavoastră de facturare decide moneda.' },
    items: [
      { q: 'Ce este un credit?', a: 'Creditele plătesc munca făcută de AI. Un răspuns AI obișnuit costă 1 credit, un minut de evaluare a apelurilor 12, iar un minut de apel telefonic AI 10. CRM-ul, Mesajele, rapoartele, citirea și trimiterea emailurilor sunt incluse în plan.' },
      { q: 'Creditele nefolosite se reportează?', a: 'Nu. Pe un plan plătit creditele se reîncarcă la fiecare dată de facturare, iar ce nu ați folosit nu se reportează. Cele 200 de credite de pe Free se primesc o singură dată și nu se reîncarcă.' },
      { q: 'Ce se întâmplă cu creditele cumpărate?', a: 'Se adaugă la sold și nu au dată de expirare, dar aparțin planului actual. Dacă schimbați planul sau anulați, creditele cumpărate și nefolosite nu se mută odată cu dumneavoastră.' },
      { q: 'Pot schimba planul?', a: 'Da, oricând. Trecerea de la Free la un plan plătit începe imediat. Trecerea între planuri plătite, în sus sau în jos, se aplică de la următoarea dată de facturare.' },
      { q: 'Cum anulez?', a: 'Anulați din setările de facturare. Planul rămâne activ până la finalul lunii pe care ați plătit-o, apoi contul trece pe planul Free.' },
      { q: 'Cine ocupă un loc?', a: 'Toți cei pe care îi invitați, inclusiv invitațiile încă neacceptate. Dumneavoastră, ca proprietar al contului, nu sunteți numărat, așa că Starter vă acoperă pe dumneavoastră și pe 3 colegi.' },
      { q: 'Ce se întâmplă când baza de cunoștințe e plină?', a: 'Primiți o avertizare la 85%. Când e plină, documentele și paginile noi nu se mai adaugă până nu ștergeți conținut, adăugați un Context Pack sau treceți pe un plan mai mare.' },
      { q: 'Cum funcționează facturarea anuală?', a: 'Plătiți 12 luni odată și economisiți 20%. Creditele vin în continuare în fiecare lună, creditele suplimentare costă cu 15% mai puțin, iar locurile suplimentare se facturează lunar. Alegeți lunar sau anual când vă abonați; ca să schimbați mai târziu, anulați și vă abonați din nou cu cealaltă opțiune. Free nu are opțiune anuală.' },
      { q: 'Pot încerca înainte să plătesc?', a: 'Da. Planul Free rămâne al dumneavoastră, cu 200 de credite și loc pentru dumneavoastră și un coleg. Nu aveți nevoie de card.' },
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
      titleAccent: ' dumneavoastră.',
      subtitle:
        'Servicii dedicate pentru echipele care lucrează la scară mare: planuri personalizate, instalare on-premise, adaptarea platformei și consultanță, fiecare stabilită prin contractul dumneavoastră.',
      cta: 'Contactați echipa de vânzări',
    },
    service: {
      eyebrow: 'Serviciu dedicat',
      heading: 'O echipă care vă cunoaște afacerea.',
      body:
        'Serviciul enterprise este stabilit printr-un contract și oferit de o echipă care învață procesele, sistemele și clienții dumneavoastră, de la onboarding până la extindere.',
      items: [
        'Account manager dedicat',
        'Responsabil de onboarding și asistență la migrare',
        'Suport prioritar, cu SLA-uri trecute în contract',
        'Evaluări trimestriale și contribuții la roadmap',
      ],
    },
    onPremise: {
      eyebrow: 'Instalare on-premise',
      heading: 'Rulați Fineguide pe infrastructura dumneavoastră.',
      body:
        'Pentru echipele din industrii reglementate sau cu cerințe stricte privind suveranitatea datelor, putem instala Fineguide pe propria dumneavoastră infrastructură, ca serviciu stabilit prin contract, în rețeaua dvs. și după politicile dvs. de securitate și regulile dvs. de conformitate. Dumneavoastră decideți ce iese, dacă iese ceva, din perimetrul dvs.',
      items: [
        {
          title: 'Mediul dumneavoastră',
          body: 'Instalat pe infrastructura pe care o dețineți sau o alegeți. Noi facem și sprijinim instalarea conform contractului; infrastructura rămâne a dumneavoastră.',
        },
        {
          title: 'Perimetrul dumneavoastră',
          body: 'Datele rămân în interiorul rețelei dumneavoastră. Nu există trafic către servicii terțe decât dacă îl permiteți.',
        },
        {
          title: 'Condițiile dumneavoastră de serviciu',
          body: 'Nivelul serviciului, orele de suport, instruirea și un account manager dedicat, stabilite în contract, nu promise pe o pagină web.',
        },
        {
          title: 'Conformitatea dumneavoastră',
          body: 'Sprijin pentru evaluări de conformitate, audituri de securitate și verificări periodice după cadrele în care lucrați, cum ar fi HIPAA, ISO 27001 sau reglementări regionale.',
        },
      ],
    },
    adaptation: {
      eyebrow: 'Adaptare',
      heading: 'Adaptat felului în care lucrați.',
      body:
        'Nu există două organizații mari care să funcționeze la fel. Prin contract, adaptăm Fineguide la a dumneavoastră, cu integrări personalizate cu sistemele interne, instalări white-label și personalizări care urmează felul în care lucrează efectiv echipa dvs.',
      items: [
        'Integrări personalizate cu sistemele dumneavoastră interne',
        'Instalare white-label, cu identitatea brandului dumneavoastră',
        'Workflow-uri și module personalizate',
        'Linie directă către echipa de produs',
      ],
    },
    consultancy: {
      eyebrow: 'Consultanță',
      heading: 'Strategie, nu doar software.',
      body:
        'Consultanții Fineguide lucrează alături de echipa dumneavoastră: proiectează asistenții, analizează fluxul conversațiilor și ajustează procesele, astfel încât platforma să aducă rezultate măsurabile din prima zi.',
      items: [
        'Strategie de implementare și lansare',
        'Designul conversațiilor și optimizarea asistenților',
        'Consultanță operațională pentru vânzări, suport și call center',
        'Instruire și sprijin pentru adoptare, pentru echipa dumneavoastră',
      ],
    },
    plans: {
      eyebrow: 'Planuri',
      heading: 'Prețuri pe măsura volumului dumneavoastră.',
      body:
        'Prețuri în funcție de volum, pachete de credite personalizate și instalări pentru mai multe organizații, construite în jurul consumului dumneavoastră, nu limitate de el.',
      items: [
        'Pachete de credite personalizate și prețuri în funcție de volum',
        'Instalare pentru mai multe organizații, pe unități de business',
        'Contracte anuale cu termeni flexibili de reînnoire',
      ],
    },
    contactBlock: {
      heading: 'Vorbiți cu noi.',
      subtitle:
        'Spuneți-ne despre echipa dumneavoastră și revenim în cel mult o zi lucrătoare cu o propunere personalizată.',
      emailLabel: 'Email',
      email: 'enterprise@fineguide.ai',
      phoneLabel: 'Telefon',
      ctaLabel: 'Programați o discuție detaliată',
    },
    finalCta: {
      heading: 'Când sunteți gata, suntem aici.',
      subtitle: 'Scrieți-ne, iar noi ne ocupăm de rest.',
      ctaLabel: 'Contactați echipa de vânzări',
    },
  },

  // --- Partners Page ---
  partnersMeta: {
    title: 'Program de parteneriat: comision de 20% | Fineguide.ai',
    description:
      'Deveniți partener Fineguide. Câștigați 20% din fiecare factură plătită de clienții aduși de dumneavoastră și puteți ceda o parte din ea ca reducere pentru ei.',
  },
  partnersPage: {
    hero: {
      title: 'Creșteți alături de',
      titleAccent: ' Fineguide.',
      subtitle:
        'Pentru agenții, integratori și consultanți care le aduc Fineguide clienților lor. Primiți 20% din fiecare factură pe care o plătesc și, dacă doriți, le oferiți o parte din ea ca reducere.',
      cta: 'Deveniți partener',
    },
    intro: {
      eyebrow: 'Programul de parteneri',
      heading: 'Expertiza dumneavoastră, platforma noastră, venituri împărțite.',
      paragraphs: [
        'Fineguide este o platformă AI pentru relația cu clienții: asistenți AI pe toate canalele, un CRM comun, agenți AI pentru apeluri telefonice și verificarea calității fiecărui apel. Companiile obțin cel mai mult din ea alături de cineva care le cunoaște deja sistemele și clienții. Aici intervin partenerii.',
        'Lucrăm cu integratori și furnizori de servicii care conectează Fineguide la CRM-ul, liniile telefonice și canalele de mesagerie ale clienților lor și îi ajută să comunice mai bine cu propriii clienți. Dumneavoastră păstrați relația cu clientul și serviciile pe care le construiți în jurul ei. Noi ne ocupăm de platformă și împărțim veniturile cu dumneavoastră cât timp clientul rămâne.',
      ],
      points: [
        { title: 'Dumneavoastră', body: 'Aduceți clientul, configurați Fineguide în jurul sistemelor lui și vă facturați propriile servicii.' },
        { title: 'Noi', body: 'Ne ocupăm de platformă și o îmbunătățim continuu, așa că ce configurați dumneavoastră devine tot mai bun.' },
        { title: 'Împreună', body: '20% din ce plătește fiecare client către Fineguide ajunge la dumneavoastră, lună de lună.' },
      ],
    },
    commission: {
      eyebrow: 'Comisionul partenerilor',
      figure: '20%',
      heading: 'Din fiecare factură plătită de clienții dumneavoastră.',
      body:
        'Nu este un bonus unic de recomandare. În fiecare lună în care un client adus de dumneavoastră plătește Fineguide, 20% din factură vă revine, cât timp rămâne client.',
    },
    discounts: {
      eyebrow: 'Reduceri pentru clienții dumneavoastră',
      heading: 'Păstrați toți cei 20% sau îi împărțiți.',
      body:
        'Cei 20% sunt ai dumneavoastră și îi împărțiți cum doriți. Îi păstrați integral sau oferiți clienților aduși de dvs. o reducere din ei, ca să închideți mai ușor vânzarea. Alegeți reducerea pentru fiecare client, iar partea dvs. se calculează mereu din prețul de listă.',
      discountLabel: 'Reducere client',
      keepLabel: 'Păstrați',
      rows: [
        { discount: '0%', keep: '20%' },
        { discount: '5%', keep: '15%' },
        { discount: '10%', keep: '10%' },
      ],
      example: 'La fiecare $100 din prețul de listă, cu o reducere de 10%, clientul dumneavoastră plătește $90, iar $10 vă revin.',
    },
    whyBuy: {
      eyebrow: 'De ce vor cumpăra clienții dumneavoastră',
      heading: 'Ușor de început, cu o platformă întreagă în care să crească.',
      body:
        'Nu vindeți un singur instrument. Fineguide reunește asistenți AI, un CRM comun, apeluri și cunoștințele echipei pe o singură platformă, iar clienții dumneavoastră pot începe pe planul Free, cu 200 de credite și fără card, apoi trec la un plan plătit când se amortizează.',
      items: [
        { title: 'Asistenți AI', body: 'Răspund clienților pe web, WhatsApp, Telegram, Instagram, Messenger și Slack.', href: '/ai-assistants', image: '/images/photos/channels-phone.jpg' },
        { title: 'CRM', body: 'Conversațiile, lead-urile și sarcinile pe aceeași fișă de client.', href: '/crm', image: '/images/photos/account-review.jpg' },
        { title: 'Voice QA', body: 'Fiecare apel transcris și evaluat după criteriile stabilite de fiecare departament.', href: '/call-scoring', image: '/images/photos/call-review.jpg' },
        { title: 'Telefonie AI', body: 'Agenți AI în apeluri live, primite și inițiate.', href: '/voice-ai', image: '/images/photos/agent-call.jpg' },
      ],
      linkLabel: 'Descoperiți platforma',
    },
    earnings: {
      eyebrow: 'Cum câștigați',
      heading: 'Comision pe care îl puteți verifica, factură cu factură.',
      body:
        'Fiecare factură plătită de un client adus de dumneavoastră se adaugă la soldul dvs. Procentul se înregistrează pe fiecare plată în momentul în care o câștigați, așa că o schimbare ulterioară a procentului nu modifică ce ați câștigat deja.',
      items: [
        {
          title: 'Fără dată de expirare',
          body: 'Primiți comision din fiecare factură pe care o plătește clientul dumneavoastră, lună de lună, nu doar din prima.',
        },
        {
          title: 'Clienții rămân ai dumneavoastră',
          body: 'Primiți un cod de recomandare. Odată legat de dumneavoastră, un cont rămâne legat de dvs. și nu este mutat niciodată la alt partener.',
        },
        {
          title: 'Bani sau credite',
          body: 'Retrageți soldul în dolari americani când ajunge la $200 sau transformați orice parte din el în credite Fineguide pentru contul dumneavoastră.',
        },
        {
          title: 'Un portal doar al dumneavoastră',
          body: 'partners.fineguide.ai vă arată clienții, fiecare comision și fiecare plată, și exportă registrul comisioanelor oricând aveți nevoie.',
        },
      ],
      imageAlt: 'Un consultant într-o cafenea, zâmbind în timp ce se uită la telefon',
    },
    audience: {
      eyebrow: 'Pentru cine este',
      heading: 'Pentru cei care consiliază deja afaceri.',
      body:
        'De obicei, partenerii sunt aproape de client cu mult înaintea noastră. Dacă clienții vă întreabă despre suport, vânzări sau call center, Fineguide vă oferă ceva concret de pus în fața lor.',
      items: [
        'Agenții digitale și de marketing',
        'Integratori software și firme de consultanță IT',
        'Consultanți pentru call center și suport clienți',
        'Specialiști în CRM și automatizări',
      ],
      imageAlt: 'Un consultant care îi explică unei antreprenoare un plan schițat pe hârtie',
    },
    steps: {
      eyebrow: 'Cum deveniți partener',
      imageAlt: 'Proprietara unei agenții vorbind la telefon lângă fereastra biroului',
      heading: 'Trei pași ca să deveniți partener.',
      items: [
        {
          title: 'Înregistrați-vă în Fineguide',
          body: 'Creați-vă contul Fineguide. Este gratuit și nu aveți nevoie de card. Dacă aveți deja un cont, treceți direct la pasul 2.',
          link: { label: 'Înregistrați-vă', href: 'https://app.fineguide.ai/register' },
        },
        {
          title: 'Intrați în portalul de parteneri',
          body: 'Deschideți partners.fineguide.ai și intrați cu contul dumneavoastră Fineguide.',
          link: { label: 'Deschideți portalul de parteneri', href: 'https://partners.fineguide.ai' },
        },
        {
          title: 'Completați formularul de partener',
          body: 'Spuneți-ne despre compania dumneavoastră, site-ul dvs. și clienții cu care lucrați. Analizăm fiecare cerere și vă răspundem în cel mult o zi lucrătoare. După aprobare, portalul vă dă linkul de recomandare și puteți începe să aduceți clienți.',
        },
      ],
    },
    faq: {
      heading: 'Întrebări frecvente ale partenerilor',
      items: [
        { q: 'Cine poate deveni partener?', a: 'Integratori, firme de consultanță IT, specialiști în CRM și automatizări, consultanți pentru suport clienți și call center, precum și agenții care consiliază companii în vânzări, suport sau relația cu clienții. Dacă clienții vin la dumneavoastră pentru aceste lucruri, sunteți potrivit.' },
        { q: 'Trebuie să fiu client Fineguide?', a: 'Aveți nevoie de un cont Fineguide ca să aplicați, iar planul Free este suficient. Nu aveți nevoie de un plan plătit ca să deveniți partener.' },
        { q: 'Cum sunt legați clienții de mine?', a: 'Prin linkul dumneavoastră de recomandare. Când un client își creează contul din el, acel cont este legat de dumneavoastră din prima zi. Contează primul partener de care este legat un cont, iar contul nu este mutat niciodată la alt partener.' },
        { q: 'Ce se întâmplă dacă un client se înregistrează fără linkul meu?', a: 'Scrieți-ne la contact@fineguide.ai cu datele clientului. Verificăm și legăm noul cont de dumneavoastră.' },
        { q: 'Pot să le facturez clienților propriile mele servicii?', a: 'Da. Configurarea, integrarea, instruirea și suportul continuu sunt serviciile dumneavoastră, cu prețurile și facturile dvs. Comisionul de 20% vine în plus.' },
        { q: 'Cât timp primesc comision?', a: 'Cât timp clientul continuă să plătească. Nu există o dată de expirare, așa că primiți comision lună de lună, nu doar în primul an.' },
        { q: 'Cum funcționează reducerile pentru clienții mei?', a: 'Stabiliți în portalul de parteneri o reducere pentru fiecare client, de până la 20%. Ea se scade din partea dumneavoastră: dacă îi oferiți unui client 10% reducere, păstrați 10% din prețul de listă.' },
        { q: 'Pot vedea cât plătesc clienții mei?', a: 'Da. Portalul vă arată clienții, plățile lor și comisionul pe care vi l-a adus fiecare, iar registrul de comisioane îl puteți exporta oricând.' },
        { q: 'Cum și când sunt plătit?', a: 'Soldul dumneavoastră crește pe măsură ce clienții plătesc. Când ajunge la $200 îl puteți retrage prin transfer bancar, într-un cont IBAN, un cont bancar din SUA sau prin SWIFT. Puteți transforma oricând orice parte din el în credite Fineguide.' },
        { q: 'Ce se întâmplă dacă un client renunță?', a: 'Comisionul se oprește când se opresc plățile lui. Tot ce ați câștigat până atunci rămâne în soldul dumneavoastră.' },
        { q: 'Costă ceva să devin partener?', a: 'Nu. Parteneriatul este gratuit.' },
      ],
    },
    contactBlock: {
      heading: 'Deveniți partener.',
      subtitle: 'Trei pași, câteva minute.',
      questions: 'Aveți întrebări înainte?',
      emailLabel: 'Email',
      email: 'contact@fineguide.ai',
      emailSubject: 'Parteneriat',
      callLabel: 'Preferați să vorbim întâi?',
      ctaLabel: 'Programați o discuție',
    },
    finalCta: {
      heading: 'Aduceți Fineguide clienților dumneavoastră.',
      subtitle: 'Vă înregistrați, deschideți portalul de parteneri și completați formularul. Durează câteva minute.',
      ctaLabel: 'Mergeți la portalul de parteneri',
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
      heading: 'O singură platformă pentru tot ce ține de clienții dumneavoastră.',
      body:
        'Fineguide reunește asistenți AI, un CRM, un inbox comun, apeluri telefonice AI și evaluarea calității apelurilor pe o singură platformă, ca o afacere să răspundă fiecărui client, să păstreze o singură fișă pentru fiecare și să vadă cum a decurs fiecare apel. AI-ul preia partea repetitivă; echipa dumneavoastră păstrează relațiile.',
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
          desc: 'Răspund clienților pe site, WhatsApp, Telegram, Instagram, Messenger și Slack, din cunoștințele pe care le primesc de la dumneavoastră, și scriu în CRM ce află.',
        },
        {
          name: 'CRM',
          desc: 'Contacte, companii, tranzacții și pipeline-uri, sarcini, verificarea dublurilor și rapoarte de vânzări, toate pe aceeași fișă de client.',
        },
        {
          name: 'Mesaje și Inbox',
          desc: 'Un inbox de echipă pentru toate canalele de chat și pentru emailul dumneavoastră, cu coadă de rutare, departamente și predare către un om.',
        },
        {
          name: 'Telefonie AI și Campanii',
          desc: 'Apeluri telefonice AI pe numerele dumneavoastră, prin SIP, primite și efectuate, plus campanii de apeluri de prospectare, sondaj și promoție.',
        },
        {
          name: 'Voice QA',
          desc: 'Fiecare apel înregistrat este transcris și evaluat după regulile dumneavoastră, pe departamente, cu citatele din spatele fiecărei note.',
        },
        {
          name: 'Workspace',
          desc: 'Documente pe blocuri pentru playbook-uri, brief-uri și dosare legate de contactele dumneavoastră.',
        },
        {
          name: 'Automatizări',
          desc: 'Automatizări n8n pe o instanță găzduită de Fineguide pentru dumneavoastră sau pe instanța dvs. proprie, plus acțiuni pentru asistenți și webhook-uri.',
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
      heading: 'Scrieți-ne.',
      body: 'Pentru întrebări despre companie, despre platformă sau despre o colaborare, scrieți-ne.',
      emailLabel: 'Email',
      email: 'contact@fineguide.ai',
      linkLabel: 'Mergeți la pagina de contact',
    },
  },

  // --- Contact Page ---
  contactMeta: {
    // Must differ from the English title - two URLs with the same <title> make
    // Google pick one and drop the other from the index.
    title: 'Contact Fineguide: telefon în Moldova și în SUA',
    description: 'Contactați echipa Fineguide pentru întrebări, suport tehnic sau ca să discutăm cum vă poate ajuta platforma noastră AI în afacerea dumneavoastră.',
  },
  contact: {
    heading: 'Contactați-ne',
    subtitle: 'Doriți să aflați cum poate Fineguide să schimbe felul în care comunicați cu clienții? Scrieți-ne și vă răspundem cât mai repede.',
    talkHeading: 'Hai să vorbim',
    talkText: 'Fie că doriți să automatizați suportul, să atrageți mai multe lead-uri sau să integrați AI în procesele dumneavoastră, suntem aici să vă ajutăm.',
    emailLabel: 'Email',
    phoneLabel: 'Telefon',
    demoLabel: 'Programați o demonstrație',
    demoSubtext: 'Prezentare personalizată a platformei',
    responseNote: 'De obicei răspundem în 2-4 ore în zilele lucrătoare.',
    demoCta: 'Programați un demo',
    formHeading: 'Trimiteți-ne un mesaj',
    nameLabel: 'Nume',
    namePlaceholder: 'Numele dumneavoastră',
    emailFieldLabel: 'Email',
    emailPlaceholder: 'email@companie.com',
    subjectLabel: 'Subiect',
    subjectDefault: 'Alegeți un subiect',
    subjectOptions: ['Întrebare vânzări', 'Suport tehnic', 'Parteneriat', 'Întrebare generală', 'Altul'],
    messageLabel: 'Mesaj',
    messagePlaceholder: 'Spuneți-ne cum vă putem ajuta...',
    submitButton: 'Trimiteți mesajul',
    submitting: 'Se trimite...',
    successMessage: 'Mulțumim! Mesajul dumneavoastră a fost trimis. Vă răspundem cât mai curând.',
    errorMessage: 'A apărut o eroare. Vă rugăm să încercați din nou.',
    botCheckFailed: 'Nu am putut confirma că sunteți o persoană. Vă rugăm să încercați din nou.',
    botCheckChallenge: 'Bifați caseta din partea de jos a paginii pentru a confirma că sunteți o persoană.',
    validationName: 'Numele este obligatoriu.',
    validationEmail: 'Vă rugăm să introduceți o adresă de email validă.',
    validationMessage: 'Mesajul este obligatoriu.',
    faqHeading: 'Întrebări frecvente',
    faqSubheading: 'Despre procesul de contact și suport',
    faq: [
      { q: 'Cât de repede primesc răspuns?', a: 'De obicei răspundem în 2-4 ore în zilele lucrătoare (luni-vineri, 9:00-18:00). Pentru urgențe, vă rugăm să menționați acest lucru în mesaj.' },
      { q: 'Pot programa un demo în loc?', a: 'Bineînțeles! Puteți <a href="/ro/schedule-demo/">programa un demo personalizat</a> pentru a vedea Fineguide în acțiune. Specialiștii noștri vă vor prezenta platforma în funcție de nevoile dumneavoastră.' },
      { q: 'Ce informații ar trebui să includ?', a: 'Includeți numele companiei, provocările actuale cu clienții și ce doriți să obțineți cu automatizarea AI. Cu cât ne dați mai multe detalii, cu atât răspunsul nostru va fi mai util.' },
    ],
  },

  // --- Schedule Demo Page ---
  scheduleDemoMeta: {
    title: 'Programați un demo | Fineguide.ai',
    description: 'Programați un demo personalizat al platformei Fineguide și aflați cum calificați mai multe lead-uri, oferiți suport mai bun și automatizați munca repetitivă.',
  },
  scheduleDemo: {
    heading: 'Programați un demo<br class="hidden sm:block" /> personalizat',
    subtitle: 'Aflați cum poate Fineguide să schimbe felul în care comunicați cu clienții, într-o demonstrație adaptată nevoilor și domeniului dumneavoastră.',
    stats: [
      { value: '30 min', label: 'Demo personalizat' },
      { value: 'Live', label: 'Prezentare a platformei' },
      { value: 'Pe măsură', label: 'Adaptat domeniului dumneavoastră' },
      { value: 'Gratuit', label: 'Fără obligații' },
    ],
    bullets: ['Fără presiune de vânzări', 'Exemple din domeniul dumneavoastră', 'Sesiune de întrebări și răspunsuri'],
    calendarHeading: 'Alegeți o dată convenabilă',
    calendarSubtext: 'Folosiți calendarul de mai jos pentru a vă programa demo-ul',
    expectHeading: 'Ce include demo-ul',
    expectSubtext: 'Specialiștii noștri vor prezenta platforma într-o sesiune adaptată nevoilor dumneavoastră.',
    expectCards: [
      { title: 'Prezentare a platformei', text: 'Parcurgem asistenții AI, CRM-ul, workspace-ul, Voice QA, Telefonia AI și automatizările n8n, ca un tot unitar.', duration: '~15 minute' },
      { title: 'Exemple din domeniul dumneavoastră', text: 'Cazuri reale, adaptate domeniului și modelului dvs. de afaceri.', duration: '~10 minute' },
      { title: 'Întrebări și răspunsuri', text: 'Întrebați despre implementare, prețuri, integrări și cum se potrivește Fineguide în workflow-ul dumneavoastră.', duration: '~5 minute' },
    ],
    faqHeading: 'Întrebări frecvente',
    faqSubheading: 'Despre procesul de demo',
    faq: [
      { q: 'Cât durează demo-ul?', a: 'Demo-ul standard durează 30 de minute, dar îl putem adapta nevoilor dumneavoastră. Ne concentrăm pe funcționalitățile cele mai relevante pentru dvs.' },
      { q: 'Este un apel de vânzări?', a: 'Nu vă presăm în niciun fel. Este o demonstrație de produs care vă ajută să decideți dacă Fineguide se potrivește afacerii dumneavoastră. Vrem să vă fim de folos și să vă răspundem la întrebări.' },
      { q: 'Pot aduce și echipa?', a: 'Absolut! Vă încurajăm să invitați colegii relevanți. Cu cât mai mult context avem despre nevoile dumneavoastră, cu atât mai bine putem personaliza demo-ul.' },
      { q: 'Ce fac dacă trebuie să reprogramez?', a: 'Nicio problemă! Răspundeți la email-ul de confirmare sau contactați-ne direct. Suntem flexibili și găsim cu plăcere un moment potrivit pentru toată lumea.' },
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
