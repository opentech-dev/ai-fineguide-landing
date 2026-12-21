/**
 * The voice AI guide under /ro/voice-ai/ and /ru/voice-ai/ (src/components/LocalGuide.astro), for "agent vocal AI",
 * "telefonie AI", "голосовой робот", "ИИ-телефония", "ИИ отвечает на звонки" (Moldova program, 2026-12-12).
 *
 * Facts and where they come from:
 * - Inbound calls: your own numbers over a standard SIP account; each number answered by the assistant you choose
 *   (Telephony → Number Routing); greeting a caller by first name when the number is in the CRM; outside business
 *   hours ring on / forward to another number / a message that takes a callback request; a caller who asks for a person
 *   is transferred to the call-center number (optionally only in its hours), else a callback task lands in the CRM
 *   with the number and a short note; one real-time voice engine; a chosen voice or only its gender, previewed; 14 call
 *   languages; the caller can talk over the assistant; the knowledge base, web search and custom actions of the chat
 *   work on the phone; every call saved as a transcript in the conversation history; billed per minute from pick-up,
 *   a call starts only if the balance covers the first minute: src/i18n/{ro,ru}.ts voiceAiPage (checked against the
 *   voice bridge and the API; the do-not-claim list is enforced by scripts/verify-claims.mjs) and
 *   src/data/product-faq.ts 'voice-ai'.
 * - Booking in the customer's own system is confirmed for chat only; on calls the assistant leaves a callback task:
 *   ~/.local/share/fg-launch/pseo/SPEC.md "Corrected facts" (2026-12-10).
 * - Outbound campaigns: 3 kinds (outreach, survey, promotion), segments, CSV import, schedules on the campaign's own
 *   time zone with calling hours, retries on no answer / busy, test calls, reports (features.md "Call center and
 *   telecom"); merge fields like {{firstName}} and custom fields, a contact missing a field is still called
 *   (ai-backoffice-api src/modules/campaigns/campaign-merge.util.ts); survey consent question
 *   (campaign-survey-consent.ts); promotion outcome accepted / declined / callback with a funnel and the caller's
 *   sentiment (campaign-promotion.util.ts); outcome breakdown and contact statuses: screens campaign-report-full,
 *   campaign-outcome-chart, campaign-survey-answers (marketing assistant media/screens README).
 * - Knowledge shared with the chat assistant (documents, websites, Q&A, web search): features.md "Knowledge".
 * - Screenshots: real app screens with invented demo data (marketing assistant's media/screens, README).
 * Not claimed (scripts/verify-claims.mjs, features.md): named phone systems, call recordings, post-call write-ups,
 * voicemail detection, warm or attended transfer, click-to-call, noise or echo handling, voice cloning, routing by
 * intent or to teams, AI calls scored by Voice QA, Moldovan carriers as integrations, prices or per-minute rates.
 */
import type { LocalGuide } from './types';

const fig = (img: string, w: number, h: number, alt: string, caption: string, widths: [number, number] = [800, 1600]) => ({
  fig: { img, widths, w, h, alt, caption },
});

const a = (href: string, text: string) =>
  `<a href="${href}" class="underline underline-offset-4 hover:text-[var(--color-primary)]">${text}</a>`;

