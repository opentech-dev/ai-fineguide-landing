/**
 * The website-chatbot guide under /ro/website-ai-chatbot/ and /ru/website-ai-chatbot/ (src/components/LocalGuide.astro),
 * for "chatbot pentru site", "chatbot ai", "чат-бот для сайта", "ии чат-бот для сайта" (Moldova program, 2026-12-12).
 *
 * Facts and where they come from:
 * - Install (two script lines before </body> or in <head>; a chat link for an email, a button or a QR code; an iframe
 *   inside a page), 4 chat styles, 24 interface languages, the Call button and voice messages, photos and files,
 *   suggested questions, "only what it has learned" with a fixed reply, chat hours, support-request button (Inbox +
 *   a task), the launcher funnel in Analytics: src/data/solutions/website-ai-chatbot.ts `sources` (InstallPage,
 *   AppearancePage, FeaturesPage, VoicePage, LauncherFunnelCard, AnalyticsPage, wordless-turn.ts).
 * - Web visitors stay anonymous until they leave their details: ai-backoffice-api bot/session/channel-contact.service.ts.
 * - Knowledge: site crawl with sub-pages kept in sync daily or weekly; PDF, Word, Excel, CSV, TXT, HTML, Markdown,
 *   JSON; exact Q&A; Notion (agents/types.ts context type NOTION); web search with Google, OpenAI, Anthropic or
 *   Perplexity (agents/context/WebSearchSection.tsx), sites to prefer or avoid: features.md "Knowledge".
 * - Lead capture into the CRM, custom fields (variables), workflow triggers (new chat, chat resolved, information
 *   collected, contact created from a chat), outgoing webhooks, actions from a cURL command or an imported n8n
 *   workflow with stored secrets and a test panel, human handoff with business hours and the return to the AI after
 *   inactivity, the shared inbox (assignment, departments, saved replies, notes, the warning when two people answer
 *   one chat), conversation analytics (performance, satisfaction, sentiment, intents, suggestions), models chosen per
 *   assistant, WhatsApp / Telegram / Instagram / Messenger: features.md (checked against the code 2026-11-25 /
 *   2026-12-10).
 * - Per-user knowledge (context_id): features.md "Checked against the code, 2026-12-10", wording kept to "a scope":
 *   searches that context plus the shared FAQ; advice: unguessable ids, open the chat only from the signed-in app.
 * - Persona settings (manner of speaking, persuasiveness, verbosity, follow-up questions, custom instructions) and the
 *   handoff page settings: the real screens in media/screens (README, 2026-12-10).
 * - Screenshots: real app screens with invented demo data (marketing assistant's media/screens, README).
 * Not claimed: Viber, SMS, email replies by the AI, prices or amounts, "private"/"secure" per-user knowledge.
 */
import type { LocalGuide } from './types';

const fig = (img: string, w: number, h: number, alt: string, caption: string, widths: [number, number] = [800, 1600]) => ({
  fig: { img, widths, w, h, alt, caption },
});

const L = 'class="underline underline-offset-4 hover:text-[var(--color-primary)]"';

