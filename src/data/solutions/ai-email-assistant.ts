import type { Solution } from './types';

const solution: Solution = {
  slug: 'ai-email-assistant',
  image: 'account-review.jpg',
  imageAlt: {
    en: 'Two colleagues at a shared desk smiling over a notebook, a laptop open in front of them in a bright office',
    ro: 'Doi colegi la un birou comun zâmbesc aplecați peste un carnet, cu un laptop deschis în fața lor, într-un birou luminos',
    ru: 'Двое коллег за общим столом улыбаются, склонившись над блокнотом, перед ними открытый ноутбук, светлый офис',
  },
  appName: 'Fineguide AI email',
  checked: '2026-12-17',
  guide: 'ai-customer-service-software',
  reading: [
    '/blog/ai-email-assistant-shared-inbox/',
    '/blog/omnichannel-team-inbox/',
    '/blog/human-handoff-ai-to-live-agent/',
    '/blog/zendesk-freshdesk-alternative-ai-help-desk/',
    '/blog/workflow-automation-templates-sales-support/',
  ],
  sources: [
    'ai-backoffice-api apps/backoffice-api/prisma/schema.prisma EmailInbox: aiMode OFF | DRAFT | AUTO (default OFF, "a newly created inbox is always human-only"), aiBotId, aiReplyDelaySeconds default 120, aiMaxRepliesPerThread default 3 ("past this the thread escalates to a human"), aiReplyScope ALL | DIRECT | CC, isDefault, departmentId, connectionEmail / imapHost / smtpHost',
    'ai-backoffice-api apps/backoffice-api/prisma/schema.prisma EmailThread: status, assignedAgentId, departmentId, contactId, dealId, companyId, aiSuspended ("Once a human replies or claims the thread, the assistant never answers it again, even on an AUTO inbox"), snoozedUntil, resolutionReason, notes, tags, tasks',
    'ai-backoffice-frontend apps/ai-workspace/src/modules/inbox/MailboxDetailPage.tsx (Who answers: Human only / Assistant drafts, a person sends / Assistant replies on its own; Assistant picker; Hold before sending: Immediately, 1, 2, 5, 15 minutes; Reply limit 1, 2, 3, 5, 10 "Then it escalates to a person"; Answers: anything / only mail written to this address / only mail it is copied on; Department per mailbox; Send new email from this address = default mailbox)',
    'ai-backoffice-frontend apps/ai-workspace/src/modules/inbox/AddMailboxPage.tsx ("Connect a mailbox you already use": keep your own address and provider, replies land in your Sent folder as usual, works with Google, Microsoft and any IMAP server) + components/ConnectMailbox.tsx (address, password, login name, IMAP and SMTP servers, "Testing the connection…")',
    'ai-backoffice-api apps/backoffice-api/src/modules/inbox/assistant-reply.service.ts (DRAFT writes a reply and stops, AUTO sends it after the hold; one waiting draft per thread; re-checks before sending; prompt: answer in the language the customer wrote in, do not invent facts, prices, dates or commitments, otherwise say a colleague will follow up)',
    'ai-backoffice-api apps/backoffice-api/src/modules/inbox/reply-suggestion.service.ts (Draft reply on any thread: reply to the last email received, in its language and tone, greeting with the sender\'s first name, placeholders such as [date], optional instructions in the person\'s own words; 1 credit, charged only when a reply is written) + usage.service.ts DRAFT_REPLY_CREDITS = 1',
    'ai-backoffice-frontend apps/ai-workspace/src/modules/inbox/components/ReplyComposer.tsx ("Write a reply to the last email received, for you to read over" / "Write the reply … saying what you have written"; notes "Only your team sees notes"; forward; unsent draft "Kept for you on any computer until it is sent")',
    'ai-backoffice-api apps/backoffice-api/src/modules/inbox/inbound-mail.service.ts (machine mail refused before a thread exists; routing rules on new conversations; everybody on the mail, Cc included, gets a CRM record and the thread is filed under the sender; email_received event for workflows; attachments stored)',
    'ai-backoffice-frontend apps/ai-workspace/src/modules/inbox/InboxLayout.tsx (All email, Unassigned, Assigned to me, Assigned to others, Mentions, Assistant drafts "Replies the assistant wrote, waiting for a person to send or discard them", Snoozed, Sent, saved views, tags, Rules, Templates, My signature)',
    'ai-backoffice-frontend apps/ai-workspace/src/modules/inbox/RulesPage.tsx (When new email arrives: sender / subject / mailbox -> assign to, route to department, tag with)',
    'ai-backoffice-frontend apps/ai-workspace/src/modules/inbox/components/ThreadActions.tsx (Open, Pending, snooze 3 hours / tomorrow / 3 days / next week, resolve with a reason: Answered, No reply needed, Handled elsewhere, Duplicate, Spam or unrelated), BulkActionBar.tsx (assign, tag, mark read / unread, resolve), CreateTaskButton.tsx (follow-up task), ThreadLinks.tsx (link the deal), ThreadContactPanel.tsx',
    'ai-backoffice-frontend apps/ai-workspace/src/modules/inbox/lib/template-values.ts + data/emailTemplates.ts (templates with merge fields such as {{contact.firstName}} and deal fields)',
    'ai-backoffice-api apps/backoffice-api/src/modules/inbox/inbox.controller.ts threads/:id/presence (collision detection), threads/:id/notes, suggest-reply',
    'ai-backoffice-frontend apps/ai-workspace/src/modules/workflows/help/reference.ts EMAIL_RECEIVED ("Starts when mail arrives on one of your mailboxes", machine mail never reaches it), send_email, classify, create_task; workflows plan-gated (BRIEF.md modulePolicy)',
    'ai-backoffice-api apps/backoffice-api/src/modules/inbox/integrations/zendesk + helpscout (support requests also sent to Zendesk / Help Scout; ticketing on paid plans)',
    'ai-fineguide-landing public/llms.txt (credits: reading and sending email use no credits, AI draft 1 credit, replies the AI writes in the Inbox AI modes count as AI replies; free plan 200 credits) + src/data/solutions/help-desk.ts (verified wording and RO/RU terms reused)',
  ],
  copy: {
    en: {
      meta: {
        title: 'AI Email Assistant for Support: Shared Inbox | Fineguide',
        description:
          'AI email assistant for customer support: workflows sort, summarise and route every email with AI, in a shared inbox linked to every CRM contact.',
      },
      hero: {
        eyebrow: 'AI email assistant',
        title: 'Customer emails,',
        titleAccent: ' sorted and answered from one shared inbox.',
        subtitle:
          'Fineguide’s AI email assistant works in the support mailbox you already use: workflows read each new email with AI, sort it, summarise it and send it to the right person, your team answers from your own address, and every email lands on the right CRM contact.',
      },
      definition: {
        heading: 'What is an AI email assistant?',
        body:
          'An AI email assistant is software that helps a team handle incoming customer email: it reads each message, works out what it is about and gets it to the person who should answer. In Fineguide, your own mailbox connects to a shared inbox over IMAP and SMTP. Rules route each new email by sender, subject or mailbox, and a workflow that starts when an email arrives can classify it, summarise it or pull out details such as an order number with AI, then tag it, open a task or notify a colleague. Every sender becomes a CRM contact, and your team replies from your own address.',
      },
      capabilities: {
        eyebrow: 'What it does',
        heading: 'AI on your support email, with your team answering.',
        body:
          'AI does the reading and sorting; your people write the replies. Everyone works from one shared inbox, and every thread sits on the customer record.',
        items: [
          {
            term: 'AI that sorts each new email',
            desc: 'A workflow on the Email received trigger runs on every new message: AI classifies it, for example as a complaint, an order question or a sales lead, summarises it or pulls out the details you name, and the next steps act on the answer.',
          },
          {
            term: 'The right person, straight away',
            desc: 'From the AI’s answer, the workflow can tag the thread, open a task for the right colleague, notify a team or send an email, so urgent mail is seen first and nobody has to triage the inbox by hand.',
          },
          {
            term: 'Rules on new mail',
            desc: 'Rules assign, route to a department and tag new email by sender, subject or mailbox before anyone opens it. Auto-replies, bounces and mailing-list mail never open a thread.',
          },
          {
            term: 'Replies written by your team',
            desc: 'Reply or forward from the thread, with email templates filled with the contact’s and the deal’s details and a signature for each teammate. Every reply goes out from your own address.',
          },
          {
            term: 'The mailbox you already use',
            desc: 'Connect any mailbox over IMAP and SMTP, from Google or your own mail server. Replies appear in your Sent folder as usual. Connect several mailboxes and choose the one new email is sent from.',
          },
          {
            term: 'Every email on the CRM record',
            desc: 'Everyone on an email, people in Cc included, gets a CRM contact, and the thread is filed under the sender. Link the thread to a deal, open a follow-up task from it, and fill email templates with the contact’s and the deal’s details.',
          },
          {
            term: 'A shared inbox for the team',
            desc: 'Unassigned, Assigned to me, Mentions and Snoozed folders, plus saved views. Threads move through Open, Pending, Snoozed and Resolved; internal notes take @mentions, collision detection shows who else is on a thread, and each teammate has a signature.',
          },
          {
            term: 'Workflows, n8n and help desks',
            desc: 'On paid plans the same workflows can also call your own systems over HTTP or hand the email to n8n, and support requests can go on to Zendesk or Help Scout.',
          },
        ],
      },
      steps: {
        eyebrow: 'How to start',
        heading: 'From your support mailbox to a sorted inbox.',
        body: 'Connect the mailbox, add rules, then let a workflow sort each new email with AI.',
        items: [
          'Connect your support mailbox with its address and password; Fineguide tests the connection before it saves it.',
          'Give the mailbox a department if one team owns it, and add rules that assign, route and tag new email.',
          'Add email templates and a signature for each teammate.',
          'Create a workflow on the Email received trigger: let AI classify or summarise each email, then tag it, open a task or notify the right person.',
          'Test the workflow on a real email (a test writes nothing), then turn it on.',
        ],
      },
      facts: {
        eyebrow: 'Facts',
        heading: 'In numbers and names.',
        items: [
          {
            term: 'AI on email',
            desc: 'Workflow steps that classify, summarise or extract details from each email with AI, on paid plans.',
          },
          {
            term: 'Routing',
            desc: 'Rules by sender, subject or mailbox: assign to a person, route to a department, add a tag.',
          },
          {
            term: 'Mailboxes',
            desc: 'Any mailbox over IMAP and SMTP, Google included. Several mailboxes per workspace, each with its own department.',
          },
          {
            term: 'Thread statuses',
            desc: 'Open, Pending, Snoozed and Resolved. Snooze for 3 hours, until tomorrow, for 3 days or until next week; resolve with a reason such as Answered or Handled elsewhere.',
          },
          {
            term: 'Integrations',
            desc: 'Workflows with an Email received trigger, n8n, Zendesk and Help Scout. Support requests from the chat open in the same inbox.',
          },
          {
            term: 'Credits',
            desc: 'Reading, sorting and sending email use no credits. Start on the free plan with 200 credits; workflows come with paid plans, from the Starter plan.',
          },
        ],
      },
      related: {
        eyebrow: 'Related',
        heading: 'More on email, inbox and support',
        links: [
          {
            path: '/messages',
            label: 'Messages & Inbox',
            desc: 'Eight chat channels and your own email in one team inbox, with routing and handover to a person.',
          },
          {
            path: '/help-desk',
            label: 'Help desk',
            desc: 'AI answers first, support requests become tickets, and your team works them from one inbox.',
          },
          {
            path: '/ai-assistants',
            label: 'AI Assistants',
            desc: 'The assistants that answer on your website, WhatsApp, Instagram and other channels.',
          },
          {
            path: '/automations',
            label: 'Automations',
            desc: 'Workflows that start when an email arrives, sort it with AI and open tasks.',
          },
          {
            path: '/compare/zendesk/',
            label: 'Fineguide vs Zendesk',
            desc: 'How an AI-first help desk with a CRM compares with Zendesk.',
          },
          {
            path: '/compare/intercom/',
            label: 'Fineguide vs Intercom',
            desc: 'AI on chat and a shared inbox for email, side by side with Intercom.',
          },
        ],
      },
      faq: {
        heading: 'AI email assistant: common questions',
        items: [
          {
            q: 'Can AI sort customer emails automatically?',
            a: 'Yes. A workflow on the Email received trigger runs on every new email: AI classifies or summarises it, and the workflow tags the thread, opens a task or notifies the right colleague. Workflows come with paid plans.',
          },
          {
            q: 'Who writes the replies?',
            a: 'Your team. Replies are written in the shared inbox and go out from your own address, with email templates and signatures; AI does the reading and sorting before a person answers.',
          },
          {
            q: 'Which email providers work with Fineguide?',
            a: 'Any mailbox that works over IMAP and SMTP, including Google accounts and your own mail server. Replies go out from your own address and appear in your Sent folder.',
          },
          {
            q: 'Can AI pull details out of an email?',
            a: 'Yes. An AI extract step picks out what you name, such as an order number, a date or a product, so the next step can use it, for example in the title of a task.',
          },
          {
            q: 'Do automatic emails clutter the inbox?',
            a: 'No. Auto-replies, bounces and mailing-list mail never open a thread, so the inbox shows the emails people actually wrote.',
          },
          {
            q: 'What is a shared inbox with AI?',
            a: 'A shared inbox is one place where a team reads and answers the mail sent to addresses like support@. In Fineguide, the team assigns, tags, snoozes and resolves threads together, and workflows sort each new email with AI before anyone opens it.',
          },
          {
            q: 'Is there a free plan?',
            a: 'Yes. Start on the free plan with 200 credits and no card: connect a mailbox and work the shared inbox. Reading and sending email use no credits; workflows come with paid plans, from the Starter plan.',
          },
          {
            q: 'Can an AI email assistant handle a shared mailbox like support@?',
            a: 'Yes. Connect the mailbox over IMAP and SMTP and it becomes a shared inbox for the team. Rules route each new email by sender, subject or mailbox, a workflow can classify and summarise it with AI, and replies go out from that same address.',
          },
        ],
      },
      closing: {
        heading: 'Let AI sort your next email.',
        body: 'Connect a mailbox, add a workflow that sorts new mail with AI, and watch the inbox for a day. Or book a 30-minute demo and see the shared inbox on your own support email.',
      },
    },

    ro: {
      meta: {
        title: 'Asistent AI pentru email de suport: inbox comun | Fineguide',
        description:
          'Asistent AI pentru emailul de suport: workflow-urile sortează, rezumă și direcționează cu AI fiecare email, într-un inbox comun legat de fiecare contact din CRM.',
      },
      hero: {
        eyebrow: 'Asistent AI pentru email',
        title: 'Emailurile clienților,',
        titleAccent: ' sortate și rezolvate dintr-un singur inbox comun.',
        subtitle:
          'Conectați căsuța de suport pe care o folosiți deja. Workflow-urile citesc cu AI fiecare email nou, îl sortează, îl rezumă și îl trimit persoanei potrivite, echipa dumneavoastră răspunde de pe propria adresă, iar fiecare email ajunge la contactul potrivit din CRM.',
      },
      definition: {
        heading: 'Ce este un asistent AI pentru email?',
        body:
          'Un asistent AI pentru email este un program care ajută echipa să gestioneze emailurile primite de la clienți: citește fiecare mesaj, înțelege despre ce este și îl duce la persoana care trebuie să răspundă. În Fineguide, propria dumneavoastră căsuță se conectează la un inbox comun prin IMAP și SMTP. Regulile direcționează fiecare email nou după expeditor, subiect sau căsuță, iar un workflow care pornește când sosește un email îl poate clasifica, rezuma sau poate extrage cu AI detalii precum numărul comenzii, apoi îl etichetează, deschide o sarcină sau anunță un coleg. Fiecare expeditor devine contact în CRM, iar echipa dumneavoastră răspunde de pe propria adresă.',
      },
      capabilities: {
        eyebrow: 'Ce face',
        heading: 'AI pe emailul de suport, cu echipa dumneavoastră la răspunsuri.',
        body:
          'AI-ul citește și sortează; oamenii dumneavoastră scriu răspunsurile. Toată lumea lucrează dintr-un singur inbox comun, iar fiecare conversație stă pe fișa clientului.',
        items: [
          {
            term: 'AI care sortează fiecare email nou',
            desc: 'Un workflow pe declanșatorul Email received rulează la fiecare mesaj nou: AI-ul îl clasifică, de exemplu ca reclamație, întrebare despre o comandă sau lead de vânzări, îl rezumă sau extrage detaliile pe care le numiți, iar pașii următori acționează pe baza răspunsului.',
          },
          {
            term: 'Persoana potrivită, imediat',
            desc: 'Pe baza răspunsului AI, workflow-ul poate eticheta conversația, poate deschide o sarcină pentru colegul potrivit, poate anunța o echipă sau poate trimite un email, așa că emailurile urgente sunt văzute primele și nimeni nu mai triază inboxul de mână.',
          },
          {
            term: 'Reguli pentru emailurile noi',
            desc: 'Regulile atribuie, direcționează către un departament și etichetează emailurile noi după expeditor, subiect sau căsuță, înainte să le deschidă cineva. Răspunsurile automate, mesajele returnate și listele de email nu deschid niciodată o conversație.',
          },
          {
            term: 'Răspunsuri scrise de echipa dumneavoastră',
            desc: 'Răspundeți sau redirecționați din conversație, cu șabloane de email completate cu datele contactului și ale oportunității și cu o semnătură pentru fiecare coleg. Fiecare răspuns pleacă de pe propria dumneavoastră adresă.',
          },
          {
            term: 'Căsuța pe care o folosiți deja',
            desc: 'Conectați orice căsuță prin IMAP și SMTP, de la Google sau propriul server de email. Răspunsurile apar, ca de obicei, în dosarul Trimise. Puteți conecta mai multe căsuțe și alegeți de pe care pleacă emailurile noi.',
          },
          {
            term: 'Fiecare email pe fișa din CRM',
            desc: 'Oricine apare într-un email, inclusiv cei din Cc, primește un contact în CRM, iar conversația se salvează la expeditor. Legați conversația de o oportunitate, deschideți din ea o sarcină de revenire și completați șabloanele de email cu datele contactului și ale oportunității.',
          },
          {
            term: 'Un inbox comun pentru echipă',
            desc: 'Dosarele Neatribuite, Atribuite mie, Mențiuni și Amânate, plus vizualizări salvate. Conversațiile trec prin stările Deschis, În așteptare, Amânat și Rezolvat; notițele interne acceptă @mențiuni, detectarea coliziunilor arată cine mai lucrează pe o conversație, iar fiecare coleg are semnătura lui.',
          },
          {
            term: 'Workflow-uri, n8n și helpdeskuri',
            desc: 'Pe planurile plătite, aceleași workflow-uri pot apela și propriile dumneavoastră sisteme prin HTTP sau pot trimite emailul în n8n, iar cererile de suport pot merge mai departe în Zendesk sau Help Scout.',
          },
        ],
      },
      steps: {
        eyebrow: 'Cum începeți',
        heading: 'De la căsuța de suport la un inbox sortat.',
        body: 'Conectați căsuța, adăugați reguli, apoi lăsați un workflow să sorteze cu AI fiecare email nou.',
        items: [
          'Conectați căsuța de suport cu adresa și parola ei; Fineguide testează conexiunea înainte s-o salveze.',
          'Dați căsuței un departament dacă o gestionează o singură echipă și adăugați reguli care atribuie, direcționează și etichetează emailurile noi.',
          'Adăugați șabloane de email și câte o semnătură pentru fiecare coleg.',
          'Creați un workflow pe declanșatorul Email received: AI-ul clasifică sau rezumă fiecare email, apoi workflow-ul îl etichetează, deschide o sarcină sau anunță persoana potrivită.',
          'Testați workflow-ul pe un email real (testul nu scrie nimic), apoi îl porniți.',
        ],
      },
      facts: {
        eyebrow: 'Date concrete',
        heading: 'În cifre și denumiri.',
        items: [
          {
            term: 'AI pe email',
            desc: 'Pași de workflow care clasifică, rezumă sau extrag cu AI detalii din fiecare email, pe planurile plătite.',
          },
          {
            term: 'Direcționare',
            desc: 'Reguli după expeditor, subiect sau căsuță: atribuire unei persoane, direcționare către un departament, etichetă.',
          },
          {
            term: 'Căsuțe',
            desc: 'Orice căsuță cu IMAP și SMTP, inclusiv Google. Mai multe căsuțe în același spațiu de lucru, fiecare cu departamentul ei.',
          },
          {
            term: 'Stările conversațiilor',
            desc: 'Deschis, În așteptare, Amânat și Rezolvat. Amânați pentru 3 ore, până mâine, pentru 3 zile sau până săptămâna viitoare; rezolvați cu un motiv, de exemplu Răspuns sau Rezolvat în altă parte.',
          },
          {
            term: 'Integrări',
            desc: 'Workflow-uri cu declanșatorul Email received, n8n, Zendesk și Help Scout. Cererile de suport din chat se deschid în același inbox.',
          },
          {
            term: 'Credite',
            desc: 'Citirea, sortarea și trimiterea emailurilor nu consumă credite. Începeți pe planul gratuit, cu 200 de credite; workflow-urile vin cu planurile plătite, de la planul Starter.',
          },
        ],
      },
      related: {
        eyebrow: 'Vedeți și',
        heading: 'Mai multe despre email, inbox și suport',
        links: [
          {
            path: '/messages',
            label: 'Mesaje și Inbox',
            desc: 'Opt canale de chat și emailul dumneavoastră într-un inbox comun al echipei, cu rutare și preluare de către operator.',
          },
          {
            path: '/help-desk',
            label: 'Helpdesk',
            desc: 'AI-ul răspunde primul, cererile de suport devin tichete, iar echipa le rezolvă dintr-un singur inbox.',
          },
          {
            path: '/ai-assistants',
            label: 'Asistenți AI',
            desc: 'Asistenții care răspund pe site, pe WhatsApp, pe Instagram și pe alte canale.',
          },
          {
            path: '/automations',
            label: 'Automatizări',
            desc: 'Workflow-uri care pornesc când sosește un email, îl sortează cu AI și deschid sarcini.',
          },
          {
            path: '/compare/zendesk/',
            label: 'Fineguide vs Zendesk',
            desc: 'Cum se compară cu Zendesk un helpdesk cu AI și CRM.',
          },
          {
            path: '/compare/intercom/',
            label: 'Fineguide vs Intercom',
            desc: 'AI pe chat și un inbox comun pentru email, alături de Intercom.',
          },
        ],
      },
      faq: {
        heading: 'Asistent AI pentru email: întrebări frecvente',
        items: [
          {
            q: 'Poate AI-ul să sorteze automat emailurile clienților?',
            a: 'Da. Un workflow pe declanșatorul Email received rulează la fiecare email nou: AI-ul îl clasifică sau îl rezumă, iar workflow-ul etichetează conversația, deschide o sarcină sau anunță colegul potrivit. Workflow-urile vin cu planurile plătite.',
          },
          {
            q: 'Cine scrie răspunsurile?',
            a: 'Echipa dumneavoastră. Răspunsurile se scriu în inboxul comun și pleacă de pe propria dvs. adresă, cu șabloane de email și semnături; AI-ul citește și sortează înainte să răspundă un om.',
          },
          {
            q: 'Ce furnizori de email funcționează cu Fineguide?',
            a: 'Orice căsuță care funcționează prin IMAP și SMTP, inclusiv conturile Google și propriul server de email. Răspunsurile pleacă de pe adresa dumneavoastră și apar în dosarul Trimise.',
          },
          {
            q: 'Poate AI-ul să extragă detalii dintr-un email?',
            a: 'Da. Un pas AI de extragere scoate ce îi numiți, de exemplu un număr de comandă, o dată sau un produs, ca pasul următor să-l folosească, de pildă în titlul unei sarcini.',
          },
          {
            q: 'Emailurile automate aglomerează inboxul?',
            a: 'Nu. Răspunsurile automate, mesajele returnate și listele de email nu deschid niciodată o conversație, așa că inboxul arată emailurile scrise de oameni.',
          },
          {
            q: 'Ce este un inbox comun cu AI?',
            a: 'Un inbox comun este locul în care o echipă citește și răspunde la emailurile trimise pe adrese precum support@. În Fineguide, echipa atribuie, etichetează, amână și rezolvă împreună conversațiile, iar workflow-urile sortează cu AI fiecare email nou înainte să-l deschidă cineva.',
          },
          {
            q: 'Există un plan gratuit?',
            a: 'Da. Începeți pe planul gratuit, cu 200 de credite și fără card: conectați o căsuță și lucrați în inboxul comun. Citirea și trimiterea emailurilor nu consumă credite; workflow-urile vin cu planurile plătite, de la planul Starter.',
          },
        ],
      },
      closing: {
        heading: 'Lăsați AI-ul să vă sorteze următorul email.',
        body: 'Conectați o căsuță, adăugați un workflow care sortează cu AI emailurile noi și urmăriți inboxul o zi. Sau programați un demo de 30 de minute și vedeți inboxul comun pe propriul dumneavoastră email de suport.',
      },
    },

    ru: {
      meta: {
        title: 'ИИ-ассистент для почты поддержки: общий ящик | Fineguide',
        description:
          'ИИ-ассистент для почты поддержки: сценарии с ИИ сортируют, кратко пересказывают и направляют каждое письмо в общем ящике, связанном с контактами CRM.',
      },
      hero: {
        eyebrow: 'ИИ-ассистент для почты',
        title: 'Письма клиентов',
        titleAccent: ' рассортированы и отвечены из одного общего ящика.',
        subtitle:
          'Подключите ящик поддержки, которым вы уже пользуетесь. Сценарии читают каждое новое письмо с помощью ИИ, сортируют его, кратко пересказывают и передают нужному человеку, ваша команда отвечает со своего адреса, а каждое письмо попадает к нужному контакту в CRM.',
      },
      definition: {
        heading: 'Что такое ИИ-ассистент для почты?',
        body:
          'ИИ-ассистент для почты — это программа, которая помогает команде разбирать входящие письма клиентов: читает каждое сообщение, понимает, о чём оно, и доводит его до того, кто должен ответить. В Fineguide ваш собственный ящик подключается к общему ящику входящих по IMAP и SMTP. Правила направляют каждое новое письмо по отправителю, теме или ящику, а сценарий, который запускается при получении письма, может с помощью ИИ классифицировать его, кратко пересказать или извлечь детали, например номер заказа, а затем поставить метку, открыть задачу или уведомить коллегу. Каждый отправитель становится контактом в CRM, а команда отвечает с вашего адреса.',
      },
      capabilities: {
        eyebrow: 'Возможности',
        heading: 'ИИ в почте поддержки, а отвечает ваша команда.',
        body:
          'ИИ читает и сортирует, люди пишут ответы. Все работают в одном общем ящике входящих, и каждая переписка привязана к карточке клиента.',
        items: [
          {
            term: 'ИИ сортирует каждое новое письмо',
            desc: 'Сценарий с триггером Email received запускается на каждое новое сообщение: ИИ классифицирует его, например как жалобу, вопрос о заказе или лид, кратко пересказывает или извлекает нужные вам детали, а следующие шаги действуют по его ответу.',
          },
          {
            term: 'Сразу к нужному человеку',
            desc: 'По ответу ИИ сценарий может поставить метку на переписку, открыть задачу для нужного коллеги, уведомить команду или отправить письмо, так что срочные письма видят первыми и никому не приходится разбирать ящик вручную.',
          },
          {
            term: 'Правила для новых писем',
            desc: 'Правила назначают ответственного, направляют в отдел и ставят метки на новые письма по отправителю, теме или ящику ещё до того, как их кто-то откроет. Автоответы, недоставленные письма и рассылки никогда не открывают переписку.',
          },
          {
            term: 'Ответы пишет ваша команда',
            desc: 'Отвечайте или пересылайте прямо из переписки, с шаблонами писем, заполненными данными контакта и сделки, и подписью для каждого сотрудника. Каждый ответ уходит с вашего адреса.',
          },
          {
            term: 'Ящик, которым вы уже пользуетесь',
            desc: 'Подключите любой ящик по IMAP и SMTP: Google или ваш почтовый сервер. Ответы, как обычно, появляются в папке «Отправленные». Можно подключить несколько ящиков и выбрать, с какого отправлять новые письма.',
          },
          {
            term: 'Каждое письмо в карточке CRM',
            desc: 'Каждый участник письма, включая тех, кто в копии, получает контакт в CRM, а переписка сохраняется у отправителя. Привяжите переписку к сделке, создайте из неё задачу и заполняйте шаблоны писем данными контакта и сделки.',
          },
          {
            term: 'Общий ящик для команды',
            desc: 'Папки «Без ответственного», «Назначенные мне», «Упоминания» и «Отложенные», а также сохранённые представления. Переписки проходят статусы «Открыта», «В ожидании», «Отложена» и «Решена»; во внутренних заметках работают @упоминания, защита от одновременных ответов показывает, кто ещё работает с перепиской, а у каждого сотрудника своя подпись.',
          },
          {
            term: 'Сценарии, n8n и хелпдески',
            desc: 'На платных тарифах те же сценарии могут обращаться к вашим системам по HTTP или передавать письмо в n8n, а обращения в поддержку — уходить дальше в Zendesk или Help Scout.',
          },
        ],
      },
      steps: {
        eyebrow: 'Как начать',
        heading: 'От ящика поддержки к рассортированной почте.',
        body: 'Подключите ящик, добавьте правила, а затем пусть сценарий сортирует каждое новое письмо с помощью ИИ.',
        items: [
          'Подключите ящик поддержки по адресу и паролю; Fineguide проверит подключение перед сохранением.',
          'Назначьте ящику отдел, если им занимается одна команда, и добавьте правила, которые назначают, направляют и помечают новые письма.',
          'Добавьте шаблоны писем и подпись для каждого сотрудника.',
          'Создайте сценарий с триггером Email received: ИИ классифицирует или кратко пересказывает каждое письмо, а сценарий ставит метку, открывает задачу или уведомляет нужного человека.',
          'Проверьте сценарий на настоящем письме (тест ничего не записывает) и включите его.',
        ],
      },
      facts: {
        eyebrow: 'Факты',
        heading: 'В цифрах и названиях.',
        items: [
          {
            term: 'ИИ в почте',
            desc: 'Шаги сценария, которые с помощью ИИ классифицируют, кратко пересказывают или извлекают детали из каждого письма, на платных тарифах.',
          },
          {
            term: 'Маршрутизация',
            desc: 'Правила по отправителю, теме или ящику: назначить человека, направить в отдел, поставить метку.',
          },
          {
            term: 'Ящики',
            desc: 'Любой ящик с IMAP и SMTP, включая Google. Несколько ящиков в одном рабочем пространстве, у каждого свой отдел.',
          },
          {
            term: 'Статусы переписки',
            desc: '«Открыта», «В ожидании», «Отложена» и «Решена». Отложить на 3 часа, до завтра, на 3 дня или до следующей недели; закрыть с причиной, например «Ответили» или «Решено в другом месте».',
          },
          {
            term: 'Интеграции',
            desc: 'Сценарии с триггером Email received, n8n, Zendesk и Help Scout. Обращения в поддержку из чата открываются в том же ящике.',
          },
          {
            term: 'Кредиты',
            desc: 'Чтение, сортировка и отправка писем кредитов не расходуют. Начните с бесплатного тарифа: 200 кредитов; сценарии входят в платные тарифы, начиная со Starter.',
          },
        ],
      },
      related: {
        eyebrow: 'Смотрите также',
        heading: 'Ещё о почте, входящих и поддержке',
        links: [
          {
            path: '/messages',
            label: 'Сообщения и входящие',
            desc: 'Восемь каналов чата и ваша почта в общем ящике команды, с маршрутизацией и передачей диалога оператору.',
          },
          {
            path: '/help-desk',
            label: 'Хелпдеск',
            desc: 'ИИ отвечает первым, обращения становятся тикетами, а команда работает с ними в одном ящике.',
          },
          {
            path: '/ai-assistants',
            label: 'ИИ-ассистенты',
            desc: 'Ассистенты, которые отвечают на сайте, в WhatsApp, Instagram и других каналах.',
          },
          {
            path: '/automations',
            label: 'Автоматизации',
            desc: 'Сценарии, которые запускаются при получении письма, сортируют его с помощью ИИ и открывают задачи.',
          },
          {
            path: '/compare/zendesk/',
            label: 'Fineguide или Zendesk',
            desc: 'Как хелпдеск с ИИ и CRM выглядит рядом с Zendesk.',
          },
          {
            path: '/compare/intercom/',
            label: 'Fineguide или Intercom',
            desc: 'ИИ в чате и общий ящик для почты в сравнении с Intercom.',
          },
        ],
      },
      faq: {
        heading: 'ИИ-ассистент для почты: частые вопросы',
        items: [
          {
            q: 'Может ли ИИ автоматически сортировать письма клиентов?',
            a: 'Да. Сценарий с триггером Email received запускается на каждое новое письмо: ИИ классифицирует или кратко пересказывает его, а сценарий ставит метку на переписку, открывает задачу или уведомляет нужного коллегу. Сценарии входят в платные тарифы.',
          },
          {
            q: 'Кто пишет ответы?',
            a: 'Ваша команда. Ответы пишутся в общем ящике входящих и уходят с вашего адреса, с шаблонами писем и подписями; ИИ читает и сортирует письма до того, как ответит человек.',
          },
          {
            q: 'Какие почтовые сервисы работают с Fineguide?',
            a: 'Любой ящик с доступом по IMAP и SMTP, включая аккаунты Google и ваш собственный почтовый сервер. Ответы уходят с вашего адреса и появляются в папке «Отправленные».',
          },
          {
            q: 'Может ли ИИ извлечь детали из письма?',
            a: 'Да. Шаг извлечения с ИИ находит то, что вы назвали, например номер заказа, дату или товар, чтобы следующий шаг мог это использовать, скажем, в названии задачи.',
          },
          {
            q: 'Не засоряют ли ящик автоматические письма?',
            a: 'Нет. Автоответы, недоставленные письма и рассылки никогда не открывают переписку, поэтому в ящике видны письма, которые написали люди.',
          },
          {
            q: 'Что такое общий ящик с ИИ?',
            a: 'Общий ящик — это единое место, где команда читает письма, пришедшие на адреса вроде support@, и отвечает на них. В Fineguide команда вместе назначает, помечает, откладывает и закрывает переписки, а сценарии сортируют каждое новое письмо с помощью ИИ ещё до того, как его кто-то откроет.',
          },
          {
            q: 'Есть ли бесплатный тариф?',
            a: 'Да, начните с бесплатного тарифа: 200 кредитов, карта не нужна, можно подключить ящик и работать в общем ящике. Чтение и отправка писем кредитов не расходуют; сценарии входят в платные тарифы, начиная со Starter.',
          },
        ],
      },
      closing: {
        heading: 'Пусть ИИ рассортирует ваше следующее письмо.',
        body: 'Подключите ящик, добавьте сценарий, который сортирует новые письма с помощью ИИ, и понаблюдайте за ящиком день. Или запишитесь на 30-минутное демо и посмотрите общий ящик на вашей почте поддержки.',
      },
    },
  },
};

export default solution;