export const VOICE_GUIDE: Record<'ro' | 'ru', LocalGuide> = {
  ro: {
    eyebrow: 'Ghid',
    heading: 'Agent vocal AI pentru firme din Moldova și România: ghidul complet',
    lead:
      'Ce este un agent vocal AI, prin ce diferă de un meniu IVR și de o recepționeră, cine are nevoie de el, cum îl puneți pe numerele dumneavoastră și cum sunați o listă întreagă de clienți. Cu ecrane reale din Fineguide și un exemplu lucrat pas cu pas.',
    contents: 'Cuprins',
    shotNote: 'Ecran real din Fineguide, cu date demonstrative.',
    sections: [
      {
        id: 'ce-este',
        h2: 'Ce este un agent vocal AI, pe scurt',
        blocks: [
          {
            p: 'Un agent vocal AI este un asistent care vorbește la telefon. Răspunde la apeluri, înțelege ce spune omul de la celălalt capăt, caută răspunsul în ce l-ați învățat și îl spune cu voce, în timp real, fără pauzele lungi ale unui robot clasic. Poate și să sune el: o listă de clienți, un sondaj, o ofertă.',
          },
          {
            p: 'Diferența față de un robot cu „apăsați tasta 1” e simplă: clientul vorbește normal. Spune „aș vrea să știu dacă aveți ulei pentru o Dacia Logan din 2015 și cât durează schimbul” și primește un răspuns, nu un meniu. Dacă începe în română și trece pe rusă, agentul îl urmează.',
          },
          {
            p: 'În Fineguide, agentul vocal nu e un produs separat. Este <strong>același asistent AI</strong> pe care îl folosiți deja în chatul de pe site, pe WhatsApp sau pe Telegram, pus pe numerele dumneavoastră de telefon. Știe aceleași lucruri, respectă aceleași instrucțiuni și scrie în același CRM. De aceea îl configurați o singură dată.',
          },
          {
            p: 'Pe scurt, un agent vocal AI face trei lucruri: <strong>răspunde</strong> la apelurile primite, la orice oră; <strong>preia</strong> ce vrea clientul și lasă echipei o sarcină clară; <strong>sună</strong> listele de clienți pe care nu aveți timp să le sunați de mână.',
          },
        ],
      },
      {
        id: 'ivr-om-ai',
        h2: 'Meniu IVR, recepționeră sau agent vocal AI: ce alegeți pentru ce apel',
        blocks: [
          {
            p: 'Nu orice apel are nevoie de AI și nu orice apel trebuie să ajungă la un om. Cele mai multe firme folosesc o combinație. Tabelul de mai jos arată unde e bună fiecare variantă.',
          },
          {
            table: {
              caption: 'Trei feluri de a răspunde la telefon, comparate pe aceleași criterii',
              head: ['', 'Meniu IVR', 'Recepționeră / operator', 'Agent vocal AI'],
              rows: [
                ['Cum vorbește clientul', 'Apasă taste sau spune cuvinte fixe', 'Vorbește liber', 'Vorbește liber, în limba lui'],
                ['Când răspunde', 'Mereu, dar doar cu meniul', 'În programul de lucru', 'Mereu, inclusiv noaptea și în weekend'],
                ['Câte apeluri deodată', 'Multe', 'Unul pe om', 'Mai multe apeluri deodată'],
                ['Întrebări noi', 'Nu le înțelege', 'Le rezolvă', 'Le rezolvă din ce l-ați învățat sau trimite la un om'],
                ['Română și rusă', 'Două meniuri separate', 'Depinde de om', 'Trece singur în limba clientului'],
                ['Ce rămâne după apel', 'Nimic sau un cod de tastă', 'Ce notează omul', 'Transcrierea în istoric și sarcini în CRM'],
                ['Cazuri delicate, negocieri', 'Nu', 'Da, cel mai bine', 'Le predă unui om'],
              ],
            },
          },
          {
            p: 'Regula practică: lăsați agentul AI pe întrebările care se repetă (program, prețuri, adresă, starea unei comenzi, o programare) și pe orele în care nu răspunde nimeni. Lăsați oamenii pe ce cere judecată: o reclamație, o negociere, un client nervos. Un agent bun știe să recunoască momentul și să dea apelul mai departe.',
          },
        ],
      },
      {
        id: 'cine-are-nevoie',
        h2: 'Cine are nevoie de un agent vocal AI',
        blocks: [
          {
            p: 'Semnul cel mai clar: telefonul sună când nu are cine să răspundă. Un apel pierdut seara sau sâmbăta e, de cele mai multe ori, un client care sună la concurent. Iată unde ajută cel mai mult:',
          },
          {
            ul: [
              `<strong>Clinici și cabinete stomatologice.</strong> Pacienții sună pentru program, prețuri orientative, pregătirea pentru analize, adresă. Agentul răspunde, iar cine vrea o programare lasă o cerere de revenire, care ajunge la recepție ca sarcină. Vedeți și ${a('/ro/industries/clinics/', 'soluția pentru clinici')}.`,
              '<strong>Service-uri auto și vulcanizări.</strong> „Aveți loc mâine?”, „Cât costă schimbul de plăcuțe?”, „Ce program aveți sâmbătă?”. Întrebări scurte, multe, la ore de vârf, exact când mecanicii au mâinile ocupate.',
              `<strong>Agenții imobiliare.</strong> Un anunț bun aduce zeci de apeluri în prima zi. Agentul spune detaliile obiectului, întreabă ce caută omul și lasă agentului imobiliar o listă de oameni de sunat înapoi. Detalii la ${a('/ro/industries/real-estate/', 'soluția pentru imobiliare')}.`,
              '<strong>Livrări și magazine online.</strong> „Unde e coletul meu?” e cea mai frecventă întrebare. Prin acțiunile pe care le configurați, asistentul poate verifica starea comenzii în sistemul dumneavoastră, la telefon ca și în chat.',
              `<strong>Hoteluri și pensiuni.</strong> Oaspeții sună din alte țări, la ore târzii, în engleză, rusă sau română. Agentul răspunde în limba lor. Vedeți ${a('/ro/industries/hotels-travel/', 'soluția pentru hoteluri')}.`,
              `<strong>Școli private, cursuri, grădinițe.</strong> În perioada înscrierilor telefonul nu se oprește. Agentul explică programul, condițiile și pașii de înscriere, iar părinții care vor o întâlnire primesc un apel înapoi. Mai multe la ${a('/ro/industries/education/', 'soluția pentru educație')}.`,
              `<strong>Call center-e.</strong> Agentul preia primul nivel, iar operatorii rămân pe cazurile grele. Pentru întreaga imagine vedeți ${a('/ro/ai-call-center/', 'pagina despre call center')}.`,
            ],
          },
        ],
      },
      {
        id: 'apeluri-primite',
        h2: 'Cum răspunde agentul la apelurile primite, 24 din 24',
        blocks: [
          {
            p: 'Un apel primit trece prin câțiva pași, pe care îi setați o singură dată:',
          },
          {
            ol: [
              '<strong>Numărul ajunge la asistentul ales.</strong> În <em>Telefonie → Rutarea numerelor</em> vedeți toate numerele conectate și alegeți, pentru fiecare, asistentul care răspunde. Un număr pentru vânzări poate avea un asistent, iar unul pentru suport, altul.',
              '<strong>Clientul e salutat.</strong> Dacă activați salutul pe nume și numărul apelantului e salvat în contactele din CRM, asistentul îl salută pe prenume.',
              '<strong>Conversația.</strong> Clientul vorbește liber. Asistentul răspunde din documentele, paginile de site și răspunsurile exacte pe care i le-ați dat, poate căuta pe web dacă i-ați permis și poate rula acțiunile dumneavoastră (de exemplu, verificarea unei comenzi). Așteaptă rezultatul real înainte să răspundă, deci nu inventează o stare a comenzii.',
              '<strong>Clientul poate întrerupe.</strong> Dacă vorbește peste asistent, acesta se oprește și ascultă, ca un om.',
              '<strong>Un om, când se cere.</strong> Cine vrea să vorbească cu o persoană este transferat la numărul call center-ului dumneavoastră, dacă doriți doar în programul acestuia. În afara lui, cererea rămâne în CRM ca sarcină de revenire, cu numărul clientului și o notă scurtă despre ce a vrut.',
              '<strong>După apel.</strong> Convorbirea se salvează ca transcriere în istoricul conversațiilor, alături de chaturi, iar cererile de revenire stau pe tabla de sarcini.',
            ],
          },
          fig('number-routing', 1600, 667, 'Pagina Rutarea numerelor din Fineguide: patru numere, trei rutate către asistenți și unul nerutat', 'Fiecare număr răspunde cu asistentul pe care l-ați ales.'),
          { h3: 'Ce se întâmplă în afara programului' },
          {
            p: 'Alegeți una din trei variante: apelul sună mai departe ca până acum, se redirecționează către alt număr (de exemplu, telefonul de serviciu al managerului) sau asistentul răspunde cu un mesaj și preia o cerere de revenire. Mulți aleg să lase agentul să răspundă tot timpul: noaptea nu e nimeni la birou, dar întrebările despre program, adresă și servicii primesc oricum răspuns.',
          },
          { h3: 'Programări și cereri de revenire' },
          {
            p: 'În chat, asistentul poate face o programare direct în sistemul dumneavoastră, prin acțiunile configurate. La telefon, pentru o programare lasă echipei o sarcină de revenire cu ce a cerut clientul: ziua dorită, serviciul, numărul. Recepția sună înapoi și confirmă. Pentru o clinică sau un service, asta înseamnă că niciun apel de seară nu se pierde, iar dimineața lista e gata.',
          },
          fig('crm-tasks-board', 1600, 934, 'Tabla de sarcini din CRM-ul Fineguide, cu coloanele De făcut, În lucru și Gata, cu prioritate și termen pe fiecare card', 'Cererile de revenire ajung pe tabla de sarcini, cu termen și responsabil.'),
        ],
      },
      {
        id: 'limbi-voce',
        h2: 'Română, rusă și încă 12 limbi, în același apel',
        blocks: [
          {
            p: 'În Moldova, un client poate începe în română și continua în rusă, iar un oaspete de hotel poate suna în engleză. Agentul vocal Fineguide vorbește <strong>14 limbi</strong>: engleză, română, rusă, spaniolă, franceză, germană, italiană, portugheză, poloneză, turcă, arabă, japoneză, coreeană și chineză. Dacă îi dați unui asistent mai multe limbi, răspunde în limba în care vorbește apelantul.',
          },
          {
            p: 'Vocea o alegeți dumneavoastră: o voce anume sau doar genul ei, masculină ori feminină. O ascultați înainte ca asistentul să intre pe linie. Fiecare apel rulează pe un singur motor vocal în timp real, care ascultă și răspunde în timp ce omul vorbește, așa că nu aveți de ales motoare sau modele.',
          },
          {
            p: 'Sfat: scrieți instrucțiunile asistentului în limba în care vorbesc cei mai mulți dintre clienții dumneavoastră și dați-i exemple de formulări locale. „Vulcanizare”, „talon”, „buletin”, „IDNO” sunt cuvinte pe care clienții din Moldova le spun firesc; un asistent care le întâlnește în documentele dvs. le recunoaște mai ușor.',
          },
        ],
      },
      {
        id: 'ce-stie',
        h2: 'Ce știe agentul: aceeași bază de cunoștințe ca în chat',
        blocks: [
          {
            p: 'Un agent vocal e la fel de bun ca informațiile pe care le are. În Fineguide, asistentul învață din:',
          },
          {
            ul: [
              '<strong>Site-ul dumneavoastră</strong>, cu toate subpaginile, recitit automat zilnic sau săptămânal, ca prețurile și programul să fie la zi.',
              '<strong>Documente</strong>: PDF, Word, Excel, CSV, TXT, HTML, Markdown, JSON. Lista de prețuri, condițiile de livrare, regulamentul, fișele produselor.',
              '<strong>Răspunsuri exacte</strong> pe care le scrieți dumneavoastră pentru întrebările unde formularea contează („Lucrați sâmbăta?”, „Ce acte îmi trebuie?”).',
              '<strong>Căutarea pe web</strong>, doar când nu găsește răspunsul în ce a învățat, cu site-uri preferate sau evitate. Sau modul în care răspunde doar din ce a învățat.',
              '<strong>Acțiunile dumneavoastră</strong>: cereri către sistemele firmei (starea unei comenzi, disponibilitatea unui produs), construite dintr-o comandă cURL lipită sau dintr-un flux n8n.',
            ],
          },
          fig('learning-context-documents', 1600, 923, 'Pagina Context de învățare a unui asistent Fineguide, fila Documente, cu șase fișiere gata de folosit', 'Documentele din care învață asistentul: aceleași pentru chat și pentru telefon.'),
          {
            p: `Pentru că e aceeași bază, o corectați o singură dată. Dacă schimbați prețul unui serviciu pe site, după următoarea recitire îl spun corect și chatul, și telefonul. Detalii despre chat găsiți pe pagina ${a('/ro/website-ai-chatbot/', 'chatbot AI pentru site')}.`,
          },
        ],
      },
      {
        id: 'apeluri-efectuate',
        h2: 'Apeluri efectuate: campanii de prospectare, sondaj și promoție',
        blocks: [
          {
            p: 'Partea a doua a telefoniei AI este să sunați dumneavoastră, la scară. În Fineguide, apelurile către clienți pornesc ca o <strong>campanie</strong>: pe cine sunați, ce spune asistentul și când are voie să sune. Există trei feluri de campanii:',
          },
          {
            ul: [
              '<strong>Prospectare</strong>: un script liber, de exemplu reamintirea unei revizii tehnice sau invitația la o zi a porților deschise.',
              '<strong>Sondaj</strong>: întrebări puse pe rând, cu o întrebare de acord la început. Răspunsurile se adună pe fiecare întrebare: scală de notare cu media, da / nu cu procentul.',
              '<strong>Promoție</strong>: o ofertă limitată în timp. Din fiecare apel reiese un singur rezultat (acceptă, refuză sau vrea să fie sunat din nou), iar raportul le adună într-o pâlnie, cu tonul general al fiecărui client.',
            ],
          },
          { h3: 'Pe cine sunați' },
          {
            p: 'Alegeți segmente din CRM sau importați un fișier CSV cu contacte. În script puteți pune câmpuri ca {{firstName}} sau câmpurile dumneavoastră personalizate, completate pentru fiecare om în momentul apelului. Dacă unui contact îi lipsește un câmp, e sunat oricum, iar asistentul știe că acel câmp lipsește și nu inventează.',
          },
          { h3: 'Când sunați' },
          {
            p: 'Campania are o zi de început, o ultimă zi și ore de apelare pentru fiecare zi a săptămânii, toate citite pe fusul orar al campaniei. Dacă nu răspunde nimeni sau e ocupat, apelul se reia după intervalul ales de dumneavoastră, de un număr stabilit de ori.',
          },
          { h3: 'Înainte să porniți' },
          {
            p: 'Faceți un apel de test pe propriul telefon: auziți exact ce va auzi clientul. Abia apoi porniți campania. Pe pagina ei vedeți pașii Ciornă → Programare → Apelare → Finalizată și câte contacte au fost sunate.',
          },
          fig('campaign-report-full', 1600, 1500, 'Pagina unei campanii de sondaj finalizate în Fineguide: pașii campaniei, programul, graficul rezultatelor, întrebările și regulile de apelare', 'O campanie de sondaj încheiată: programul, rezultatele și regulile de apelare, pe o singură pagină.'),
          fig('campaign-survey-answers', 1600, 800, 'Raportul unui sondaj telefonic în Fineguide: o întrebare cu scală de notare și media ei și o întrebare da / nu cu procentul', 'Răspunsurile la sondaj, adunate pe fiecare întrebare.'),
          {
            p: `Detalii despre campanii găsiți pe ${a('/ro/campaigns/', 'pagina campaniilor')}, iar un ghid pas cu pas (în engleză) în ${a('/blog/ai-outbound-call-campaigns/', 'articolul despre campanii de apeluri AI')}.`,
          },
        ],
      },
      {
        id: 'numerele-tale',
        h2: 'Cum vă conectați numerele de telefon',
        blocks: [
          {
            p: 'Nu trebuie să schimbați numărul pe care îl știu clienții. Fineguide se conectează la operatorul sau centrala dumneavoastră telefonică printr-un <strong>cont SIP standard</strong>, pe care îl dă aproape orice furnizor de telefonie IP. Numerele și ID-ul de apelant rămân la operatorul dumneavoastră.',
          },
          {
            ol: [
              'Cereți furnizorului de telefonie datele unui cont SIP (sau le luați din panoul centralei dumneavoastră virtuale).',
              'Le introduceți în Fineguide, la <em>Telefonie</em>, și rulați testul de conexiune.',
              'În <em>Rutarea numerelor</em> alegeți ce asistent răspunde la fiecare număr.',
              'Sunați chiar dumneavoastră la număr și ascultați. Ajustați instrucțiunile, apoi lăsați clienții să sune.',
            ],
          },
          {
            p: `Ghidul tehnic, cu toți pașii, e în ${a('/blog/connect-ai-voice-agent-sip-pbx/', 'articolul despre conectarea prin SIP')} (în engleză).`,
          },
        ],
      },
      {
        id: 'cum-alegi',
        h2: 'Cum alegeți un agent vocal AI: 8 criterii',
        blocks: [
          {
            p: 'Pe piață sunt multe platforme de agenți vocali, de la cele pentru programatori la soluții gata făcute. Întrebările de mai jos vă ajută să le comparați corect, indiferent pe care o alegeți.',
          },
          {
            table: {
              caption: 'Ce verificați când alegeți un agent vocal AI',
              head: ['Criteriu', 'De ce contează', 'Ce întrebați', 'În Fineguide'],
              rows: [
                ['Numerele dumneavoastră', 'Clienții știu deja numărul', 'Pot păstra numărul și operatorul?', 'Da, prin orice cont SIP standard'],
                ['Română și rusă', 'Clienții schimbă limba din mers', 'Trece singur dintr-o limbă în alta?', '14 limbi, răspunde în limba apelantului'],
                ['Aceeași bază ca în chat', 'O singură sursă de informații', 'Trebuie să-l învăț separat?', 'Nu, e același asistent'],
                ['Legătura cu CRM-ul', 'Apelul trebuie să lase urme', 'Unde ajung cererile și transcrierile?', 'În CRM și în istoricul conversațiilor'],
                ['Transfer la un om', 'Unele apeluri cer un om', 'Poate da apelul unui coleg?', 'Da, la numărul call center-ului, în programul lui'],
                ['Apeluri efectuate', 'Listele de sunat nu se sună singure', 'Are campanii cu program și reîncercări?', 'Prospectare, sondaj și promoție'],
                ['Test înainte de lansare', 'Primul client nu e tester', 'Pot suna eu întâi?', 'Da, apel de test pe telefonul dumneavoastră'],
                ['Costul', 'Să știți ce plătiți', 'Plătesc cât sună sau doar cât se vorbește?', `Doar minutele convorbite, de la preluare; vedeți ${a('/ro/pricing/', 'prețurile')}`],
              ],
            },
          },
          {
            p: `Vreți comparații directe? Vedeți ${a('/ro/best/ai-voice-agents/', 'cei mai buni agenți vocali AI')}, ${a('/ro/compare/vapi-retell/', 'Fineguide vs Vapi și Retell')} și ${a('/ro/compare/synthflow/', 'Fineguide vs Synthflow')}.`,
          },
        ],
      },
      {
        id: 'lansare',
        h2: 'Lansarea în 6 pași, într-o săptămână',
        blocks: [
          {
            ol: [
              '<strong>Ziua 1: adunați întrebările.</strong> Notați 20–30 de întrebări pe care le primiți la telefon în fiecare săptămână. Întrebați recepția: ea le știe pe de rost.',
              '<strong>Ziua 1–2: învățați asistentul.</strong> Adăugați site-ul, lista de prețuri și un document cu răspunsurile la întrebările de mai sus. Scrieți răspunsuri exacte acolo unde formularea contează.',
              '<strong>Ziua 2: scrieți instrucțiunile.</strong> Cum salută, cum vorbește (prietenos, scurt), ce nu promite niciodată, când predă apelul unui om.',
              '<strong>Ziua 3: conectați un număr.</strong> Începeți cu un număr secundar sau cu orele de seară. Rulați testul de conexiune.',
              '<strong>Ziua 3–5: testați ca un client dificil.</strong> Sunați în română, apoi în rusă, întrerupeți-l, cereți un om, întrebați ceva ce nu știe. Corectați ce nu vă place.',
              '<strong>Ziua 6–7: porniți și citiți.</strong> Mutați numărul principal, citiți zilnic transcrierile din prima săptămână și completați baza de cunoștințe cu ce lipsește.',
            ],
          },
        ],
      },
      {
        id: 'exemplu',
        h2: 'Exemplu: un service auto din Chișinău',
        blocks: [
          {
            p: '<em>Un exemplu ilustrativ, cu o firmă imaginară.</em> Un service auto din Chișinău are patru posturi de lucru, doi oameni la recepție și un telefon care sună de dimineața până seara. Clienții vorbesc română și rusă. Seara și duminica nu răspunde nimeni.',
          },
          {
            ul: [
              '<strong>Luni, 07:40.</strong> Un client sună înainte de deschidere: „Aveți loc azi pentru schimbul de ulei?”. Agentul îi spune programul și serviciile, iar pentru că vrea un loc azi, lasă recepției o sarcină de revenire: numărul, mașina, serviciul dorit. La 08:05 recepția îl sună înapoi.',
              '<strong>Luni, 11:15.</strong> O clientă începe în română, apoi trece pe rusă. Întreabă cât durează montarea anvelopelor de iarnă și dacă trebuie să vină cu programare. Agentul răspunde în rusă, din lista de servicii încărcată ca document.',
              '<strong>Marți, 16:30.</strong> Un client nemulțumit cere „un om, vă rog”. Agentul îl transferă la numărul recepției, care e în program.',
              '<strong>Duminică, 20:00.</strong> Trei apeluri, niciun om la birou. Toate primesc răspuns; două lasă cereri de revenire, care stau luni dimineață pe tabla de sarcini.',
              '<strong>Prima săptămână din noiembrie.</strong> Managerul pornește o campanie de prospectare către clienții care și-au schimbat anvelopele anul trecut, cu prenumele fiecăruia în script. Sună doar între 10:00 și 18:00, cu reîncercare dacă e ocupat. Cine vrea o programare apare ca sarcină pentru recepție.',
            ],
          },
          fig('campaign-outcome-chart', 1600, 426, 'Graficul rezultatelor unei campanii de apeluri în Fineguide: finalizate, fără răspuns, ocupat, respinse, neinteresați, eșuate, omise', 'Rezultatul fiecărui apel dintr-o campanie, adunat într-un singur grafic.'),
          {
            p: 'Ce s-a schimbat: recepția nu mai răspunde de zece ori pe zi la „ce program aveți”, apelurile de seară nu se mai pierd, iar campania de toamnă a sunat lista în câteva zile, nu în câteva săptămâni. Numele, orele și situațiile din exemplu sunt inventate.',
          },
        ],
      },
      {
        id: 'greseli',
        h2: 'Greșeli frecvente la primul agent vocal',
        blocks: [
          {
            ul: [
              '<strong>Prea puțină informație.</strong> Un agent fără lista de prețuri și fără program va spune prea des „nu știu”. Încărcați documentele pe care le folosește recepția.',
              '<strong>Instrucțiuni prea lungi.</strong> La telefon, oamenii vor răspunsuri scurte. Cereți-i asistentului fraze scurte și câte o singură întrebare.',
              '<strong>Fără drum spre un om.</strong> Clienții acceptă un agent AI când știu că pot ajunge la un om. Setați transferul sau cererea de revenire din prima zi.',
              '<strong>Lansare pe numărul principal fără test.</strong> Începeți cu orele de seară sau cu un număr secundar și sunați dumneavoastră de câteva ori.',
              '<strong>Nimeni nu citește transcrierile.</strong> Prima săptămână arată exact ce lipsește din baza de cunoștințe. Zece minute pe zi sunt suficiente.',
              '<strong>Campanii la ore nepotrivite.</strong> Setați orele de apelare și fusul orar înainte de pornire și faceți un apel de test.',
            ],
          },
        ],
      },
      {
        id: 'rezultate',
        h2: 'Cum măsurați dacă agentul vocal funcționează',
        blocks: [
          {
            p: 'Aveți nevoie de câteva cifre simple, pe care le vedeți direct în aplicație:',
          },
          {
            ul: [
              '<strong>Apeluri cu răspuns în afara programului.</strong> Înainte erau zero. Le vedeți în istoricul conversațiilor.',
              '<strong>Cereri de revenire.</strong> Câte au ajuns pe tabla de sarcini și cât de repede le-a rezolvat echipa.',
              '<strong>Transferuri la un om.</strong> Dacă sunt multe, agentul are nevoie de mai multe informații; dacă sunt foarte puține, verificați dacă nu cumva clienții nu găsesc drumul spre un om.',
              '<strong>Rezultatele campaniilor.</strong> Graficul pe tipuri de rezultat, răspunsurile la sondaj pe fiecare întrebare și pâlnia de promoție.',
              `<strong>Calitatea apelurilor echipei.</strong> Pentru apelurile pe care le fac oamenii dumneavoastră există ${a('/ro/call-scoring/', 'Voice QA')}, care notează fiecare apel după regulile dvs.`,
            ],
          },
          {
            p: `Costul se urmărește la fel de simplu: apelurile consumă credite din portofelul comun doar de la preluare, iar un apel pornește doar dacă soldul acoperă primul minut, deci nu apar datorii. Detaliile sunt pe ${a('/ro/pricing/', 'pagina de prețuri')}. Aveți întrebări? ${a('/ro/schedule-demo/', 'Programați un demo')} sau scrieți-ne de pe ${a('/ro/contact/', 'pagina de contact')}.`,
          },
        ],
      },
    ],
  },

  ru: {
    eyebrow: 'Руководство',
    heading: 'ИИ-телефония для бизнеса в Молдове: полное руководство',
    lead:
      'Что такое голосовой ИИ-агент и чем он отличается от IVR-меню и живого секретаря, кому он нужен, как поставить его на ваши номера и как обзвонить целый список клиентов. С настоящими экранами Fineguide и разобранным примером.',
    contents: 'Содержание',
    shotNote: 'Настоящий экран Fineguide с демонстрационными данными.',
    sections: [
      {
        id: 'chto-takoe',
        h2: 'Что такое ИИ-телефония простыми словами',
        blocks: [
          {
            p: 'ИИ-телефония — это когда на звонки отвечает не голосовое меню, а ИИ-ассистент, который понимает речь. Голосовой ИИ-агент берёт трубку, слушает клиента, ищет ответ в том, чему вы его научили, и отвечает голосом в реальном времени, без долгих пауз старых голосовых роботов. Он умеет и звонить сам: по списку клиентов, с опросом или с предложением.',
          },
          {
            p: 'Главное отличие от робота «нажмите 1» в том, что клиент говорит обычными словами. Он спрашивает: «Есть ли у вас масло для Dacia Logan 2015 года и сколько занимает замена?» — и получает ответ, а не меню. Если клиент начал по-румынски и перешёл на русский, ИИ-агент переходит вместе с ним.',
          },
          {
            p: 'В Fineguide голосовой агент — не отдельный продукт. Это <strong>тот же ИИ-ассистент</strong>, который уже отвечает у вас в чате на сайте, в WhatsApp или в Telegram, только теперь на ваших номерах телефона. Он знает то же самое, следует тем же инструкциям и пишет в ту же CRM. Поэтому настраивать его нужно один раз.',
          },
          {
            p: 'Если коротко, ИИ отвечает на звонки, принимает заявки и обзванивает клиентов: <strong>отвечает</strong> на входящие в любое время суток, <strong>фиксирует</strong>, что нужно клиенту, и оставляет команде понятную задачу, <strong>звонит</strong> по спискам, до которых у сотрудников не доходят руки.',
          },
        ],
      },
      {
        id: 'ivr-chelovek-ii',
        h2: 'IVR-меню, секретарь или голосовой ИИ-агент: что выбрать для какого звонка',
        blocks: [
          {
            p: 'Не каждому звонку нужен ИИ, и не каждый звонок должен попадать к человеку. Большинство компаний сочетают варианты. Таблица показывает, где силён каждый.',
          },
          {
            table: {
              caption: 'Три способа отвечать на звонки по одним и тем же критериям',
              head: ['', 'IVR-меню', 'Секретарь / оператор', 'Голосовой ИИ-агент'],
              rows: [
                ['Как говорит клиент', 'Нажимает кнопки или говорит заданные слова', 'Свободно', 'Свободно, на своём языке'],
                ['Когда отвечает', 'Всегда, но только меню', 'В рабочие часы', 'Всегда, включая ночь и выходные'],
                ['Сколько звонков сразу', 'Много', 'Один на человека', 'Несколько звонков одновременно'],
                ['Новые вопросы', 'Не понимает', 'Решает', 'Отвечает по базе знаний или передаёт человеку'],
                ['Румынский и русский', 'Два отдельных меню', 'Зависит от сотрудника', 'Сам переходит на язык клиента'],
                ['Что остаётся после звонка', 'Ничего или код кнопки', 'То, что отметил сотрудник', 'Расшифровка в истории и задачи в CRM'],
                ['Сложные случаи, переговоры', 'Нет', 'Да, лучше всего', 'Передаёт человеку'],
              ],
            },
          },
          {
            p: 'Практическое правило: отдайте ИИ-агенту повторяющиеся вопросы (график, цены, адрес, статус заказа, желание записаться) и часы, когда никто не может ответить. Людям оставьте то, что требует решения: жалобу, переговоры, раздражённого клиента. Хороший агент умеет распознать такой момент и передать звонок дальше.',
          },
        ],
      },
      {
        id: 'komu-nuzhen',
        h2: 'Кому нужен голосовой ИИ-агент',
        blocks: [
          {
            p: 'Самый явный признак: телефон звонит, когда отвечать некому. Пропущенный звонок вечером или в субботу чаще всего означает клиента, который звонит конкуренту. Вот где ИИ-телефония помогает больше всего:',
          },
          {
            ul: [
              `<strong>Клиники и стоматологии.</strong> Пациенты спрашивают про график, ориентировочные цены, подготовку к анализам, адрес. Агент отвечает, а тот, кто хочет записаться, оставляет заявку на обратный звонок, которая попадает в регистратуру задачей. См. также ${a('/ru/industries/clinics/', 'решение для клиник')}.`,
              '<strong>Автосервисы и шиномонтажи.</strong> «Есть место на завтра?», «Сколько стоит замена колодок?», «Работаете в субботу?». Короткие частые вопросы в часы пик — как раз когда у мастеров заняты руки.',
              `<strong>Агентства недвижимости.</strong> Хорошее объявление приносит десятки звонков в первый же день. Агент рассказывает подробности объекта, уточняет, что ищет человек, и оставляет риелтору список тех, кому перезвонить. Подробнее — ${a('/ru/industries/real-estate/', 'решение для недвижимости')}.`,
              '<strong>Доставка и интернет-магазины.</strong> «Где моя посылка?» — самый частый вопрос. Через настроенные вами действия ассистент может проверить статус заказа в вашей системе — и по телефону, и в чате.',
              `<strong>Отели и гостевые дома.</strong> Гости звонят из других стран, поздно вечером, на английском, русском или румынском. Агент отвечает на их языке. См. ${a('/ru/industries/hotels-travel/', 'решение для отелей')}.`,
              `<strong>Частные школы, курсы, детские сады.</strong> В период набора телефон не умолкает. Агент объясняет расписание, условия и шаги записи, а родителям, которые хотят встречу, перезванивают. Подробнее — ${a('/ru/industries/education/', 'решение для образования')}.`,
              `<strong>Колл-центры.</strong> Агент берёт на себя первую линию, а операторы остаются на сложных случаях. Общая картина — на ${a('/ru/ai-call-center/', 'странице о колл-центре')}.`,
            ],
          },
        ],
      },
      {
        id: 'vkhodyashchie',
        h2: 'Как ИИ отвечает на звонки круглосуточно',
        blocks: [
          {
            p: 'Входящий звонок проходит несколько шагов, которые настраиваются один раз:',
          },
          {
            ol: [
              '<strong>Номер попадает к выбранному ассистенту.</strong> В разделе <em>Телефония → Маршрутизация номеров</em> видны все подключённые номера, и для каждого вы выбираете ассистента, который отвечает. У номера отдела продаж может быть один ассистент, у номера поддержки — другой.',
              '<strong>Клиента приветствуют.</strong> Если включено приветствие по имени и номер звонящего есть в контактах CRM, ассистент обращается к нему по имени.',
              '<strong>Разговор.</strong> Клиент говорит свободно. Ассистент отвечает по документам, страницам сайта и точным ответам, которые вы ему дали, может искать в интернете, если вы это разрешили, и выполнять ваши действия (например, проверку заказа). Он дожидается реального результата, прежде чем ответить, так что не выдумывает статус заказа.',
              '<strong>Клиент может перебить.</strong> Если человек заговорил поверх ассистента, тот замолкает и слушает, как живой собеседник.',
              '<strong>Человек — по просьбе.</strong> Того, кто просит живого сотрудника, переводят на номер вашего колл-центра, при желании только в его рабочие часы. В остальное время просьба остаётся в CRM задачей на обратный звонок, с номером клиента и коротким описанием, что ему нужно.',
              '<strong>После звонка.</strong> Разговор сохраняется расшифровкой в истории диалогов рядом с чатами, а заявки на обратный звонок лежат на доске задач.',
            ],
          },
          fig('number-routing', 1600, 667, 'Страница маршрутизации номеров в Fineguide: четыре номера, три закреплены за ассистентами, один без маршрута', 'На каждый номер отвечает выбранный вами ассистент.'),
          { h3: 'Что происходит в нерабочее время' },
          {
            p: 'Есть три варианта: телефон просто звонит, как раньше, переадресуется на другой номер (например, на дежурный телефон менеджера) или ассистент отвечает сообщением и принимает заявку на обратный звонок. Многие оставляют агента отвечать всегда: ночью в офисе никого нет, но вопросы про график, адрес и услуги всё равно получают ответ.',
          },
          { h3: 'Запись на приём и обратные звонки' },
          {
            p: 'В чате ассистент может записать клиента прямо в вашей системе через настроенные действия. По телефону он оставляет команде задачу на обратный звонок со всем, что попросил клиент: желаемый день, услуга, номер. Регистратура перезванивает и подтверждает. Для клиники или автосервиса это значит, что ни один вечерний звонок не теряется, а утром список уже готов.',
          },
          fig('crm-tasks-board', 1600, 934, 'Доска задач в CRM Fineguide с колонками «К выполнению», «В работе» и «Готово», приоритетом и сроком на каждой карточке', 'Заявки на обратный звонок попадают на доску задач со сроком и ответственным.'),
        ],
      },
      {
        id: 'yazyki-golos',
        h2: 'Румынский, русский и ещё 12 языков в одном звонке',
        blocks: [
          {
            p: 'В Молдове клиент может начать разговор по-румынски и продолжить по-русски, а гость отеля может позвонить на английском. Голосовой агент Fineguide говорит на <strong>14 языках</strong>: английском, румынском, русском, испанском, французском, немецком, итальянском, португальском, польском, турецком, арабском, японском, корейском и китайском. Если дать ассистенту несколько языков, он отвечает на языке звонящего.',
          },
          {
            p: 'Голос выбираете вы: конкретный голос или только его тип, мужской или женский. Его можно прослушать до того, как ассистент выйдет на линию. Каждый звонок идёт через один голосовой движок реального времени, который слушает и отвечает, пока человек говорит, поэтому выбирать движки или модели не нужно.',
          },
          {
            p: 'Совет: пишите инструкции ассистенту на том языке, на котором говорит большинство ваших клиентов, и добавьте примеры местных слов. «вулканизация», «талон», «техпаспорт», «IDNO» — слова, которые клиенты в Молдове произносят естественно; ассистент, который встречает их в ваших документах, узнаёт их легче.',
          },
        ],
      },
      {
        id: 'chto-znaet',
        h2: 'Что знает агент: та же база знаний, что и в чате',
        blocks: [
          {
            p: 'Голосовой агент хорош ровно настолько, насколько хороша его информация. В Fineguide ассистент учится на:',
          },
          {
            ul: [
              '<strong>Вашем сайте</strong> со всеми подстраницами, который перечитывается автоматически каждый день или каждую неделю, чтобы цены и график были актуальными.',
              '<strong>Документах</strong>: PDF, Word, Excel, CSV, TXT, HTML, Markdown, JSON. Прайс-лист, условия доставки, правила, карточки товаров.',
              '<strong>Точных ответах</strong>, которые вы пишете сами для вопросов, где важна формулировка («Вы работаете в субботу?», «Какие документы нужны?»).',
              '<strong>Поиске в интернете</strong> — только когда ответа нет в том, чему он научился, с сайтами, которые нужно предпочитать или избегать. Или режим «отвечать только по изученному».',
              '<strong>Ваших действиях</strong>: запросах к системам компании (статус заказа, наличие товара), собранных из вставленной команды cURL или из сценария n8n.',
            ],
          },
          fig('learning-context-documents', 1600, 923, 'Страница контекста обучения ассистента Fineguide, вкладка «Документы» с шестью готовыми файлами', 'Документы, на которых учится ассистент: одни и те же для чата и для телефона.'),
          {
            p: `Раз база одна, исправлять её нужно один раз. Если вы изменили цену услуги на сайте, после следующего перечитывания её правильно назовут и чат, и телефон. О чате подробнее — на странице ${a('/ru/website-ai-chatbot/', 'ИИ чат-бот для сайта')}.`,
          },
        ],
      },
      {
        id: 'iskhodyashchie',
        h2: 'Исходящие звонки: кампании обзвона, опросы и акции',
        blocks: [
          {
            p: 'Вторая половина ИИ-телефонии — звонить самим, в больших объёмах. В Fineguide исходящие звонки запускаются как <strong>кампания</strong>: кому звонить, что говорит ассистент и когда ему разрешено звонить. Кампании бывают трёх видов:',
          },
          {
            ul: [
              '<strong>Обзвон</strong>: свободный сценарий, например напоминание о техосмотре или приглашение на день открытых дверей.',
              '<strong>Опрос</strong>: вопросы по очереди, с вопросом о согласии в начале. Ответы собираются по каждому вопросу: шкала оценки со средним баллом, да / нет с процентом.',
              '<strong>Акция</strong>: ограниченное по времени предложение. По каждому звонку определяется один итог (согласился, отказался или просит перезвонить), а отчёт собирает их в воронку вместе с общим настроем каждого клиента.',
            ],
          },
          { h3: 'Кому звонить' },
          {
            p: 'Выберите сегменты из CRM или загрузите CSV-файл с контактами. В сценарий можно вставить поля вроде {{firstName}} или ваши собственные поля — они подставляются для каждого человека в момент звонка. Если у контакта какого-то поля нет, ему всё равно позвонят, а ассистент будет знать, что этого поля нет, и ничего не придумает.',
          },
          { h3: 'Когда звонить' },
          {
            p: 'У кампании есть день начала, последний день и часы звонков на каждый день недели — всё по часовому поясу кампании. Если никто не ответил или занято, звонок повторяется через выбранный вами интервал, заданное число раз.',
          },
          { h3: 'Перед запуском' },
          {
            p: 'Сделайте тестовый звонок на свой телефон: вы услышите ровно то, что услышит клиент. Только потом запускайте кампанию. На её странице видны шаги «Черновик → Расписание → Обзвон → Завершена» и сколько контактов уже обзвонено.',
          },
          fig('campaign-report-full', 1600, 1500, 'Страница завершённой кампании-опроса в Fineguide: шаги кампании, расписание, график итогов звонков, вопросы и правила обзвона', 'Завершённый опрос: расписание, итоги и правила обзвона на одной странице.'),
          fig('campaign-survey-answers', 1600, 800, 'Отчёт телефонного опроса в Fineguide: вопрос со шкалой оценки и средним баллом и вопрос «да / нет» с процентом', 'Ответы на опрос, собранные по каждому вопросу.'),
          {
            p: `Подробнее о кампаниях — на ${a('/ru/campaigns/', 'странице кампаний')}, а пошаговое руководство (на английском) — в ${a('/blog/ai-outbound-call-campaigns/', 'статье о кампаниях ИИ-звонков')}.`,
          },
        ],
      },
      {
        id: 'vashi-nomera',
        h2: 'Как подключить ваши номера',
        blocks: [
          {
            p: 'Менять номер, который знают клиенты, не нужно. Fineguide подключается к вашему оператору связи или АТС через <strong>стандартную SIP-учётную запись</strong>, которую даёт почти любой провайдер IP-телефонии. Номера и определитель остаются у вашего оператора.',
          },
          {
            ol: [
              'Попросите у провайдера телефонии данные SIP-учётной записи (или возьмите их в панели вашей виртуальной АТС).',
              'Введите их в Fineguide в разделе <em>Телефония</em> и запустите проверку подключения.',
              'В <em>Маршрутизации номеров</em> выберите, какой ассистент отвечает на каждый номер.',
              'Позвоните на номер сами и послушайте. Поправьте инструкции — и пускайте клиентов.',
            ],
          },
          {
            p: `Техническое руководство со всеми шагами — в ${a('/blog/connect-ai-voice-agent-sip-pbx/', 'статье о подключении по SIP')} (на английском).`,
          },
        ],
      },
      {
        id: 'kak-vybrat',
        h2: 'Как выбрать голосового ИИ-агента: 8 критериев',
        blocks: [
          {
            p: 'Платформ для голосовых агентов много — от инструментов для программистов до готовых решений. Вопросы ниже помогут честно сравнить их, какую бы вы ни выбрали.',
          },
          {
            table: {
              caption: 'Что проверить при выборе голосового ИИ-агента',
              head: ['Критерий', 'Почему это важно', 'Что спросить', 'В Fineguide'],
              rows: [
                ['Ваши номера', 'Клиенты уже знают номер', 'Можно сохранить номер и оператора?', 'Да, через любую стандартную SIP-учётную запись'],
                ['Румынский и русский', 'Клиенты меняют язык на ходу', 'Переходит ли агент на другой язык сам?', '14 языков, отвечает на языке звонящего'],
                ['Та же база, что в чате', 'Один источник правды', 'Нужно ли учить его отдельно?', 'Нет, это тот же ассистент'],
                ['Связь с CRM', 'Звонок должен оставлять след', 'Куда попадают заявки и расшифровки?', 'В CRM и в историю диалогов'],
                ['Перевод на человека', 'Некоторым звонкам нужен человек', 'Может ли он передать звонок сотруднику?', 'Да, на номер колл-центра, в его рабочие часы'],
                ['Исходящие звонки', 'Списки сами себя не обзвонят', 'Есть ли кампании с расписанием и повторами?', 'Обзвон, опрос и акция'],
                ['Тест до запуска', 'Первый клиент — не тестировщик', 'Могу ли я позвонить первым?', 'Да, тестовый звонок на ваш телефон'],
                ['Стоимость', 'Понимать, за что платите', 'Платите за гудки или только за разговор?', `Только за минуты разговора, с момента ответа; см. ${a('/ru/pricing/', 'тарифы')}`],
              ],
            },
          },
          {
            p: `Нужны прямые сравнения? Смотрите ${a('/ru/best/ai-voice-agents/', 'лучшие голосовые ИИ-агенты')}, ${a('/ru/compare/vapi-retell/', 'Fineguide против Vapi и Retell')} и ${a('/ru/compare/synthflow/', 'Fineguide против Synthflow')}.`,
          },
        ],
      },
      {
        id: 'zapusk',
        h2: 'Запуск за 6 шагов и одну неделю',
        blocks: [
          {
            ol: [
              '<strong>День 1: соберите вопросы.</strong> Выпишите 20–30 вопросов, которые вам задают по телефону каждую неделю. Спросите у администратора: он знает их наизусть.',
              '<strong>Дни 1–2: обучите ассистента.</strong> Добавьте сайт, прайс-лист и документ с ответами на эти вопросы. Там, где важна формулировка, напишите точные ответы.',
              '<strong>День 2: напишите инструкции.</strong> Как здороваться, как говорить (дружелюбно, коротко), чего никогда не обещать, когда передавать звонок человеку.',
              '<strong>День 3: подключите номер.</strong> Начните со второстепенного номера или с вечерних часов. Запустите проверку подключения.',
              '<strong>Дни 3–5: проверьте ассистента, позвонив как трудный клиент.</strong> Позвоните по-румынски, потом по-русски, перебейте его, попросите человека, спросите то, чего он не знает. Исправьте всё, что не понравилось.',
              '<strong>Дни 6–7: запускайте и читайте.</strong> Переведите основной номер, первую неделю каждый день читайте расшифровки и дополняйте базу знаний тем, чего не хватает.',
            ],
          },
        ],
      },
      {
        id: 'primer',
        h2: 'Пример: автосервис в Кишинёве',
        blocks: [
          {
            p: '<em>Пример условный, компания вымышленная.</em> В автосервисе в Кишинёве четыре поста, два человека на ресепшене и телефон, который звонит с утра до вечера. Клиенты говорят по-румынски и по-русски. Вечером и в воскресенье никто не отвечает.',
          },
          {
            ul: [
              '<strong>Понедельник, 07:40.</strong> Клиент звонит до открытия: «Есть место сегодня на замену масла?». Агент называет график и услуги, а поскольку клиенту нужно место сегодня, оставляет ресепшену задачу на обратный звонок: номер, машина, нужная услуга. В 08:05 ресепшен ему перезванивает.',
              '<strong>Понедельник, 11:15.</strong> Клиентка начинает по-румынски, потом переходит на русский. Спрашивает, сколько длится установка зимних шин и нужно ли записываться заранее. Агент отвечает по-русски, по списку услуг, загруженному как документ.',
              '<strong>Вторник, 16:30.</strong> Недовольный клиент просит: «Дайте человека, пожалуйста». Агент переводит его на номер ресепшена, который в это время работает.',
              '<strong>Воскресенье, 20:00.</strong> Три звонка, в офисе никого. Все получают ответ; двое оставляют заявки на обратный звонок, которые в понедельник утром уже лежат на доске задач.',
              '<strong>Первая неделя ноября.</strong> Менеджер запускает кампанию обзвона клиентов, которые меняли шины в прошлом году, с именем каждого в сценарии. Звонки идут только с 10:00 до 18:00, с повтором, если занято. На тех, кто хочет записаться, создаются задачи для ресепшена.',
            ],
          },
          fig('campaign-outcome-chart', 1600, 426, 'График итогов кампании звонков в Fineguide: завершённые, без ответа, занято, отклонённые, не заинтересованы, ошибки, пропущенные', 'Итог каждого звонка кампании на одном графике.'),
          {
            p: 'Что изменилось: ресепшен больше не отвечает десять раз в день на вопрос «до скольки вы работаете», вечерние звонки не теряются, а осенняя кампания обзвонила список за несколько дней, а не недель. Имена, время и ситуации в примере придуманы.',
          },
        ],
      },
      {
        id: 'oshibki',
        h2: 'Частые ошибки при запуске первого голосового агента',
        blocks: [
          {
            ul: [
              '<strong>Слишком мало информации.</strong> Агент без прайс-листа и графика будет слишком часто говорить «не знаю». Загрузите документы, которыми пользуется ваш администратор.',
              '<strong>Слишком длинные инструкции.</strong> По телефону людям нужны короткие ответы. Попросите ассистента говорить короткими фразами и задавать один вопрос за раз.',
              '<strong>Нет пути к человеку.</strong> Клиенты спокойно принимают ИИ-агента, когда знают, что могут добраться до человека. Настройте перевод или заявку на обратный звонок с первого дня.',
              '<strong>Запуск на основном номере без проверки.</strong> Начните с вечерних часов или второстепенного номера и позвоните сами несколько раз.',
              '<strong>Никто не читает расшифровки.</strong> Первая неделя точно покажет, чего не хватает в базе знаний. Десяти минут в день достаточно.',
              '<strong>Кампании в неудобное время.</strong> Задайте часы звонков и часовой пояс до запуска и сделайте тестовый звонок.',
            ],
          },
        ],
      },
      {
        id: 'rezultaty',
        h2: 'Как понять, что голосовой агент работает',
        blocks: [
          {
            p: 'Нужно несколько простых показателей, которые видны прямо в приложении:',
          },
          {
            ul: [
              '<strong>Звонки, принятые в нерабочее время.</strong> Раньше их было ноль. Они видны в истории диалогов.',
              '<strong>Заявки на обратный звонок.</strong> Сколько их попало на доску задач и как быстро команда их закрыла.',
              '<strong>Переводы на человека.</strong> Если их много, агенту не хватает информации; если очень мало, проверьте, находят ли клиенты путь к человеку.',
              '<strong>Итоги кампаний.</strong> График по видам итогов, ответы на опрос по каждому вопросу и воронка акции.',
              `<strong>Качество звонков сотрудников.</strong> Для звонков, которые ведут ваши люди, есть ${a('/ru/call-scoring/', 'Voice QA')}: он оценивает каждый звонок по вашим правилам.`,
            ],
          },
          {
            p: `Расходы отслеживать так же просто: звонки списывают кредиты с общего баланса только с момента ответа, а звонок начинается, только если баланса хватает на первую минуту, поэтому долгов не возникает. Подробности — на ${a('/ru/pricing/', 'странице тарифов')}. Остались вопросы? ${a('/ru/schedule-demo/', 'Запишитесь на демо')} или напишите нам со ${a('/ru/contact/', 'страницы контактов')}.`,
          },
        ],
      },
    ],
  },
};