export const CHATBOT_GUIDE: Record<'ro' | 'ru', LocalGuide> = {
  ro: {
    eyebrow: 'Ghid',
    heading: 'Chatbot AI pentru site: ghidul complet pentru afaceri din Moldova și România',
    lead:
      'Ce este un chatbot AI și cum diferă de un bot cu scenarii sau de un chat cu operatori, din ce învață, cum răspunde în română și în rusă, cum transformă o întrebare într-un client în CRM și când predă conversația unui om. Cu ecrane reale din Fineguide, un tabel de alegere și un exemplu lucrat.',
    contents: 'Cuprins',
    shotNote: 'Ecran real din Fineguide, cu date demonstrative.',
    sections: [
      {
        id: 'ce-este',
        h2: 'Ce este un chatbot AI pentru site și prin ce diferă de un bot clasic',
        blocks: [
          {
            p: 'Un chatbot AI pentru site este o fereastră de chat în colțul paginii în care un asistent cu inteligență artificială citește întrebarea vizitatorului, caută răspunsul în ce știe despre afacerea dumneavoastră și răspunde în propoziții normale, în limba în care i s-a scris. Nu are un meniu de butoane fixe și nu se blochează când clientul scrie altfel decât v-ați așteptat. Înțelege „cât face livrarea la Bălți?” la fel de bine ca „livrați și în nord?”.',
          },
          {
            p: 'Pe piață circulă trei lucruri diferite sub același nume, „chat pe site”. Merită să le deosebiți înainte să alegeți:',
          },
          {
            table: {
              caption: 'Trei feluri de chat pe site',
              head: ['', 'Bot cu scenarii', 'Chat cu operatori', 'Chatbot AI'],
              rows: [
                ['Cine răspunde', 'Un arbore de butoane, desenat dinainte', 'Un om din echipă', 'Un asistent AI, iar omul intră când e nevoie'],
                ['Când răspunde', 'Oricând, dar doar la ce e în scenariu', 'În programul echipei', 'Oricând, în câteva secunde'],
                ['Întrebări neprevăzute', 'Se blochează sau trimite la „contactați-ne”', 'Le rezolvă omul', 'Caută răspunsul în conținutul dumneavoastră'],
                ['Limbi', 'Câte scenarii ați tradus', 'Câte limbi vorbește echipa', 'Limba în care scrie vizitatorul'],
                ['Întreținere', 'Redesenați scenariul la fiecare schimbare', 'Ore de muncă în fiecare zi', 'Actualizați pagina sau documentul, asistentul învață din nou'],
              ],
            },
          },
          {
            p: 'În practică, cel mai bun chat de pe site este o combinație: asistentul AI preia primul fiecare conversație, răspunde la întrebările care se repetă și adună datele clientului, iar un om din echipă intră exact acolo unde e nevoie de el, cu tot istoricul în față. Așa funcționează chatul Fineguide, iar restul ghidului arată pas cu pas cum.',
          },
        ],
      },
      {
        id: 'cine-are-nevoie',
        h2: 'Cine are nevoie de un chatbot pe site',
        blocks: [
          {
            p: 'Nu traficul mare decide, ci întrebările care se repetă și orele la care vin. Dacă vă regăsiți în două dintre situațiile de mai jos, un chatbot AI vă scapă de muncă din prima săptămână:',
          },
          {
            ul: [
              '<strong>Aceleași 20 de întrebări, zi de zi</strong>: prețul, livrarea, programul, adresa, garanția, actele necesare. Echipa le scrie de mână de zeci de ori.',
              '<strong>Mesaje seara și în weekend</strong>, când nu e nimeni la birou, iar clientul pleacă la concurent până dimineață.',
              '<strong>Clienți care scriu în română și în rusă</strong>, și nu toți colegii răspund la fel de bine în ambele limbi.',
              '<strong>Vizitatori care pleacă fără să lase un număr</strong>, deși au citit trei pagini și erau aproape de o comandă.',
              '<strong>Oferte care cer câteva date</strong> (suprafața, data, modelul, numărul de persoane) pe care operatorii le cer pe rând, în zece mesaje.',
              '<strong>Echipă mică</strong> care nu poate ține un om lipit de chat toată ziua.',
            ],
          },
          {
            h3: 'Unde se vede cel mai repede efectul',
          },
          {
            ul: [
              '<strong>Clinici și stomatologii</strong>: servicii, pregătirea pentru proceduri, programul medicilor, documentele cerute; clientul lasă numele și telefonul pentru programare.',
              '<strong>Magazine online</strong>: stoc, mărimi, livrare, retur, plata; cine întreabă de un produs anume devine lead cu produsul notat.',
              '<strong>Imobiliare și construcții</strong>: tipul de proprietate, bugetul, zona, termenul; vânzătorul primește cererea deja calificată.',
              '<strong>Educație și cursuri</strong>: program, grupe, nivel, înscriere; aceeași întrebare în două limbi, de la părinți și de la elevi.',
              '<strong>Hoteluri și turism</strong>: camere, transfer, check-in, ce e inclus; întrebările vin la orice oră, din alte fusuri orare.',
              '<strong>Servicii auto, curățenie, reparații</strong>: ce lucrări faceți, în cât timp, unde; clientul descrie problema, poate trimite și o fotografie.',
            ],
          },
        ],
      },
      {
        id: 'ce-invata',
        h2: 'Din ce învață asistentul: site, documente, întrebări și web',
        blocks: [
          {
            p: 'Un chatbot AI e la fel de bun ca informația pe care i-o dați. În Fineguide, tot ce știe un asistent stă pe pagina lui de <strong>context de învățare</strong>, în patru file. Nu scrieți scenarii; îi arătați de unde să citească.',
          },
          {
            h3: 'Site-ul dumneavoastră, ținut la zi',
          },
          {
            p: 'Dați adresa site-ului, iar Fineguide citește paginile, inclusiv subpaginile. Puteți adăuga mai multe site-uri (de exemplu site-ul principal și centrul de ajutor) și alegeți ca ele să fie recitite zilnic sau săptămânal. Când schimbați un preț sau programul pe site, asistentul află la următoarea citire, fără să atingeți chatul.',
          },
          fig('learning-context-websites', 1600, 823, 'Fila Websites din contextul de învățare: site-urile citite, câte pagini are fiecare și când au fost citite ultima dată', 'Site-urile din care învață asistentul, ținute la zi.'),
          {
            h3: 'Documentele pe care le aveți deja',
          },
          {
            p: 'Lista de prețuri, condițiile de livrare, regulamentul, fișele tehnice: încărcați fișiere PDF, Word, Excel, CSV, TXT, HTML, Markdown sau JSON. Fiecare document are un comutator, așa că puteți scoate temporar o listă de prețuri veche fără s-o ștergeți, și un buton pentru recitire după ce îl actualizați. Ca sursă de cunoștințe puteți lega și Notion.',
          },
          fig('learning-context-documents', 1600, 923, 'Fila Documents: șase fișiere încărcate, fiecare cu starea Ready și comutator de pornire', 'Documentele asistentului, fiecare pornit sau oprit separat.'),
          {
            h3: 'Răspunsuri exacte, scrise de dumneavoastră',
          },
          {
            p: 'Pentru întrebările la care răspunsul trebuie să fie exact așa și nu altfel (politica de retur, ce se întâmplă cu o reclamație, livrarea sâmbăta), scrieți perechi întrebare – răspuns. Asistentul le folosește cu prioritate și nu le reformulează după cum crede.',
          },
          fig('learning-context-faq', 1600, 823, 'Fila Questions and answers: cinci răspunsuri exacte, fiecare cu buton de editare', 'Întrebările cu răspuns fix, scrise de echipă.'),
          {
            h3: 'Căutarea pe web, numai unde vreți dumneavoastră',
          },
          {
            p: 'Când răspunsul nu e nici pe site, nici în documente, asistentul poate căuta pe web, cu Google, OpenAI, Anthropic sau Perplexity. Îi spuneți ce site-uri să prefere și pe care să nu le folosească niciodată. Dacă vreți controlul total, alegeți modul în care răspunde <strong>doar din ce a învățat</strong>, iar pentru restul dă un răspuns fix stabilit de dumneavoastră, de exemplu „vă pun în legătură cu un coleg”.',
          },
          fig('learning-context-web-search', 1600, 823, 'Fila Web search: căutarea pe web pornită, motorul Google, o listă de site-uri permise și una de site-uri excluse', 'Căutarea pe web, limitată la site-urile alese.'),
        ],
      },
      {
        id: 'raspunsuri-corecte',
        h2: 'Cum vă asigurați că asistentul nu inventează',
        blocks: [
          {
            p: 'Cea mai frecventă teamă a proprietarilor de afaceri: „o să le spună clienților prostii despre firma mea”. Riscul există la orice AI care rămâne fără surse. Se reduce cu câteva setări și cu o oră de testare:',
          },
          {
            ol: [
              '<strong>Dați-i surse complete.</strong> Dacă prețurile sunt doar într-un PDF trimis pe email, asistentul nu le are. Puneți pe site sau în documente tot ce întreabă clienții.',
              '<strong>Scrieți răspunsuri exacte pentru subiectele sensibile</strong>: bani, garanții, termene, reclamații.',
              '<strong>Alegeți modul „doar ce a învățat”</strong> dacă domeniul dumneavoastră nu tolerează aproximări (medical, juridic, financiar), cu un răspuns fix pentru tot ce iese din cunoștințele lui.',
              '<strong>Scrieți instrucțiuni proprii</strong> pe pagina de personalitate: ce nu promite niciodată, când cere un om, cum vorbește despre prețuri.',
              '<strong>Testați cu întrebări reale.</strong> Luați ultimele 30 de mesaje primite pe WhatsApp sau pe email și puneți-le în previzualizare. Unde răspunsul e slab, completați sursa.',
              '<strong>Citiți conversațiile în prima săptămână.</strong> Analiza arată ce conversații au nevoie de îmbunătățiri, iar evaluările vizitatorilor (degetul în sus sau în jos) vă spun unde să vă uitați întâi.',
            ],
          },
          {
            p: 'Modelul AI se alege pentru fiecare asistent: OpenAI, Anthropic Claude, Google Gemini, xAI Grok, Groq, Perplexity, OpenRouter sau Ollama. Pentru majoritatea firmelor alegerea implicită e bună; contează mult mai mult calitatea surselor decât modelul.',
          },
        ],
      },
      {
        id: 'romana-rusa',
        h2: 'Română și rusă în același chat',
        blocks: [
          {
            p: 'În Moldova, același client poate începe în rusă și continua în română, iar în aceeași zi vă scriu și turiști în engleză. Asistentul Fineguide răspunde în limba în care i s-a scris, fără un asistent separat pentru fiecare limbă și fără să traduceți documentele. Dacă lista de prețuri e doar în română, el tot răspunde corect unui client care întreabă în rusă.',
          },
          {
            p: 'Interfața chatului, adică butoanele, câmpul de scris și mesajele de sistem, e disponibilă în 24 de limbi, printre care româna, rusa, ucraineana, engleza, franceza și germana. Mesajul de bun venit și întrebările sugerate le scrieți dumneavoastră, iar vizitatorul poate scrie oricum: cu diacritice sau fără, cu greșeli, amestecând limbile.',
          },
          {
            p: 'Un sfat practic: scrieți răspunsurile exacte (întrebările și răspunsurile fixe) în limba în care vin cele mai multe întrebări, iar pe cele foarte sensibile, cum ar fi condițiile de plată, scrieți-le în ambele limbi. Așa formularea juridică rămâne exact cea aprobată de dumneavoastră.',
          },
        ],
      },
      {
        id: 'lead-uri',
        h2: 'De la o întrebare la un client în CRM',
        blocks: [
          {
            p: 'Un chat care doar răspunde e util. Un chat care aduce clienți se amortizează singur. Vizitatorii de pe site sunt anonimi până lasă datele, iar aici asistentul face diferența: cu colectarea de lead-uri pornită, cere în conversație numele, telefonul, emailul și câmpurile alese de dumneavoastră (bugetul, produsul, orașul, data dorită), fie la început, fie abia când clientul arată interes, după cum setați.',
          },
          {
            p: 'Datele ajung direct în <a href="/ro/crm/" ' + L + '>CRM-ul Fineguide</a>: se creează contactul, iar conversația rămâne legată de el, cu tot ce s-a spus. Câmpurile personalizate se completează singure din discuție. Din acel moment, fluxurile de lucru pot porni automat: la „informație colectată” sau „contact creat dintr-un chat”, un flux poate crea o oportunitate pe etapa potrivită, poate pune o etichetă, poate crea o sarcină pentru vânzător sau poate trimite datele în alt sistem, printr-un webhook.',
          },
          fig('crm-contacts-list', 1600, 844, 'Lista de contacte din CRM, cu etichete precum Website lead', 'Lead-urile din chat ajung în CRM ca contacte, cu etichetele lor.'),
          {
            p: 'Pentru cererile de suport (o comandă greșită, o reclamație), chatul are și un buton dedicat: cererea intră în inboxul echipei și devine automat o sarcină pe tabla implicită. Nimic nu se pierde între chat și echipă.',
          },
          {
            h3: 'Ce date să cereți',
          },
          {
            p: 'Nu transformați chatul într-un formular. Pentru primul contact ajung de obicei numele și telefonul: mulți clienți preferă să fie sunați sau să primească un mesaj pe WhatsApp, nu un email. Adăugați unul sau două câmpuri fără de care vânzătorul nu poate face pasul următor: serviciul pentru o clinică, produsul pentru un magazin, bugetul și zona pentru imobiliare. Restul îl află colegul, iar asistentul îi predă toată conversația, așa că clientul nu trebuie să-și repete povestea.',
          },
        ],
      },
      {
        id: 'preluare',
        h2: 'Când intră un om în conversație',
        blocks: [
          {
            p: 'Un chatbot bun știe când să se oprească. Pe pagina de <strong>preluare de către operator</strong> stabiliți când asistentul predă conversația: oricând vizitatorul cere un om și în situațiile descrise de dumneavoastră, cu cuvintele dumneavoastră, de exemplu „clientul vrea o reducere”, „comandă de peste 10 bucăți”, „clientul e nemulțumit după două răspunsuri”. Vizitatorul vede că se conectează un operator, iar asistentul tace.',
          },
          fig('assistant-human-handoff', 1600, 1112, 'Pagina Human Handoff: când predă asistentul conversația, mesajul pentru vizitator și când răspunde din nou asistentul', 'Regulile de predare către un om, scrise cu cuvintele dumneavoastră.'),
          {
            p: 'Colegii răspund din <strong>Mesaje</strong>, în aceeași fereastră de chat pe care clientul o are deja deschisă. Văd tot ce a spus asistentul, pot lăsa note interne cu @menționări pentru colegi, au răspunsuri salvate pentru întrebările frecvente, iar dacă doi oameni încep să răspundă aceluiași client, aplicația îi avertizează. Conversațiile se împart pe departamente și pe responsabili, cu programul de lucru al fiecăruia.',
          },
          fig('messages-handover-website', 1600, 1411, 'Un chat de pe site predat de asistent unei colege, cu mesajele ei și o notă internă', 'Colega preia chatul cu tot istoricul, iar asistentul se oprește.'),
          {
            p: 'Ce se întâmplă în afara programului? Asistentul poate răspunde în continuare peste noapte, iar dacă un client așteaptă prea mult după ce a cerut un om, sau nimeni nu mai scrie în chat, conversația revine la asistent după timpul ales de dumneavoastră. Dacă preferați ca butonul de chat să apară doar în orele de lucru, setați programul chatului.',
          },
        ],
      },
      {
        id: 'actiuni',
        h2: 'Un asistent care face lucruri, nu doar răspunde',
        blocks: [
          {
            p: 'Multe întrebări cer date care nu stau pe site: „unde e comanda mea?”, „mai aveți locuri joi?”, „cât costă transportul pentru 3 paleți?”. Pentru ele, asistentul are <strong>acțiuni</strong>: apeluri către sistemele dumneavoastră, pe care le folosește singur când conversația o cere.',
          },
          {
            p: 'O acțiune se creează lipind o comandă cURL (pe care o are orice programator sau documentația sistemului dumneavoastră) sau importând un flux n8n. Cheile de acces se păstrează ca secrete, nu în textul acțiunii, iar înainte de a porni acțiunea o încercați în panoul de test. Fiecare acțiune are un comutator, deci o puteți opri fără s-o ștergeți.',
          },
          fig('assistant-actions', 1600, 823, 'Pagina Actions a unui asistent: patru acțiuni, trei pornite, cu butoanele Test, Connect n8n și From a cURL command', 'Acțiunile asistentului: urmărirea unei comenzi, o ofertă, o programare.'),
          {
            p: 'Prin n8n, gestionat de Fineguide sau propriul dumneavoastră n8n, asistentul ajunge la sute de servicii: tabele Google, sisteme de rezervări, magazinul online, programul de contabilitate. Despre cum se leagă AI-ul de restul firmei, citiți pagina despre <a href="/ro/automations/" ' + L + '>automatizări</a>.',
          },
        ],
      },
      {
        id: 'personalitate',
        h2: 'Tonul, numele și felul în care vorbește',
        blocks: [
          {
            p: 'Clienții simt imediat dacă vorbesc cu un robot rigid. Pe pagina de <strong>personalitate</strong> îi dați asistentului un nume și o fotografie, rolul (vânzări, suport, recepție), mesajul de bun venit și felul în care vorbește: prietenos sau formal, cât de convingător e, cât de lungi sunt răspunsurile și dacă pune întrebări de clarificare. Instrucțiunile proprii adaugă regulile casei: „nu promite termene de livrare”, „la întrebări despre prețuri mari, propune un apel”.',
          },
          fig('assistant-persona', 1600, 1778, 'Pagina Persona: numele Mia, rolul Customer Support, mesajul de bun venit, stilul de vorbire și instrucțiunile proprii', 'Personalitatea asistentului: nume, rol, ton și instrucțiuni.'),
          {
            p: 'Aspectul chatului se potrivește cu site-ul: patru stiluri de chat, culoarea brandului, temă luminoasă sau întunecată, avatarul dumneavoastră și un buton de chat cu poziția și mesajul teaser alese de dumneavoastră.',
          },
        ],
      },
      {
        id: 'canale',
        h2: 'Același asistent pe WhatsApp, Telegram, Instagram și Messenger',
        blocks: [
          {
            p: 'Chatul de pe site e de obicei doar începutul. În Moldova și în România, o mare parte din clienți scriu direct în aplicațiile de mesagerie. Asistentul pe care l-ați învățat pentru site poate răspunde, cu aceleași cunoștințe și aceleași reguli, și pe WhatsApp Business, Telegram (ca bot sau de pe un cont de utilizator), Instagram (mesaje directe și comentarii) și Facebook (Messenger și comentarii la postări).',
          },
          {
            p: 'Toate conversațiile ajung în aceleași <strong>Mesaje</strong>, marcate cu canalul lor, iar contactul din CRM păstrează identitatea de pe fiecare canal. Dacă un client a scris întâi pe site și apoi pe Instagram, echipa vede un singur om, nu doi.',
          },
          fig('messages-handover-instagram', 1600, 1245, 'Mesaje: o conversație de pe Instagram predată unei colege și un chat de pe Facebook în așteptare', 'Chaturile de pe toate canalele, într-o singură listă.'),
          {
            p: 'Mai multe despre fiecare canal: <a href="/ro/whatsapp-ai-chatbot/" ' + L + '>WhatsApp</a>, <a href="/ro/telegram-ai-bot/" ' + L + '>Telegram</a>, <a href="/ro/instagram-ai-chatbot/" ' + L + '>Instagram</a>, <a href="/ro/messenger-ai-chatbot/" ' + L + '>Messenger</a> și <a href="/ro/omnichannel-chatbot/" ' + L + '>toate canalele împreună</a>.',
          },
        ],
      },
      {
        id: 'instalare',
        h2: 'Cum îl puneți pe site: cod, link sau iframe',
        blocks: [
          {
            p: 'Instalarea nu cere programator. Aveți trei variante, toate cu același asistent și aceleași setări:',
          },
          {
            ul: [
              '<strong>Butonul de chat pe fiecare pagină</strong>: copiați două rânduri de cod și le lipiți înainte de eticheta de închidere a corpului paginii sau în antet. Merge pe orice site sau constructor de site-uri care permite adăugarea unui script: WordPress, Tilda, un magazin pe OpenCart sau un site scris de la zero.',
              '<strong>Chatul pe o pagină separată</strong>, deschis printr-un link: îl puneți într-un email, pe un buton, într-o postare sau îl tipăriți ca un cod QR pe vitrină, pe meniu sau pe factură.',
              '<strong>Chatul în interiorul unei pagini</strong>, printr-un iframe cu lățimea și înălțimea alese, de exemplu pe o pagină de contact sau de ajutor.',
            ],
          },
          {
            p: 'Cu vocea pornită, chatul are un buton de apel: vizitatorul vorbește cu asistentul în loc să scrie, direct din browser. Poate trimite și un mesaj vocal, fotografii, capturi de ecran sau fișiere, iar asistentul vede ce e în fotografie. Pentru programatori există un API JavaScript care deschide chatul, trimite o întrebare de pe un buton al dumneavoastră sau afișează un balon cu un mesaj pe o anumită pagină.',
          },
        ],
      },
      {
        id: 'analiza',
        h2: 'Ce măsurați după lansare',
        blocks: [
          {
            p: 'Un chatbot se îmbunătățește din date, nu din presupuneri. Pagina de analiză a asistentului arată două lucruri:',
          },
          {
            ul: [
              '<strong>Drumul vizitatorului spre chat</strong>: de câte ori a apărut butonul, de câte ori s-a arătat mesajul teaser, de câte ori s-a deschis chatul și câți au scris primul mesaj. Dacă mulți deschid și puțini scriu, problema e mesajul de bun venit sau întrebările sugerate.',
              '<strong>Calitatea conversațiilor</strong>: scorul mediu, satisfacția, sentimentul, intențiile clienților (ce vor de fapt) și sugestii de îmbunătățire. Conversațiile slabe vă arată exact ce informație lipsește din surse.',
            ],
          },
          fig('assistant-analytics', 1600, 808, 'Pagina Analytics a unui asistent: scorul mediu pe luni, sesiunile analizate, satisfacția și sentimentul', 'Analiza conversațiilor: scor, satisfacție, sentiment.'),
          {
            p: 'Ritmul recomandat: în prima lună, o dată pe săptămână, citiți conversațiile cu scor mic și completați sursele. După aceea, o dată pe lună e suficient. Vedeți și ghidul nostru <a href="/ro/best/ai-chatbots-for-websites/" ' + L + '>despre chatboții AI pentru site</a>, care compară mai multe produse.',
          },
        ],
      },
      {
        id: 'context-utilizator',
        h2: 'Răspunsuri diferite pentru fiecare client autentificat',
        blocks: [
          {
            p: 'Dacă aveți conturi de client pe site (o platformă de cursuri, un portal pentru parteneri, un serviciu online), puteți folosi un singur asistent cu cunoștințe separate pentru fiecare utilizator. Când deschideți chatul cu un <code>context_id</code>, asistentul caută doar în contextul acelui utilizator, plus întrebările frecvente comune. Căutarea pe web nu e afectată. Contextele se creează și se actualizează prin API-ul REST: încărcați, actualizați, recitiți sau ștergeți documentele fiecăruia.',
          },
          {
            p: 'Țineți minte că <code>context_id</code> alege unde caută asistentul, nu verifică cine e vizitatorul. Folosiți identificatori greu de ghicit, deschideți chatul cu contextul doar din partea autentificată a aplicației dumneavoastră și păstrați un asistent dedicat pentru asta. Pe site-ul public, fără context, asistentul caută în toate cunoștințele lui.',
          },
        ],
      },
      {
        id: 'cum-alegi',
        h2: 'Cum alegeți un chatbot AI pentru site: 8 criterii',
        blocks: [
          {
            p: 'Toate produsele promit „AI care răspunde 24/7”. Diferențele apar în detalii. Iată ce să verificați la orice furnizor, inclusiv la noi:',
          },
          {
            table: {
              caption: 'Ce verificați înainte să alegeți',
              head: ['Criteriu', 'Ce întrebați', 'În Fineguide'],
              rows: [
                ['Sursele', 'Învață din site, documente, întrebări fixe? Se actualizează singur?', 'Site cu subpagini, recitit zilnic sau săptămânal; 8 formate de documente; întrebări fixe; Notion; căutare web controlată'],
                ['Controlul răspunsurilor', 'Pot opri răspunsurile din afara surselor?', 'Modul „doar ce a învățat”, cu răspuns fix pentru rest'],
                ['Limbi', 'Răspunde în română și în rusă în același chat?', 'Da, în limba vizitatorului; interfața în 24 de limbi'],
                ['Predarea către om', 'Cum și când preia echipa? Unde răspunde?', 'La cerere sau după regulile dumneavoastră, cu program de lucru; echipa răspunde din Mesaje'],
                ['CRM', 'Unde ajung datele clientului?', 'În CRM-ul inclus, cu conversația legată de contact'],
                ['Canale', 'Același asistent și pe WhatsApp, Telegram, Instagram?', 'Da, plus Messenger, cu un singur inbox'],
                ['Acțiuni', 'Poate verifica o comandă sau face o rezervare?', 'Acțiuni din cURL sau n8n, cu secrete și test'],
                ['Analiză', 'Văd ce întreabă clienții și unde greșește?', 'Pâlnia butonului, scor, satisfacție, sentiment, intenții'],
              ],
            },
          },
          {
            p: 'Încă o întrebare care contează în Moldova: cine îl configurează? Un chatbot construit la comandă de o agenție depinde de agenție la fiecare schimbare. Fineguide îl configurați singuri, din cont, iar dacă vreți ajutor, <a href="/ro/schedule-demo/" ' + L + '>programați un demo</a> și îl facem împreună. Pentru comparații directe, vedeți <a href="/ro/compare/jivochat/" ' + L + '>Fineguide vs JivoChat</a>, <a href="/ro/compare/tidio/" ' + L + '>vs Tidio</a> și <a href="/ro/compare/intercom/" ' + L + '>vs Intercom</a>.',
          },
        ],
      },
      {
        id: 'lansare',
        h2: 'Lansarea în 7 pași, într-o zi de lucru',
        blocks: [
          {
            ol: [
              '<strong>Creați asistentul</strong> dând adresa site-ului. Fineguide citește paginile și aveți deja un asistent care răspunde.',
              '<strong>Adăugați documentele</strong> pe care nu le aveți pe site: lista de prețuri, condițiile, fișele produselor.',
              '<strong>Scrieți 10 – 20 de răspunsuri exacte</strong> pentru întrebările sensibile și cele mai dese.',
              '<strong>Setați personalitatea</strong>: numele, tonul, mesajul de bun venit, 3 – 4 întrebări sugerate, regulile casei.',
              '<strong>Alegeți ce date cere</strong> și când predă conversația unui om, cu programul echipei.',
              '<strong>Testați în previzualizare</strong> cu ultimele 30 de întrebări reale primite de firmă, în română și în rusă.',
              '<strong>Publicați</strong>: lipiți cele două rânduri de cod pe site, apoi conectați și WhatsApp sau Instagram, dacă doriți.',
            ],
          },
          fig('get-started', 1600, 489, 'Ecranul Get started: câmpul pentru adresa site-ului și butonul Create my assistant', 'Primul pas: adresa site-ului și asistentul e creat.'),
          {
            p: 'În prima săptămână citiți zilnic conversațiile. Aproape fiecare răspuns slab înseamnă o informație care lipsește din surse; o adăugați și problema dispare pentru toți clienții următori.',
          },
        ],
      },
      {
        id: 'exemplu',
        h2: 'Exemplu: o clinică stomatologică din Chișinău',
        blocks: [
          {
            p: '<em>Un exemplu ilustrativ, cu o firmă imaginară.</em> O clinică stomatologică are doi administratori la recepție, un site cu servicii și o pagină de Instagram. Clienții întreabă mereu aceleași lucruri: cât durează un implant, dacă se poate plăti în rate, ce program are un anumit medic, ce trebuie făcut înainte de o extracție. Jumătate scriu în rusă, jumătate în română, iar multe mesaje vin seara.',
          },
          {
            p: 'Clinica creează un asistent din adresa site-ului, încarcă un PDF cu pregătirea pentru proceduri și scrie 15 răspunsuri exacte (plata, anularea programării, urgențele). Alege modul „doar ce a învățat”, cu răspunsul fix „Pentru asta vă pun în legătură cu un coleg de la recepție”, și scrie regula de predare: „clientul descrie durere puternică sau umflătură”.',
          },
          {
            ul: [
              '<strong>21:40</strong>: o pacientă întreabă în rusă dacă implantul se face într-o singură vizită. Asistentul răspunde din pagina serviciului, apoi îi cere numele și telefonul pentru o consultație. Contactul apare în CRM cu conversația atașată.',
              '<strong>08:15</strong>: un flux de lucru pornit de „informație colectată” a creat deja o sarcină pentru recepție: „sună pentru programare, consultație implant”.',
              '<strong>11:20</strong>: un pacient scrie în română că are o umflătură de ieri. Regula de predare se aplică, administratoarea primește chatul în Mesaje și îi propune o oră în aceeași zi.',
              '<strong>Vineri</strong>: în analiză, conversațiile cu scor mic arată că mulți întreabă de parcare. Clinica adaugă un răspuns exact, iar întrebarea nu mai ajunge la recepție.',
            ],
          },
          {
            p: 'Recepția nu mai răspunde de mână la întrebările de rutină, iar mesajele de seară nu se mai pierd până dimineață: fiecare are un răspuns pe loc și, unde e cazul, un nume și un telefon în CRM.',
          },
        ],
      },
      {
        id: 'greseli',
        h2: 'Greșeli care strică un chatbot bun',
        blocks: [
          {
            ul: [
              '<strong>Lansat fără surse complete.</strong> Asistentul nu poate ști ce nu i-ați dat. Primul lucru de verificat la un răspuns slab e sursa, nu modelul.',
              '<strong>Ascuns de clienți.</strong> Un chatbot care nu spune niciodată „vă pun în legătură cu un om” enervează. Lăsați întotdeauna drumul spre echipă deschis.',
              '<strong>Cere datele prea devreme.</strong> Dacă primul mesaj e „lăsați-ne numărul de telefon”, mulți închid. Lăsați asistentul să ajute întâi și să ceară datele când clientul e interesat.',
              '<strong>Mesaj de bun venit generic.</strong> „Cu ce vă pot ajuta?” convinge mai puțin decât trei întrebări sugerate concrete: „Cât costă livrarea?”, „Aveți în stoc?”, „Programul de azi”.',
              '<strong>Nimeni nu citește conversațiile.</strong> Chatul arată exact ce nu înțeleg clienții pe site. E cea mai ieftină cercetare de piață pe care o aveți.',
              '<strong>Prețuri vechi în documente.</strong> Când schimbați lista de prețuri, opriți documentul vechi și încărcați-l pe cel nou, sau recitiți site-ul.',
            ],
          },
          {
            p: 'Vreți să-l vedeți pe site-ul dumneavoastră? Creați asistentul din adresa site-ului și testați-l pe întrebările dvs., apoi alegeți planul de pe <a href="/ro/pricing/" ' + L + '>pagina de prețuri</a>. Aveți întrebări? Scrieți-ne de pe <a href="/ro/contact/" ' + L + '>pagina de contact</a>: vorbim română, rusă și engleză.',
          },
        ],
      },
    ],
  },
  ru: {
    eyebrow: 'Руководство',
    heading: 'ИИ чат-бот для сайта: полное руководство для бизнеса в Молдове',
    lead:
      'Что такое ИИ чат-бот и чем он отличается от бота на сценариях и от онлайн-консультанта, на чём он учится, как отвечает на русском и румынском, как превращает вопрос посетителя в клиента в CRM и когда передаёт разговор человеку. С настоящими экранами Fineguide, таблицей для выбора и разобранным примером.',
    contents: 'Содержание',
    shotNote: 'Настоящий экран Fineguide с демонстрационными данными.',
    sections: [
      {
        id: 'chto-eto',
        h2: 'Что такое ИИ чат-бот для сайта и чем он отличается от обычного бота',
        blocks: [
          {
            p: 'ИИ чат-бот для сайта — это окно чата в углу страницы, где ассистент на основе искусственного интеллекта читает вопрос посетителя, ищет ответ в том, что знает о вашем бизнесе, и отвечает обычными фразами — на том языке, на котором ему написали. У него нет жёсткого меню из кнопок, и он не теряется, если клиент сформулировал вопрос не так, как вы ожидали. «Сколько стоит доставка в Бельцы?» и «на север возите?» он понимает одинаково.',
          },
          {
            p: 'Под словами «чат на сайте» на рынке продают три разные вещи. Их стоит различать до того, как выбирать:',
          },
          {
            table: {
              caption: 'Три вида чата на сайте',
              head: ['', 'Бот на сценариях', 'Онлайн-консультант', 'ИИ чат-бот'],
              rows: [
                ['Кто отвечает', 'Заранее нарисованное дерево кнопок', 'Сотрудник', 'ИИ-ассистент, а человек подключается, когда нужно'],
                ['Когда отвечает', 'Всегда, но только по сценарию', 'В рабочие часы команды', 'Всегда, за несколько секунд'],
                ['Неожиданные вопросы', 'Застревает или отправляет «свяжитесь с нами»', 'Решает человек', 'Ищет ответ в ваших материалах'],
                ['Языки', 'Сколько сценариев перевели', 'На каких языках говорит команда', 'На языке, на котором пишет посетитель'],
                ['Поддержка', 'Перерисовывать сценарий после каждого изменения', 'Часы работы каждый день', 'Обновили страницу или документ — ассистент переучился'],
              ],
            },
          },
          {
            p: 'На практике лучший чат на сайте — сочетание: ИИ-ассистент первым берёт каждый разговор, отвечает на повторяющиеся вопросы и собирает данные клиента, а сотрудник подключается именно там, где нужен человек, и видит всю историю. Так устроен чат Fineguide, и дальше мы по шагам покажем, как именно.',
          },
        ],
      },
      {
        id: 'komu-nuzhen',
        h2: 'Кому нужен чат-бот на сайте',
        blocks: [
          {
            p: 'Решает не объём трафика, а повторяющиеся вопросы и время, когда они приходят. Если вы узнаёте себя хотя бы в двух пунктах ниже, ИИ чат-бот снимет с команды часть работы уже в первую неделю:',
          },
          {
            ul: [
              '<strong>Одни и те же 20 вопросов каждый день</strong>: цена, доставка, график, адрес, гарантия, нужные документы. Сотрудники набирают их вручную десятки раз.',
              '<strong>Сообщения вечером и в выходные</strong>, когда в офисе никого нет, а клиент к утру уже ушёл к конкуренту.',
              '<strong>Клиенты пишут на русском и на румынском</strong>, а не все сотрудники одинаково уверенно отвечают на обоих языках.',
              '<strong>Посетители уходят, не оставив номера</strong>, хотя прочитали три страницы и были почти готовы к заказу.',
              '<strong>Для расчёта нужны данные</strong> (площадь, дата, модель, число гостей), которые операторы выясняют по одному, в десяти сообщениях.',
              '<strong>Небольшая команда</strong>, которая не может весь день держать человека у чата.',
            ],
          },
          {
            h3: 'Где эффект заметен быстрее всего',
          },
          {
            ul: [
              '<strong>Клиники и стоматологии</strong>: услуги, подготовка к процедурам, график врачей, нужные документы; клиент оставляет имя и телефон для записи.',
              '<strong>Интернет-магазины</strong>: наличие, размеры, доставка, возврат, оплата; тот, кто спросил о конкретном товаре, становится лидом с отметкой о товаре.',
              '<strong>Недвижимость и строительство</strong>: тип объекта, бюджет, район, сроки; менеджер получает уже квалифицированную заявку.',
              '<strong>Образование и курсы</strong>: расписание, группы, уровень, запись; один и тот же вопрос на двух языках — от родителей и от учеников.',
              '<strong>Отели и туризм</strong>: номера, трансфер, заселение, что включено; вопросы приходят в любое время и из других часовых поясов.',
              '<strong>Автосервис, клининг, ремонт</strong>: какие работы, за какой срок, где; клиент описывает проблему и может приложить фото.',
            ],
          },
        ],
      },
      {
        id: 'na-chem-uchitsya',
        h2: 'На чём учится ассистент: сайт, документы, ответы и поиск в интернете',
        blocks: [
          {
            p: 'ИИ чат-бот хорош ровно настолько, насколько хороши данные, которые вы ему дали. В Fineguide всё, что знает ассистент, собрано на его странице <strong>контекста обучения</strong>, в четырёх вкладках. Сценарии писать не нужно — достаточно показать, откуда читать.',
          },
          {
            h3: 'Ваш сайт, всегда в актуальном виде',
          },
          {
            p: 'Вы указываете адрес сайта, и Fineguide читает его страницы, включая вложенные. Можно добавить несколько сайтов (например, основной сайт и справочный раздел) и выбрать, чтобы они перечитывались ежедневно или еженедельно. Поменяли цену или график на сайте — ассистент узнает об этом при следующем чтении, а сам чат трогать не нужно.',
          },
          fig('learning-context-websites', 1600, 823, 'Вкладка Websites в контексте обучения: прочитанные сайты, число страниц и время последнего чтения', 'Сайты, на которых учится ассистент, обновляются сами.'),
          {
            h3: 'Документы, которые у вас уже есть',
          },
          {
            p: 'Прайс-лист, условия доставки, правила, технические описания: загружайте файлы PDF, Word, Excel, CSV, TXT, HTML, Markdown или JSON. У каждого документа есть переключатель — старый прайс можно временно отключить, не удаляя, — и кнопка, чтобы перечитать файл после обновления. Источником знаний может быть и Notion.',
          },
          fig('learning-context-documents', 1600, 923, 'Вкладка Documents: шесть загруженных файлов, у каждого статус Ready и переключатель', 'Документы ассистента: каждый включается и выключается отдельно.'),
          {
            h3: 'Точные ответы, написанные вами',
          },
          {
            p: 'Для вопросов, где ответ должен звучать именно так и никак иначе (возврат, порядок рассмотрения жалобы, доставка в субботу), вы пишете пары «вопрос — ответ». Ассистент использует их в первую очередь и не пересказывает своими словами.',
          },
          fig('learning-context-faq', 1600, 823, 'Вкладка Questions and answers: пять точных ответов с кнопками редактирования', 'Вопросы с готовыми ответами, написанные командой.'),
          {
            h3: 'Поиск в интернете — только там, где вы разрешили',
          },
          {
            p: 'Если ответа нет ни на сайте, ни в документах, ассистент может поискать его в интернете через Google, OpenAI, Anthropic или Perplexity. Вы указываете, каким сайтам отдавать предпочтение и какими не пользоваться никогда. Нужен полный контроль — включите режим, в котором он отвечает <strong>только по изученным материалам</strong>, а на всё остальное даёт заданный вами ответ, например «сейчас подключу коллегу».',
          },
          fig('learning-context-web-search', 1600, 823, 'Вкладка Web search: поиск включён, выбран Google, заданы разрешённые и исключённые сайты', 'Поиск в интернете, ограниченный выбранными сайтами.'),
        ],
      },
      {
        id: 'bez-vydumok',
        h2: 'Как сделать, чтобы ассистент не выдумывал',
        blocks: [
          {
            p: 'Самый частый страх владельцев бизнеса: «он наговорит клиентам ерунды о моей компании». Такой риск есть у любого ИИ, которому не дали источников. Его снижают несколько настроек и час тестирования:',
          },
          {
            ol: [
              '<strong>Дайте полные источники.</strong> Если цены есть только в PDF, который вы отправляете по почте, у ассистента их нет. Всё, о чём спрашивают клиенты, должно быть на сайте или в документах.',
              '<strong>Напишите точные ответы на чувствительные темы</strong>: деньги, гарантии, сроки, жалобы.',
              '<strong>Включите режим «только по изученному»</strong>, если в вашей сфере приблизительные ответы недопустимы (медицина, право, финансы), и задайте готовый ответ на всё, что выходит за рамки его знаний.',
              '<strong>Добавьте свои инструкции</strong> на странице «Характер»: чего он никогда не обещает, когда зовёт человека, как говорит о ценах.',
              '<strong>Проверьте на реальных вопросах.</strong> Возьмите последние 30 сообщений из WhatsApp или почты и задайте их в предпросмотре. Где ответ слабый — дополните источник.',
              '<strong>Читайте разговоры в первую неделю.</strong> Аналитика показывает, какие разговоры требуют доработки, а оценки посетителей (палец вверх или вниз) подсказывают, с чего начать.',
            ],
          },
          {
            p: 'Модель ИИ выбирается для каждого ассистента: OpenAI, Anthropic Claude, Google Gemini, xAI Grok, Groq, Perplexity, OpenRouter или Ollama. Большинству компаний подходит вариант по умолчанию: качество источников влияет на ответы гораздо сильнее, чем выбор модели.',
          },
        ],
      },
      {
        id: 'russkiy-rumynskiy',
        h2: 'Русский и румынский в одном чате',
        blocks: [
          {
            p: 'В Молдове один и тот же клиент может начать по-русски и продолжить по-румынски, а в тот же день вам пишут и туристы на английском. Ассистент Fineguide отвечает на языке, на котором ему написали: не нужно отдельного ассистента под каждый язык и не нужно переводить документы. Даже если прайс-лист есть только на румынском, клиент, который спрашивает по-русски, получит правильный ответ на русском.',
          },
          {
            p: 'Интерфейс чата — кнопки, поле ввода и системные сообщения — доступен на 24 языках, среди них русский, румынский, украинский, английский, французский и немецкий. Приветствие и подсказки-вопросы пишете вы, а посетитель может писать как угодно: с ошибками, транслитом, смешивая языки.',
          },
          {
            p: 'Практический совет: точные ответы пишите на том языке, на котором приходит больше всего вопросов, а самые чувствительные, например условия оплаты, — на обоих языках. Тогда юридически важная формулировка останется ровно той, которую вы утвердили.',
          },
        ],
      },
      {
        id: 'lidy',
        h2: 'От вопроса до клиента в CRM',
        blocks: [
          {
            p: 'Чат, который просто отвечает, полезен. Чат, который приводит клиентов, окупает себя. Посетители сайта анонимны, пока не оставят контакты, и здесь ассистент решает многое: при включённом сборе лидов он прямо в разговоре спрашивает имя, телефон, email и выбранные вами поля (бюджет, товар, город, желаемую дату) — сразу или только когда клиент проявил интерес, как вы настроите.',
          },
          {
            p: 'Данные попадают прямо в <a href="/ru/crm/" ' + L + '>CRM Fineguide</a>: создаётся контакт, а разговор остаётся привязан к нему со всем, что было сказано. Пользовательские поля заполняются из беседы сами. Дальше могут автоматически запускаться сценарии: по событию «данные собраны» или «контакт создан из чата» сценарий создаст сделку на нужном этапе, поставит тег, создаст задачу менеджеру или передаст данные в другую систему через вебхук.',
          },
          fig('crm-contacts-list', 1600, 844, 'Список контактов в CRM с метками, например Website lead', 'Лиды из чата попадают в CRM как контакты, со своими тегами.'),
          {
            p: 'Для обращений в поддержку (неправильный заказ, жалоба) в чате есть отдельная кнопка: обращение попадает во входящие команды и автоматически становится задачей на доске по умолчанию. Между чатом и командой ничего не теряется.',
          },
          {
            h3: 'Какие данные спрашивать',
          },
          {
            p: 'Не превращайте чат в анкету. Для первого контакта обычно хватает имени и телефона: многим клиентам привычнее, когда им перезванивают или пишут в мессенджер, чем когда отвечают по почте. Добавьте одно-два поля, без которых менеджер не сможет сделать следующий шаг: для клиники — услугу, для магазина — товар, для недвижимости — бюджет и район. Всё остальное менеджер уточнит сам, а ассистент уже передаст ему разговор целиком, так что клиенту не придётся повторять свою историю.',
          },
        ],
      },
      {
        id: 'peredacha',
        h2: 'Когда в разговор вступает человек',
        blocks: [
          {
            p: 'Хороший чат-бот знает, когда остановиться. На странице <strong>передачи оператору</strong> вы задаёте, когда ассистент передаёт разговор: всегда, когда посетитель просит человека, и в ситуациях, которые вы описываете своими словами, например «клиент просит скидку», «заказ больше 10 единиц», «клиент недоволен после двух ответов». Посетитель видит, что подключается оператор, а ассистент замолкает.',
          },
          fig('assistant-human-handoff', 1600, 1112, 'Страница Human Handoff: когда ассистент передаёт разговор, сообщение для посетителя и когда ассистент отвечает снова', 'Правила передачи человеку, написанные вашими словами.'),
          {
            p: 'Сотрудники отвечают из раздела <strong>Сообщения</strong>, в том же окне чата, которое у клиента уже открыто. Они видят всё, что сказал ассистент, оставляют внутренние заметки с @упоминаниями коллег, пользуются сохранёнными ответами, а если двое начинают отвечать одному клиенту, приложение их предупреждает. Разговоры распределяются по отделам и ответственным, с рабочим графиком каждого.',
          },
          fig('messages-handover-website', 1600, 1411, 'Чат с сайта, переданный ассистентом сотруднице, с её ответами и внутренней заметкой', 'Сотрудница берёт чат со всей историей, а ассистент замолкает.'),
          {
            p: 'А в нерабочее время? Ассистент может отвечать и ночью, а если клиент слишком долго ждёт после просьбы позвать человека или в чате никто не пишет, разговор возвращается к ассистенту через заданное вами время. Если хотите, чтобы кнопка чата была видна только в рабочие часы, задайте график чата.',
          },
        ],
      },
      {
        id: 'deystviya',
        h2: 'Ассистент, который не только отвечает, но и делает',
        blocks: [
          {
            p: 'Многие вопросы требуют данных, которых нет на сайте: «где мой заказ?», «есть места на четверг?», «сколько стоит перевозка трёх паллет?». Для них у ассистента есть <strong>действия</strong> — запросы к вашим системам, которые он сам выполняет, когда этого требует разговор.',
          },
          {
            p: 'Действие создаётся из команды cURL (она есть у любого программиста или в документации вашей системы) или импортом процесса n8n. Ключи доступа хранятся как секреты, а не в тексте действия, и перед включением действие можно проверить в тестовой панели. У каждого действия есть переключатель, его можно выключить, не удаляя.',
          },
          fig('assistant-actions', 1600, 823, 'Страница Actions ассистента: четыре действия, три включены, кнопки Test, Connect n8n и From a cURL command', 'Действия ассистента: отследить заказ, рассчитать стоимость, записать клиента.'),
          {
            p: 'Через n8n — управляемый Fineguide или ваш собственный — ассистент дотягивается до сотен сервисов: Google-таблиц, систем бронирования, интернет-магазина, учётной программы. Как ИИ связывается с остальными процессами компании, читайте на странице об <a href="/ru/automations/" ' + L + '>автоматизациях</a>.',
          },
        ],
      },
      {
        id: 'lichnost',
        h2: 'Тон, имя и манера общения',
        blocks: [
          {
            p: 'Клиент сразу чувствует, когда говорит с деревянным роботом. На странице <strong>личности</strong> вы даёте ассистенту имя и фото, роль (продажи, поддержка, ресепшн), приветствие и манеру речи: дружелюбную или официальную, насколько он настойчив, насколько длинные у него ответы и задаёт ли он уточняющие вопросы. Собственные инструкции добавляют правила компании: «не обещай сроки доставки», «при вопросах о крупных суммах предлагай звонок».',
          },
          fig('assistant-persona', 1600, 1778, 'Страница Persona: имя Mia, роль Customer Support, приветствие, манера речи и собственные инструкции', 'Характер ассистента: имя, роль, тон и инструкции.'),
          {
            p: 'Внешний вид чата подстраивается под сайт: четыре стиля чата, фирменный цвет, светлая или тёмная тема, ваш аватар и кнопка чата с выбранным положением и приветственной подсказкой.',
          },
        ],
      },
      {
        id: 'kanaly',
        h2: 'Тот же ассистент в WhatsApp, Telegram, Instagram и Messenger',
        blocks: [
          {
            p: 'Чат на сайте обычно только начало. В Молдове многие клиенты пишут сразу в мессенджеры. Ассистент, которого вы обучили для сайта, может отвечать с теми же знаниями и правилами и в WhatsApp Business, Telegram (как бот или с пользовательского аккаунта), Instagram (директ и комментарии) и Facebook (Messenger и комментарии к публикациям).',
          },
          {
            p: 'Все разговоры попадают в одни и те же <strong>Сообщения</strong> с отметкой канала, а контакт в CRM хранит данные клиента из каждого канала. Если клиент сначала написал на сайте, а потом в Instagram, команда видит одного человека, а не двух.',
          },
          fig('messages-handover-instagram', 1600, 1245, 'Сообщения: разговор из Instagram передан сотруднице, а чат из Facebook ждёт в списке', 'Чаты из всех каналов в одном списке.'),
          {
            p: 'Подробнее о каждом канале: <a href="/ru/whatsapp-ai-chatbot/" ' + L + '>WhatsApp</a>, <a href="/ru/telegram-ai-bot/" ' + L + '>Telegram</a>, <a href="/ru/instagram-ai-chatbot/" ' + L + '>Instagram</a>, <a href="/ru/messenger-ai-chatbot/" ' + L + '>Messenger</a> и <a href="/ru/omnichannel-chatbot/" ' + L + '>все каналы вместе</a>.',
          },
        ],
      },
      {
        id: 'ustanovka',
        h2: 'Как поставить чат на сайт: код, ссылка или iframe',
        blocks: [
          {
            p: 'Для установки программист не нужен. Есть три варианта, и во всех — один и тот же ассистент с теми же настройками:',
          },
          {
            ul: [
              '<strong>Кнопка чата на каждой странице</strong>: копируете две строки кода и вставляете их перед закрывающим тегом body или в head. Работает на любом сайте и в любом конструкторе, где можно добавить скрипт: WordPress, Tilda, магазин на OpenCart или сайт, написанный с нуля.',
              '<strong>Чат на отдельной странице</strong> по ссылке: её можно вставить в письмо, на кнопку, в публикацию или напечатать как QR-код на витрине, в меню или в счёте.',
              '<strong>Чат внутри страницы</strong> через iframe с нужной шириной и высотой — например, на странице контактов или помощи.',
            ],
          },
          {
            p: 'Если включён голос, в чате появляется кнопка звонка: посетитель говорит с ассистентом вместо того, чтобы печатать, прямо из браузера. Он может отправить и голосовое сообщение, фото, скриншот или файл, а ассистент видит, что на фото. Для разработчиков есть JavaScript API, который открывает чат, отправляет вопрос с вашей собственной кнопки или показывает всплывающее сообщение на нужной странице.',
          },
        ],
      },
      {
        id: 'analitika',
        h2: 'Что измерять после запуска',
        blocks: [
          {
            p: 'Чат-бот становится лучше благодаря данным, а не догадкам. Страница аналитики ассистента показывает две вещи:',
          },
          {
            ul: [
              '<strong>Путь посетителя к чату</strong>: сколько раз показана кнопка, сколько раз показан тизер, сколько раз открыт чат и сколько человек написали первое сообщение. Если открывают многие, а пишут единицы, дело в приветствии или в подсказках-вопросах.',
              '<strong>Качество разговоров</strong>: средняя оценка, удовлетворённость, тональность, намерения клиентов (чего они на самом деле хотят) и подсказки по улучшению. Слабые разговоры показывают, какой именно информации не хватает в источниках.',
            ],
          },
          fig('assistant-analytics', 1600, 808, 'Страница Analytics ассистента: средняя оценка по месяцам, проанализированные сессии, удовлетворённость и тональность', 'Аналитика разговоров: оценка, удовлетворённость, тональность.'),
          {
            p: 'Рекомендуемый ритм: в первый месяц раз в неделю читайте разговоры с низкой оценкой и дополняйте источники, потом достаточно раза в месяц. Смотрите также наш обзор <a href="/ru/best/ai-chatbots-for-websites/" ' + L + '>ИИ чат-ботов для сайта</a>, где сравниваются несколько продуктов.',
          },
        ],
      },
      {
        id: 'kontekst-polzovatelya',
        h2: 'Разные ответы для каждого авторизованного клиента',
        blocks: [
          {
            p: 'Если у вас на сайте есть личный кабинет (платформа курсов, портал для партнёров, онлайн-сервис), можно использовать одного ассистента с отдельными знаниями для каждого пользователя. Когда чат открывается с <code>context_id</code>, ассистент ищет только в контексте этого пользователя плюс в общих вопросах и ответах. Поиск в интернете от этого не зависит. Контексты создаются и обновляются через REST API: для каждого можно загружать, обновлять, перечитывать и удалять документы.',
          },
          {
            p: 'Помните: <code>context_id</code> выбирает, где искать, но не проверяет, кто посетитель. Используйте идентификаторы, которые трудно угадать, открывайте чат с контекстом только из той части приложения, куда пользователь уже вошёл, и держите для этого отдельного ассистента. На публичном сайте без контекста ассистент ищет по всем своим знаниям.',
          },
        ],
      },
      {
        id: 'kak-vybrat',
        h2: 'Как выбрать ИИ чат-бот для сайта: 8 критериев',
        blocks: [
          {
            p: 'Все продукты обещают «ИИ, который отвечает 24/7». Разница — в деталях. Вот что стоит проверить у любого поставщика, включая нас:',
          },
          {
            table: {
              caption: 'Что проверить перед выбором',
              head: ['Критерий', 'Что спросить', 'В Fineguide'],
              rows: [
                ['Источники', 'Учится на сайте, документах, готовых ответах? Обновляется сам?', 'Сайт с вложенными страницами, перечитывается ежедневно или еженедельно; 8 форматов документов; готовые ответы; Notion; контролируемый поиск в интернете'],
                ['Контроль ответов', 'Можно запретить отвечать вне источников?', 'Режим «только по изученному» с готовым ответом на остальное'],
                ['Языки', 'Отвечает на русском и румынском в одном чате?', 'Да, на языке посетителя; интерфейс на 24 языках'],
                ['Передача человеку', 'Как и когда подключается команда? Где она отвечает?', 'По просьбе или по вашим правилам, с рабочим графиком; команда отвечает из Сообщений'],
                ['CRM', 'Куда попадают данные клиента?', 'Во встроенную CRM, разговор привязан к контакту'],
                ['Каналы', 'Тот же ассистент в WhatsApp, Telegram, Instagram?', 'Да, плюс Messenger, с общими входящими'],
                ['Действия', 'Может проверить заказ или записать клиента?', 'Действия из cURL или n8n, с секретами и тестом'],
                ['Аналитика', 'Видно, о чём спрашивают и где ошибается?', 'Воронка кнопки чата, оценка, удовлетворённость, тональность, намерения'],
              ],
            },
          },
          {
            p: 'И ещё один вопрос, важный для Молдовы: кто будет настраивать? Чат-бот, сделанный агентством на заказ, зависит от агентства при каждом изменении. Fineguide вы настраиваете сами, из своего аккаунта, а если нужна помощь — <a href="/ru/schedule-demo/" ' + L + '>запишитесь на демо</a>, и настроим вместе. Прямые сравнения: <a href="/ru/compare/jivochat/" ' + L + '>Fineguide и JivoChat</a>, <a href="/ru/compare/tidio/" ' + L + '>Tidio</a>, <a href="/ru/compare/intercom/" ' + L + '>Intercom</a>.',
          },
        ],
      },
      {
        id: 'zapusk',
        h2: 'Запуск за 7 шагов, за один рабочий день',
        blocks: [
          {
            ol: [
              '<strong>Создайте ассистента</strong>, указав адрес сайта. Fineguide прочитает страницы, и у вас уже будет ассистент, который отвечает.',
              '<strong>Добавьте документы</strong>, которых нет на сайте: прайс, условия, описания товаров.',
              '<strong>Напишите 10–20 точных ответов</strong> на самые частые и самые чувствительные вопросы.',
              '<strong>Настройте личность</strong>: имя, тон, приветствие, 3–4 подсказки-вопроса, правила компании.',
              '<strong>Выберите, какие данные он спрашивает</strong> и когда передаёт разговор человеку, с учётом графика команды.',
              '<strong>Проверьте в предпросмотре</strong> на последних 30 реальных вопросах, на русском и на румынском.',
              '<strong>Опубликуйте</strong>: вставьте две строки кода на сайт, а затем, если хотите, подключите WhatsApp или Instagram.',
            ],
          },
          fig('get-started', 1600, 489, 'Экран Get started: поле для адреса сайта и кнопка Create my assistant', 'Первый шаг: адрес сайта — и ассистент создан.'),
          {
            p: 'В первую неделю читайте разговоры каждый день. Почти каждый слабый ответ — это информация, которой нет в источниках: добавьте её, и проблема исчезнет для всех следующих клиентов.',
          },
        ],
      },
      {
        id: 'primer',
        h2: 'Пример: стоматологическая клиника в Кишинёве',
        blocks: [
          {
            p: '<em>Пример условный, компания вымышленная.</em> В стоматологической клинике два администратора на ресепшене, сайт с услугами и страница в Instagram. Клиенты всё время спрашивают одно и то же: сколько длится имплантация, можно ли платить частями, какой график у конкретного врача, что нужно сделать перед удалением зуба. Половина пишет по-русски, половина по-румынски, и многие сообщения приходят вечером.',
          },
          {
            p: 'Клиника создаёт ассистента по адресу сайта, загружает PDF с подготовкой к процедурам и пишет 15 точных ответов (оплата, отмена записи, срочные случаи). Включает режим «только по изученному» с готовым ответом «Тут лучше поможет администратор, сейчас подключу» и пишет правило передачи: «клиент описывает сильную боль или отёк».',
          },
          {
            ul: [
              '<strong>21:40</strong>: пациентка спрашивает по-русски, делается ли имплант за один визит. Ассистент отвечает по странице услуги и просит имя и телефон для консультации. Контакт появляется в CRM вместе с разговором.',
              '<strong>08:15</strong>: сценарий, запущенный событием «данные собраны», уже создал задачу для ресепшена: «позвонить и записать на консультацию по имплантации».',
              '<strong>11:20</strong>: пациент пишет по-румынски, что со вчерашнего дня у него отёк. Срабатывает правило передачи, администратор получает чат в Сообщениях и предлагает время в тот же день.',
              '<strong>Пятница</strong>: в аналитике разговоры с низкой оценкой показывают, что многие спрашивают о парковке. Клиника добавляет точный ответ, и этот вопрос больше не доходит до ресепшена.',
            ],
          },
          {
            p: 'Ресепшен больше не отвечает вручную на рутинные вопросы, а вечерние сообщения не теряются до утра: каждое получает ответ сразу и, где нужно, имя и телефон в CRM.',
          },
        ],
      },
      {
        id: 'oshibki',
        h2: 'Ошибки, которые портят хороший чат-бот',
        blocks: [
          {
            ul: [
              '<strong>Запуск без полных источников.</strong> Ассистент не может знать того, чего вы ему не дали. При слабом ответе первым делом проверяйте источник, а не модель.',
              '<strong>Человека не дозваться.</strong> Чат-бот, который никогда не говорит «сейчас подключу коллегу», раздражает. Всегда оставляйте дорогу к команде открытой.',
              '<strong>Контакты спрашивают слишком рано.</strong> Если первое сообщение — «оставьте номер телефона», многие закрывают чат. Пусть ассистент сначала поможет, а данные попросит, когда клиент заинтересуется.',
              '<strong>Безликое приветствие.</strong> «Чем могу помочь?» работает хуже, чем три конкретные подсказки: «Сколько стоит доставка?», «Есть в наличии?», «График на сегодня».',
              '<strong>Разговоры никто не читает.</strong> Чат точно показывает, чего клиенты не понимают на сайте. Это самое дешёвое исследование рынка, которое у вас есть.',
              '<strong>Старые цены в документах.</strong> Обновили прайс — отключите старый документ и загрузите новый или перечитайте сайт.',
            ],
          },
          {
            p: 'Хотите увидеть его на своём сайте? Создайте ассистента по адресу сайта, проверьте его на своих вопросах, а тариф выберите на <a href="/ru/pricing/" ' + L + '>странице цен</a>. Есть вопросы? Напишите нам со <a href="/ru/contact/" ' + L + '>страницы контактов</a>: говорим на русском, румынском и английском.',
          },
        ],
      },
    ],
  },
};
