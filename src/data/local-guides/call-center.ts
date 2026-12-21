/**
 * The call-center guide under /ro/ai-call-center/ and /ru/ai-call-center/ (src/components/LocalGuide.astro), for
 * "software call center", "soft call center", "program call center", "программа для колл-центра", "софт для
 * колл-центра" (Moldova program, 2026-12-12).
 *
 * Facts and where they come from:
 * - Voice agents on your own numbers over SIP, 14 call languages, one number rings one assistant (Number Routing),
 *   greeting a known caller by first name, answering hours (keep ringing / forward / message + callback request),
 *   transfer to the team number on inbound calls (any time or only in team hours), callback requests as CRM tasks,
 *   knowledge base and custom actions during the call, transcripts of AI calls in the conversation history:
 *   src/data/solutions/call-center.ts `sources` (voice.service.ts, handoff.go, NumberRoutingPage.tsx, VoicePage.tsx,
 *   voiceCatalog.ts).
 * - Campaigns: outreach / survey / promotion, segments from CSV, CRM contacts or tags (CSV rows matched to contacts by
 *   phone or email), calling hours per weekday and time zone, calls at once, retries on no answer / busy, test call,
 *   per-contact status, outcome breakdown, survey answers per question: telephony/types.ts, campaign-import.service.ts,
 *   Step6Concurrency.tsx, TestCallForm.tsx; screens campaign-contacts, campaign-survey-answers.
 * - Voice QA: rules per department, transcript, quotes and a suggestion per rule, sentiment, satisfaction, outcome and
 *   the reason a call was not booked, staff list, progress over time, coaching panel, reports in 30 languages; call
 *   sources: upload (staff and client matched from the file name), API, a connected PBX (virtual-PBX template or any
 *   PBX with an HTTP API), the Android call-recorder app: features.md (checked 2026-11-25 / 2026-12-10), modules/voiceqa,
 *   available-languages.ts; screens voiceqa-*.
 * - A contact's calls show their Voice QA score; workflow triggers call received / transcribed / evaluated; template
 *   "Coaching after a low-scoring call"; shared inbox, handoff, channels: features.md; screen workflow-templates.
 * - Roles: an operator can be limited to their own calls in Voice QA: locales/{ro,ru}/organizations.json.
 * - Screenshots: real app screens with invented demo data (marketing assistant's media/screens, README).
 * Not claimed: named phone systems or carriers, Voice QA exports, recordings or summaries of AI calls, scoring of AI
 * calls by Voice QA, warm transfer, click-to-call, voicemail detection, prices.
 */
import type { LocalGuide } from './types';

const fig = (img: string, w: number, h: number, alt: string, caption: string, widths: [number, number] = [800, 1600]) => ({
  fig: { img, widths, w, h, alt, caption },
});

const A = 'class="underline underline-offset-4 hover:text-[var(--color-primary)]"';

export const CALL_CENTER_GUIDE: Record<'ro' | 'ru', LocalGuide> = {
  ro: {
    eyebrow: 'Ghid',
    heading: 'Software de call center în 2026: ghidul complet pentru firmele din Moldova și România',
    lead:
      'Ce face azi un program de call center, cine are nevoie de el, cum preiau agenții vocali AI prima linie, cum sunați o listă întreagă fără să aglomerați echipa și cum verificați calitatea fiecărui apel. Cu ecrane reale din Fineguide, un tabel de alegere și un exemplu lucrat pas cu pas.',
    contents: 'Cuprins',
    shotNote: 'Ecran real din Fineguide, cu date demonstrative.',
    sections: [
      {
        id: 'ce-este',
        h2: 'Ce face un software de call center în 2026',
        blocks: [
          {
            p: 'Acum zece ani, un software de call center însemna o centrală telefonică, o coadă de apeluri și un tabel cu cine a vorbit cât. Azi, aceeași categorie acoperă patru lucruri diferite, iar o firmă le cumpără adesea separat, de la patru furnizori:',
          },
          {
            ul: [
              '<strong>Apelurile primite</strong>: cine răspunde, în ce ordine, ce se întâmplă în afara programului și cum ajunge apelantul la omul care îl poate ajuta.',
              '<strong>Apelurile efectuate</strong>: liste de clienți de sunat pentru vânzări, sondaje, reamintiri sau oferte, cu reapelări când nu răspunde nimeni.',
              '<strong>Controlul calității</strong>: ascultarea apelurilor, evaluarea operatorilor după reguli clare și antrenarea lor pe ce le iese mai greu.',
              '<strong>AI-ul</strong>: agenți vocali care vorbesc singuri cu clienții, transcrieri automate și evaluarea fiecărui apel, nu a unui eșantion de 2–3%.',
            ],
          },
          {
            p: 'Problema cu patru programe separate este că nu se văd între ele. Operatorul nu știe că clientul a scris ieri pe WhatsApp, managerul de calitate nu știe ce oportunitate era în joc, iar vânzările nu văd că apelul a ieșit prost. Fineguide le pune pe toate pe aceeași platformă: agenți vocali AI pe numerele dumneavoastră, campanii de apeluri, <a href="/ro/call-scoring/" ${A}>Voice QA</a> pentru evaluarea apelurilor, plus CRM-ul și inboxul de mesaje în care se adună restul conversațiilor cu același client.',
          },
          {
            p: 'Partea de telefonie rămâne a dumneavoastră. Numerele și minutele rămân la operatorul dvs. sau în centrala biroului, pe care le conectați printr-un cont SIP standard sau un trunk SIP. Nu mutați numerele și nu schimbați contractul cu operatorul ca să începeți.',
          },
        ],
      },
      {
        id: 'cine',
        h2: 'Cine are nevoie de un program de call center în Moldova',
        blocks: [
          {
            p: 'Nu doar firmele cu o sală plină de operatori. Un program de call center se amortizează oriunde telefonul sună mai des decât pot răspunde oamenii sau oriunde fiecare apel ratat înseamnă un client pierdut:',
          },
          {
            ul: [
              '<strong>Centrele de contact și firmele de outsourcing</strong> care lucrează pentru clienți din Moldova, România și din alte țări, în română, rusă și engleză, adesea în aceeași tură.',
              '<strong>Clinicile și centrele medicale</strong>, unde dimineața sună toată lumea deodată pentru programări, iar recepția nu poate vorbi cu trei pacienți în același timp.',
              '<strong>Livrările și magazinele online</strong>: „unde e coletul meu?”, „pot schimba adresa?”, „aveți mărimea M?” sunt aceleași zece întrebări de sute de ori pe zi.',
              '<strong>Echipele de vânzări</strong> care sună lead-uri, reînnoiri sau clienți vechi și vor să știe ce s-a spus în fiecare apel.',
              '<strong>Partenerii băncilor, firmele de leasing și de asigurări</strong>, care au scripturi stricte și trebuie să verifice că operatorii chiar le respectă.',
              '<strong>Firmele de servicii</strong> (service auto, instalatori, agenții imobiliare, școli private), unde un singur om răspunde la telefon printre alte zece sarcini.',
            ],
          },
          {
            p: 'Semnul cel mai clar că aveți nevoie de un astfel de program: nu puteți răspunde cu cifre la întrebarea „câte apeluri am pierdut săptămâna trecută și ce voiau oamenii aceia?”. Al doilea semn: calitatea apelurilor o aflați doar din reclamații.',
          },
        ],
      },
      {
        id: 'prima-linie',
        h2: 'Prima linie: agenți vocali AI care răspund la apeluri',
        blocks: [
          {
            p: 'Un agent vocal AI este un asistent care vorbește la telefon ca un operator: ascultă, răspunde, pune întrebări și poate fi întrerupt ca un om. În Fineguide este același asistent pe care îl aveți deja în chatul de pe site, cu aceleași cunoștințe (paginile site-ului, documentele, răspunsurile scrise de dumneavoastră) și aceleași acțiuni personalizate, de exemplu verificarea unei comenzi în sistemul dumneavoastră.',
          },
          {
            h3: 'Ce face la un apel primit',
          },
          {
            ul: [
              '<strong>Vorbește în limba apelantului.</strong> Apelurile AI merg în 14 limbi, printre care româna, rusa și engleza. Dacă apelantul trece de la română la rusă, asistentul îl urmează, dintre limbile pe care i le-ați dat.',
              '<strong>Recunoaște clienții.</strong> Dacă numărul apelantului e salvat în Contacte, asistentul îl salută pe prenume.',
              '<strong>Ține cont de program.</strong> În afara orelor dumneavoastră de lucru, apelul poate suna în continuare, poate fi redirecționat la alt număr sau primește un mesaj și o cerere de revenire.',
              '<strong>Dă apelul unui om.</strong> Când apelantul cere un operator, asistentul îl transferă la numărul echipei, oricând sau doar în orele echipei. În afara lor, preia o cerere de revenire.',
              '<strong>Nu lasă reveniri uitate.</strong> Fiecare cerere de revenire ajunge pe tabla de sarcini din CRM, cu numărul, numele și ce voia clientul.',
              '<strong>Lasă o transcriere.</strong> Fiecare apel AI se salvează ca transcriere în istoricul conversațiilor, ca să vedeți ce s-a vorbit.',
            ],
          },
          {
            h3: 'Fiecare număr, asistentul lui',
          },
          {
            p: 'În <strong>Telefonie → Rutarea numerelor</strong> alegeți ce asistent răspunde pe fiecare număr. Puteți avea un număr pentru programări cu un asistent care cunoaște orarul medicilor și altul pentru suport, cu un asistent care cunoaște condițiile de livrare. Un număr nealocat se vede imediat în aceeași pagină.',
          },
          fig(
            'number-routing',
            1600,
            667,
            'Pagina Rutarea numerelor din Fineguide: patru numere, trei alocate unor asistenți și unul nealocat',
            'Rutarea numerelor: fiecare număr sună la asistentul ales, iar un număr nealocat se vede imediat.',
          ),
          {
            p: 'Ce rămâne pentru oameni: cazurile delicate, reclamațiile, negocierile și clienții care cer explicit un om. Asta e ideea: AI-ul preia valul de întrebări repetitive, iar operatorii dumneavoastră vorbesc doar acolo unde contează. Pentru detalii despre partea vocală, vedeți <a href="/ro/voice-ai/" ${A}>telefonia AI</a>.',
          },
        ],
      },
      {
        id: 'campanii',
        h2: 'Apeluri către clienți: campanii fără să blocați echipa',
        blocks: [
          {
            p: 'Partea a doua a unui call center sunt apelurile pe care le faceți dumneavoastră. În Fineguide, o <a href="/ro/campaigns/" ${A}>campanie de apeluri</a> e făcută de agenți vocali AI și are trei tipuri:',
          },
          {
            ul: [
              '<strong>Prospectare</strong>: sunați lead-uri sau clienți vechi ca să aflați dacă sunt interesați și să le dați pasul următor.',
              '<strong>Sondaj</strong>: puneți aceleași întrebări unei liste întregi (de exemplu „cât de mulțumit sunteți, de la 1 la 5?”) și primiți răspunsurile adunate pe fiecare întrebare.',
              '<strong>Promoție</strong>: anunțați o ofertă și vedeți cine e interesat.',
            ],
          },
          {
            h3: 'Cum se construiește o campanie',
          },
          {
            ol: [
              '<strong>Audiența.</strong> O luați dintr-un fișier CSV, din contactele CRM sau după etichete și o salvați ca segment. Rândurile din CSV se potrivesc cu contactele existente după telefon sau email, iar cele noi se creează.',
              '<strong>Programul.</strong> Alegeți zilele, orele de apel pentru fiecare zi și fusul orar, ca nimeni să nu fie sunat la 7 dimineața.',
              '<strong>Regulile de apel.</strong> Câte apeluri rulează simultan și când se reîncearcă un număr care nu răspunde sau e ocupat.',
              '<strong>Apelul de test.</strong> Înainte de start, asistentul vă sună pe dumneavoastră, pe numărul dvs., ca să auziți exact ce vor auzi clienții.',
              '<strong>Pornirea și urmărirea.</strong> Vedeți fiecare contact cu starea lui: se sună, finalizat, reîncercare programată (cu motivul), nu e interesat, a refuzat. Fiecare contact are legătură spre transcrierea apelului său.',
            ],
          },
          fig(
            'campaign-contacts',
            1600,
            1989,
            'Contactele unei campanii de sondaj în Fineguide, cu starea fiecărui apel, reîncercările și ultimul apel',
            'Contactele unei campanii în desfășurare: cine a fost sunat, cine urmează și ce reîncercări sunt programate.',
          ),
          {
            p: 'La final, raportul arată cum s-au încheiat apelurile (finalizate, fără răspuns, ocupat, refuzat, neinteresat) și, la sondaje, răspunsurile pe fiecare întrebare: media unei note, procentul de „da” și „nu”, comentariile.',
          },
          fig(
            'campaign-survey-answers',
            1600,
            800,
            'Raportul unei campanii de sondaj: notele de satisfacție de la 1 la 5 și procentul de răspunsuri da sau nu',
            'Răspunsurile unui sondaj telefonic, adunate pe fiecare întrebare.',
          ),
          {
            p: 'Mai multe despre cum arată o campanie reușită găsiți în <a href="/blog/ai-outbound-call-campaigns/" ${A}>articolul despre campaniile de apeluri cu AI</a>.',
          },
        ],
      },
      {
        id: 'calitate',
        h2: 'Controlul calității: fiecare apel evaluat, nu un eșantion',
        blocks: [
          {
            p: 'Într-un call center clasic, un supervizor ascultă câteva apeluri pe săptămână din sutele sau miile care au avut loc. Concluziile ies din noroc. Cu <a href="/ro/call-scoring/" ${A}>Voice QA</a>, fiecare înregistrare trimisă este transcrisă și evaluată de AI după regulile dumneavoastră.',
          },
          {
            h3: 'Regulile sunt ale dumneavoastră, pe departamente',
          },
          {
            p: 'Recepția unei clinici nu are aceleași reguli ca vânzările. În Voice QA, fiecare departament are regulile lui: „s-a prezentat cu numele firmei”, „a confirmat data și ora”, „a propus o alternativă când data nu era liberă”, „n-a promis ceva ce nu putem livra”. Pentru fiecare regulă, evaluarea spune dacă a fost respectată, parțial sau deloc, cu citatul din apel și o sugestie concretă.',
          },
          fig(
            'voiceqa-deep-dive',
            1600,
            1000,
            'Un apel evaluat în Deep dive din Voice QA: scorul, starea clientului pe parcursul apelului, fiecare punct pierdut pe cronologie, transcrierea și notițele de antrenament',
            'Un apel evaluat în Deep dive: unde a pierdut puncte, ce s-a spus și ce are agentul de îmbunătățit.',
          ),
          {
            h3: 'Ce vedeți la fiecare apel',
          },
          {
            ul: [
              '<strong>Transcrierea</strong> și înregistrarea, cu operatorul și clientul.',
              '<strong>Scorul de calitate</strong> și fiecare regulă: respectată, parțial, nerespectată.',
              '<strong>Sentimentul și satisfacția</strong> clientului, plus cum s-a schimbat tonul lui pe parcursul apelului.',
              '<strong>Rezultatul</strong>: de exemplu, dacă s-a făcut programarea sau vânzarea și, dacă nu, de ce (prețul, încă se gândește, compară cu altcineva).',
              '<strong>Cât a vorbit fiecare</strong>: un operator care vorbește 80% din timp rareori ascultă clientul.',
            ],
          },
          {
            h3: 'De unde vin apelurile',
          },
          {
            p: 'Înregistrările ajung în Voice QA în patru feluri: le încărcați de mână (Fineguide potrivește singur operatorul și clientul după numele fișierului), le trimiteți prin API, vin de la o centrală conectată (printr-un șablon de centrală virtuală sau orice centrală care le poate trimite printr-un API HTTP) sau din aplicația Fineguide de înregistrare a apelurilor pentru Android, pentru echipele care sună de pe telefoanele de serviciu.',
          },
          fig(
            'voiceqa-upload',
            1600,
            875,
            'Încărcarea a 13 înregistrări în Voice QA, fiecare potrivită automat cu un operator și un client',
            'Încărcarea înregistrărilor: operatorul și clientul se completează singure din numele fișierului.',
          ),
          {
            h3: 'De la scor la antrenament',
          },
          {
            p: 'Lista operatorilor arată, pe departamente, scorul fiecăruia, cum s-a schimbat și regula la care să lucreze. Panoul de îndrumare adună pentru un operator regulile cele mai slabe și ce au sugerat evaluările, ca discuția de luni dimineață să pornească de la fapte. Raportul de progres arată dacă scorul crește după ce ați schimbat regulile sau scriptul, iar raportul „de ce nu s-a încheiat” adună motivele pentru care clienții n-au cumpărat sau nu s-au programat.',
          },
          fig(
            'voiceqa-staff-list',
            1600,
            1000,
            'Lista operatorilor în Voice QA, pe departamente, cu numărul de apeluri, scorul, evoluția pe opt săptămâni și regula de lucrat',
            'Operatorii pe departamente: scorul, tendința pe opt săptămâni și regula la care să lucreze fiecare.',
          ),
          fig(
            'voiceqa-reports-coaching',
            1600,
            1000,
            'Raportul Voice QA al unui departament, cu scorurile pe operator și regulă și panoul de îndrumare pentru un operator',
            'Panoul de îndrumare: regulile la care un operator are cel mai mult de câștigat, cu sugestiile din evaluări.',
          ),
          fig(
            'voiceqa-not-booked',
            1600,
            1000,
            'Raportul cu motivele pentru care apelurile nu s-au încheiat cu o programare: prețul, încă se gândește, datele, compară cu alții',
            'De ce nu s-au încheiat apelurile cu o programare, adunat din toate evaluările.',
          ),
          {
            p: 'Rapoartele Voice QA pot fi generate în 30 de limbi, așa că un supervizor vorbitor de rusă și unul de română citesc aceleași evaluări fiecare în limba lui. Iar dacă doriți, un operator poate vedea în Voice QA doar apelurile lui. O listă de verificare bună pentru reguli găsiți în <a href="/blog/call-center-qa-checklist/" ${A}>ghidul de control al calității</a>, iar despre antrenarea operatorilor, în <a href="/blog/coach-call-center-agents-with-voice-qa/" ${A}>articolul despre coaching</a>.',
          },
        ],
      },
      {
        id: 'canale',
        h2: 'Telefonul lângă chat, WhatsApp și CRM',
        blocks: [
          {
            p: 'Clienții din Moldova nu sună doar. Scriu pe Telegram, pe WhatsApp, în Direct pe Instagram, pe Messenger și în chatul de pe site, adesea despre același lucru pentru care au sunat ieri. Un call center care vede doar telefonul vede jumătate din poveste.',
          },
          {
            p: 'În Fineguide, aceiași asistenți AI răspund și în chat, și la telefon. Conversațiile scrise ajung în <strong>Mesaje</strong>, inboxul comun al echipei, cu coadă, alocare, departamente, ore de lucru și răspunsuri salvate. Când clientul cere un om, conversația trece la un coleg cu tot istoricul, iar o avertizare apare dacă doi oameni încep să răspundă în același chat.',
          },
          fig(
            'messages-handover-website',
            1600,
            1412,
            'Un chat de pe site predat de asistentul AI unui coleg în Mesaje, cu tot istoricul și o notă internă',
            'Un chat preluat de un coleg de la asistent, cu tot istoricul și o notă internă pentru echipă.',
          ),
          {
            p: 'Toate se leagă de <a href="/ro/crm/" ${A}>CRM</a>. Pe fișa unui contact vedeți chaturile, sarcinile, oportunitățile și apelurile lui, fiecare apel cu scorul său din Voice QA. Când operatorul sună un client, știe ce a cumpărat, ce a scris și cum au mers apelurile anterioare.',
          },
        ],
      },
      {
        id: 'automatizare',
        h2: 'Automatizări pe apeluri: ce se întâmplă după ce închideți',
        blocks: [
          {
            p: 'Ce se întâmplă după un apel contează la fel de mult ca apelul. Constructorul vizual de fluxuri din Fineguide pornește un flux când un apel este primit, transcris sau evaluat. Pașii pot clasifica, rezuma sau extrage date cu AI, pot crea o sarcină, adăuga un comentariu, pune o etichetă, muta o oportunitate în altă etapă, trimite un email sau o notificare.',
          },
          {
            p: 'Câteva fluxuri folositoare într-un call center:',
          },
          {
            ul: [
              '<strong>Coaching după un apel slab</strong>: când un apel primește un scor sub pragul stabilit de dumneavoastră, supervizorul primește o sarcină cu apelul și regula ratată. Există un șablon gata făcut pentru asta.',
              '<strong>Reclamație recunoscută</strong>: dacă transcrierea arată o reclamație, apelul primește eticheta potrivită și se creează o sarcină pentru echipa de calitate.',
              '<strong>Oportunitate mutată singură</strong>: un apel de vânzări evaluat cu „s-a vândut” mută oportunitatea în etapa următoare.',
              '<strong>Raport pentru manager</strong>: în fiecare dimineață, un email cu oportunitățile care stau pe loc.',
            ],
          },
          fig(
            'workflow-templates',
            1600,
            590,
            'Șabloane de fluxuri în Fineguide, printre care coaching după un apel cu scor mic și oportunități care stau pe loc',
            'Șabloane de fluxuri: printre ele, coaching după un apel cu scor mic.',
          ),
          {
            p: 'Pentru legături cu alte programe, Fineguide include n8n, cu sute de integrări disponibile prin el, iar un API REST și webhook-uri sunt la îndemâna echipei dumneavoastră tehnice. Vedeți și <a href="/ro/automations/" ${A}>automatizările</a>.',
          },
        ],
      },
      {
        id: 'indicatori',
        h2: 'Indicatorii pe care să-i urmăriți',
        blocks: [
          {
            p: 'Un call center se conduce după câțiva indicatori, nu după impresii. Iată cei pe care îi vedeți direct în Fineguide și ce vă spune fiecare:',
          },
          {
            table: {
              head: ['Indicator', 'Ce vă spune', 'Unde îl vedeți'],
              rows: [
                ['Scorul mediu de calitate', 'Cât de bine respectă echipa regulile dumneavoastră, pe departament și pe operator', 'Voice QA → Rapoarte'],
                ['Procentul de apeluri încheiate cu succes', 'Câte apeluri s-au încheiat cu o programare sau o vânzare', 'Voice QA → Rapoarte și Progres'],
                ['Apeluri sub prag', 'Ce parte din apeluri au ieșit sub nota minimă și cer atenție', 'Voice QA → Progres'],
                ['Satisfacția clientului', 'Cât de mulțumit a părut clientul, pe o scară de la 1 la 10', 'Voice QA, pe fiecare apel și în rapoarte'],
                ['Durata medie a apelului', 'Dacă apelurile se lungesc din cauza unui proces neclar', 'Voice QA → Progres'],
                ['Motivele de refuz', 'De ce nu cumpără sau nu se programează clienții', 'Voice QA → raportul „de ce nu”'],
                ['Rezultatele campaniei', 'Câți au răspuns, câți nu, câți au refuzat sau nu sunt interesați', 'Campanii → raportul campaniei'],
                ['Revenirile deschise', 'Câte cereri de revenire așteaptă încă un om', 'CRM → Sarcini'],
              ],
            },
          },
          fig(
            'voiceqa-progress',
            1600,
            1000,
            'Raportul de progres din Voice QA: scorul mediu, procentul de programări, apelurile sub 60, satisfacția și durata medie, cu evoluția în timp',
            'Progresul în timp, cu momentul în care s-au schimbat regulile marcat pe grafic.',
          ),
          {
            p: 'Sfat: nu urmăriți zece indicatori deodată. Alegeți doi (de exemplu scorul mediu și procentul de apeluri reușite), stabiliți ținta pe o lună și abia apoi adăugați alții.',
          },
        ],
      },
      {
        id: 'alegere',
        h2: 'Cum alegeți un software de call center: 8 criterii',
        blocks: [
          {
            p: 'Prezentările comerciale arată la fel. Întrebările de mai jos vă ajută să comparați programele pe ce contează în lucrul de zi cu zi:',
          },
          {
            table: {
              head: ['Criteriu', 'De ce contează', 'Ce să întrebați furnizorul'],
              rows: [
                ['Numerele dumneavoastră', 'Mutarea numerelor durează și costă', 'Pot păstra operatorul și numerele actuale, prin SIP?'],
                ['Limbile', 'În Moldova se vorbește română și rusă, adesea în același apel', 'Răspunde AI-ul în română și în rusă, după cum vorbește apelantul?'],
                ['Transferul la un om', 'Unii clienți vor un om, punct', 'Cum ajunge apelantul la un operator și ce se întâmplă în afara programului?'],
                ['Apelurile efectuate', 'Sondajele și reamintirile consumă ore din tura echipei', 'Pot suna o listă întreagă cu AI, cu program, reapelări și apel de test?'],
                ['Controlul calității', 'Un eșantion mic nu arată adevărul', 'Se evaluează fiecare apel, după regulile mele, pe departamente?'],
                ['Legătura cu CRM-ul', 'Apelul fără client e o informație pierdută', 'Văd apelurile și scorurile pe fișa clientului?'],
                ['Celelalte canale', 'Clienții scriu la fel de des cât sună', 'Sunt chatul, WhatsApp și Telegram în același loc cu apelurile?'],
                ['Automatizarea', 'Munca de după apel se uită ușor', 'Pot porni un flux când un apel e evaluat sau transcris?'],
              ],
            },
          },
          {
            p: 'Un ghid comparativ, cu mai multe programe puse unul lângă altul, găsiți în <a href="/ro/best/call-center-software/" ${A}>cele mai bune programe pentru call center</a>.',
          },
        ],
      },
      {
        id: 'lansare',
        h2: 'Cum lansați call center-ul în patru săptămâni',
        blocks: [
          {
            p: 'Nu trebuie să schimbați totul într-o zi. Un plan care funcționează pentru o echipă mică sau mijlocie:',
          },
          {
            ol: [
              '<strong>Săptămâna 1: calitatea întâi.</strong> Scrieți regulile pentru fiecare departament (5–8 reguli, nu 30) și încărcați în Voice QA apelurile înregistrate din ultima lună. Aveți imediat un punct de plecare: scorul mediu de azi și regulile cele mai slabe.',
              '<strong>Săptămâna 2: asistentul.</strong> Dați-i asistentului cunoștințele (site-ul, lista de prețuri, condițiile de livrare, răspunsurile la cele mai dese 20 de întrebări). Testați-l mai întâi în chatul de pe site, unde greșelile se văd ușor.',
              '<strong>Săptămâna 3: telefonul.</strong> Conectați linia prin SIP, alocați numărul asistentului, setați programul, transferul la echipă și cererile de revenire. Sunați-l dumneavoastră și colegii, în română și în rusă, apoi deschideți-l pentru clienți pe un singur număr.',
              '<strong>Săptămâna 4: prima campanie.</strong> Alegeți o listă mică (de exemplu, clienții de luna trecută) și un sondaj de satisfacție de trei întrebări. Faceți apelul de test, porniți campania și citiți răspunsurile.',
            ],
          },
          {
            p: 'După prima lună, comparați scorul mediu și apelurile ratate cu punctul de plecare. Abia apoi extindeți: mai multe numere, mai multe campanii, fluxuri automate.',
          },
        ],
      },
      {
        id: 'exemplu',
        h2: 'Exemplu: un serviciu de livrări din Chișinău',
        blocks: [
          {
            p: '<em>Un exemplu ilustrativ, cu o firmă imaginară.</em> Un serviciu de livrări din Chișinău are opt operatori, clienți care sună în română și în rusă și un vârf de apeluri între 9 și 11 dimineața, când toată lumea întreabă unde e coletul.',
          },
          {
            ul: [
              '<strong>8:55.</strong> Primele apeluri intră pe numărul de suport, alocat asistentului AI. O clientă întreabă în rusă dacă își poate muta livrarea pe mâine. Asistentul verifică comanda printr-o acțiune personalizată și îi confirmă noua dată.',
              '<strong>9:20.</strong> Un client nervos cere „un om, nu un robot”. Asistentul îl transferă la numărul echipei, iar operatorul preia apelul.',
              '<strong>12:00.</strong> Un client sună în pauza de masă, când echipa are program redus. Asistentul preia cererea de revenire, iar sarcina apare în CRM cu numărul și motivul.',
              '<strong>14:00.</strong> Pornește o campanie de sondaj către clienții livrați ieri: trei întrebări despre punctualitate și curier. Asistentul sună între 14 și 18, reîncearcă numerele ocupate și lasă rezultatele pe fiecare contact.',
              '<strong>17:30.</strong> Înregistrările operatorilor din ziua respectivă sunt evaluate în Voice QA. Două apeluri au scor sub 60, iar fluxul de coaching creează pentru supervizor câte o sarcină cu apelul și regula ratată.',
              '<strong>Vineri.</strong> Raportul săptămânal arată că motivul principal al reclamațiilor este intervalul orar prea larg. Firma îl schimbă, iar raportul de progres arată efectul în săptămâna următoare.',
            ],
          },
          {
            p: 'Ce s-a schimbat: operatorii nu mai răspund la aceleași zece întrebări, niciun apel de revenire nu se pierde, iar managerul vede calitatea fiecărui apel, nu a câtorva ascultate la întâmplare.',
          },
        ],
      },
      {
        id: 'greseli',
        h2: 'Greșeli care strică un call center nou',
        blocks: [
          {
            ul: [
              '<strong>Prea multe reguli de calitate.</strong> 30 de reguli înseamnă că nimeni nu știe ce contează. Începeți cu 5–8, pe departament.',
              '<strong>Asistent fără cunoștințe.</strong> Un agent vocal AI e atât de bun cât informațiile pe care i le dați. Adăugați prețurile, condițiile și răspunsurile exacte la întrebările frecvente înainte să-l puneți pe telefon.',
              '<strong>Fără drum spre un om.</strong> Clientul care vrea un operator trebuie să ajungă la unul. Setați transferul și cererea de revenire din prima zi.',
              '<strong>Campanii fără apel de test.</strong> Ascultați întotdeauna primul apel pe numărul dumneavoastră. Un nume pronunțat greșit sau o întrebare prea lungă se repară în două minute.',
              '<strong>Calitatea ca pedeapsă.</strong> Voice QA e un instrument de antrenament. Echipele care discută scorurile ca să învețe cresc; cele care le folosesc doar pentru sancțiuni ascund problemele.',
              '<strong>Telefonul separat de rest.</strong> Dacă apelurile nu ajung pe fișa clientului, operatorul vorbește cu un necunoscut de fiecare dată.',
            ],
          },
          {
            p: 'Vreți să vedeți cum ar arăta pe apelurile dumneavoastră? <a href="/ro/schedule-demo/" ${A}>Programați un demo</a> sau începeți direct: încărcați câteva înregistrări în Voice QA și vedeți primele evaluări. Prețurile sunt pe <a href="/ro/pricing/" ${A}>pagina de prețuri</a>, iar pentru întrebări ne găsiți pe <a href="/ro/contact/" ${A}>pagina de contact</a>: vorbim română, rusă și engleză.',
          },
        ],
      },
    ],
  },
  ru: {
    eyebrow: 'Гид',
    heading: 'Программа для колл-центра в 2026 году: полное руководство для компаний Молдовы',
    lead:
      'Что сегодня умеет программа для колл-центра, кому она нужна, как голосовые ИИ-агенты берут на себя первую линию, как обзвонить целую базу, не отвлекая операторов, и как проверять качество каждого звонка. С реальными экранами Fineguide, таблицей для выбора и разобранным примером.',
    contents: 'Содержание',
    shotNote: 'Реальный экран Fineguide с демонстрационными данными.',
    sections: [
      {
        id: 'chto-eto',
        h2: 'Что делает программа для колл-центра в 2026 году',
        blocks: [
          {
            p: 'Десять лет назад программа для колл-центра означала АТС, очередь звонков и таблицу с длительностью разговоров. Сегодня под этим словом скрываются четыре разные задачи, и компании часто покупают их по отдельности, у четырёх поставщиков:',
          },
          {
            ul: [
              '<strong>Входящие звонки</strong>: кто отвечает, в каком порядке, что происходит в нерабочее время и как клиент попадает к человеку, который может помочь.',
              '<strong>Исходящие звонки</strong>: обзвон базы для продаж, опросов, напоминаний и акций, с повторными попытками, если никто не взял трубку.',
              '<strong>Контроль качества</strong>: прослушивание звонков, оценка операторов по понятным правилам и обучение тому, что у них получается хуже всего.',
              '<strong>Искусственный интеллект</strong>: голосовые агенты, которые сами разговаривают с клиентами, автоматическая расшифровка и оценка каждого звонка, а не выборки в 2–3%.',
            ],
          },
          {
            p: 'Беда четырёх отдельных программ в том, что они не видят друг друга. Оператор не знает, что клиент вчера писал в WhatsApp, специалист по качеству не знает, какая сделка была на кону, а отдел продаж не видит, что разговор прошёл плохо. Fineguide объединяет всё это на одной платформе: голосовые ИИ-агенты на ваших номерах, кампании обзвона, <a href="/ru/call-scoring/" ${A}>Voice QA</a> для оценки звонков, а также CRM и общие входящие, куда стекаются остальные разговоры с тем же клиентом.',
          },
          {
            p: 'Телефония остаётся вашей. Номера и минуты остаются у вашего оператора связи или в офисной АТС, которую вы подключаете через стандартную SIP-учётную запись или SIP-транк. Чтобы начать, не нужно переносить номера или менять договор с оператором.',
          },
        ],
      },
      {
        id: 'komu',
        h2: 'Кому в Молдове нужна программа для колл-центра',
        blocks: [
          {
            p: 'Не только компаниям с залом, полным операторов. Программа для колл-центра окупается везде, где телефон звонит чаще, чем люди успевают отвечать, или где каждый пропущенный звонок означает потерянного клиента:',
          },
          {
            ul: [
              '<strong>Контакт-центры и аутсорсинговые команды</strong>, которые работают на клиентов из Молдовы, Румынии и других стран на румынском, русском и английском, часто в одну смену.',
              '<strong>Клиники и медицинские центры</strong>, где утром все звонят одновременно, чтобы записаться, а регистратура не может говорить с тремя пациентами сразу.',
              '<strong>Службы доставки и интернет-магазины</strong>: «где моя посылка?», «можно поменять адрес?», «есть размер M?» — одни и те же десять вопросов сотни раз в день.',
              '<strong>Отделы продаж</strong>, которые звонят лидам, продлевают договоры и возвращают старых клиентов и хотят знать, что было сказано в каждом разговоре.',
              '<strong>Партнёры банков, лизинговые и страховые компании</strong>, у которых строгие скрипты и которым нужно проверять, что операторы их действительно соблюдают.',
              '<strong>Сервисные компании</strong> (автосервисы, мастера по ремонту, агентства недвижимости, частные школы), где на телефоне сидит один человек, у которого ещё десяток других дел.',
            ],
          },
          {
            p: 'Самый явный признак, что такая программа вам нужна: вы не можете ответить цифрами на вопрос «сколько звонков мы пропустили на прошлой неделе и чего хотели эти люди?». Второй признак: о качестве разговоров вы узнаёте только из жалоб.',
          },
        ],
      },
      {
        id: 'pervaya-liniya',
        h2: 'Первая линия: голосовые ИИ-агенты отвечают на звонки',
        blocks: [
          {
            p: 'Голосовой ИИ-агент — это ассистент, который разговаривает по телефону как оператор: слушает, отвечает, задаёт уточняющие вопросы, и его можно перебить, как живого человека. В Fineguide это тот же ассистент, который уже работает в чате на вашем сайте, с теми же знаниями (страницы сайта, документы, ваши готовые ответы) и теми же пользовательскими действиями, например проверкой заказа в вашей системе.',
          },
          {
            h3: 'Что он делает при входящем звонке',
          },
          {
            ul: [
              '<strong>Говорит на языке звонящего.</strong> ИИ-звонки работают на 14 языках, среди них румынский, русский и английский. Если клиент переходит с румынского на русский, ассистент переходит вслед за ним, в пределах языков, которые вы ему задали.',
              '<strong>Узнаёт клиентов.</strong> Если номер звонящего сохранён в контактах, ассистент здоровается с ним по имени.',
              '<strong>Учитывает график работы.</strong> В нерабочее время звонок может остаться без ответа, переадресоваться на другой номер или получить сообщение с приёмом заявки на обратный звонок.',
              '<strong>Передаёт звонок человеку.</strong> Когда клиент просит оператора, ассистент переводит его на номер команды — в любое время или только в часы работы команды. Вне этих часов он принимает заявку на обратный звонок.',
              '<strong>Не теряет обратные звонки.</strong> Каждая такая заявка попадает на доску задач в CRM с номером, именем и тем, что нужно клиенту.',
              '<strong>Оставляет расшифровку.</strong> Каждый ИИ-звонок сохраняется в истории разговоров в виде текста, чтобы вы видели, о чём шла речь.',
            ],
          },
          {
            h3: 'У каждого номера — свой ассистент',
          },
          {
            p: 'В разделе <strong>Телефония → Маршрутизация номеров</strong> вы выбираете, какой ассистент отвечает на каждом номере. Можно держать один номер для записи на приём с ассистентом, который знает расписание врачей, и другой для поддержки, с ассистентом, который знает условия доставки. Номер без ассистента сразу виден на той же странице.',
          },
          fig(
            'number-routing',
            1600,
            667,
            'Страница маршрутизации номеров в Fineguide: четыре номера, три назначены ассистентам, один без назначения',
            'Маршрутизация номеров: каждый номер ведёт к выбранному ассистенту, а свободный номер сразу заметен.',
          ),
          {
            p: 'Что остаётся людям: деликатные случаи, жалобы, переговоры и клиенты, которые прямо просят человека. В этом и смысл: ИИ берёт на себя поток однотипных вопросов, а ваши операторы говорят там, где это действительно важно. Подробнее о голосовой части — на странице <a href="/ru/voice-ai/" ${A}>ИИ-телефонии</a>.',
          },
        ],
      },
      {
        id: 'kampanii',
        h2: 'Исходящие звонки: кампании обзвона без нагрузки на операторов',
        blocks: [
          {
            p: 'Вторая половина колл-центра — звонки, которые делаете вы. В Fineguide <a href="/ru/campaigns/" ${A}>кампанию обзвона</a> проводят голосовые ИИ-агенты, и она бывает трёх типов:',
          },
          {
            ul: [
              '<strong>Привлечение</strong>: вы звоните лидам или старым клиентам, чтобы узнать, есть ли интерес, и предложить следующий шаг.',
              '<strong>Опрос</strong>: вы задаёте одни и те же вопросы всей базе (например, «насколько вы довольны, от 1 до 5?») и получаете ответы, собранные по каждому вопросу.',
              '<strong>Акция</strong>: вы сообщаете о предложении и видите, кому оно интересно.',
            ],
          },
          {
            h3: 'Как собирается кампания',
          },
          {
            ol: [
              '<strong>Аудитория.</strong> Её можно взять из CSV-файла, из контактов CRM или по тегам и сохранить как сегмент. Строки из CSV сопоставляются с существующими контактами по телефону или email, новые создаются.',
              '<strong>Расписание.</strong> Вы выбираете дни, часы звонков для каждого дня и часовой пояс, чтобы никому не позвонить в семь утра.',
              '<strong>Правила звонков.</strong> Сколько звонков идёт одновременно и когда повторять попытку, если номер не отвечает или занят.',
              '<strong>Тестовый звонок.</strong> Перед запуском ассистент звонит вам на ваш номер, чтобы вы услышали ровно то, что услышат клиенты.',
              '<strong>Запуск и контроль.</strong> Вы видите каждый контакт и его статус: идёт звонок, завершён, запланирован повтор (с причиной), не интересно, отказ. У каждого контакта есть ссылка на расшифровку его звонка.',
            ],
          },
          fig(
            'campaign-contacts',
            1600,
            1989,
            'Контакты кампании-опроса в Fineguide: статус каждого звонка, повторные попытки и время последнего звонка',
            'Контакты идущей кампании: кому уже позвонили, кто следующий и какие повторы запланированы.',
          ),
          {
            p: 'В конце отчёт показывает, чем закончились звонки (завершён, нет ответа, занято, отказ, не интересно), а для опросов — ответы по каждому вопросу: среднюю оценку, долю ответов «да» и «нет», комментарии.',
          },
          fig(
            'campaign-survey-answers',
            1600,
            800,
            'Отчёт кампании-опроса: оценки удовлетворённости от 1 до 5 и доля ответов да и нет',
            'Ответы телефонного опроса, собранные по каждому вопросу.',
          ),
          {
            p: 'Как выглядит удачная кампания, мы разобрали в <a href="/blog/ai-outbound-call-campaigns/" ${A}>статье об ИИ-обзвоне</a>.',
          },
        ],
      },
      {
        id: 'kachestvo',
        h2: 'Контроль качества: оценивается каждый звонок, а не выборка',
        blocks: [
          {
            p: 'В классическом колл-центре супервайзер прослушивает несколько звонков в неделю из сотен или тысяч. Выводы получаются случайными. С <a href="/ru/call-scoring/" ${A}>Voice QA</a> каждая переданная запись расшифровывается и оценивается ИИ по вашим правилам — это и есть речевая аналитика на практике.',
          },
          {
            h3: 'Правила — ваши, по отделам',
          },
          {
            p: 'У регистратуры клиники другие правила, чем у отдела продаж. В Voice QA у каждого отдела свой набор: «представился с названием компании», «подтвердил дату и время», «предложил альтернативу, когда дата занята», «не пообещал того, что мы не можем выполнить». По каждому правилу оценка показывает, выполнено оно полностью, частично или нет, с цитатой из разговора и конкретной подсказкой.',
          },
          fig(
            'voiceqa-deep-dive',
            1600,
            1000,
            'Оценённый звонок в Deep dive в Voice QA: балл, настроение клиента по ходу звонка, каждый потерянный балл на шкале, расшифровка и заметки для разбора',
            'Оценённый звонок в Deep dive: где потеряны баллы, что было сказано и что сотруднику улучшить.',
          ),
          {
            h3: 'Что видно по каждому звонку',
          },
          {
            ul: [
              '<strong>Расшифровка</strong> и запись, с оператором и клиентом.',
              '<strong>Балл качества</strong> и каждое правило: выполнено, частично, не выполнено.',
              '<strong>Настроение и удовлетворённость</strong> клиента, а также то, как менялся его тон по ходу звонка.',
              '<strong>Итог</strong>: например, состоялась ли запись или продажа, а если нет — почему (цена, ещё думает, сравнивает с другими).',
              '<strong>Доля разговора</strong>: оператор, который говорит 80% времени, редко слышит клиента.',
            ],
          },
          {
            h3: 'Откуда берутся звонки',
          },
          {
            p: 'Записи попадают в Voice QA четырьмя способами: вы загружаете их вручную (Fineguide сам сопоставляет оператора и клиента по имени файла), передаёте через API, получаете от подключённой АТС (через шаблон виртуальной АТС или от АТС, которая умеет отправлять записи через HTTP API) или из приложения Fineguide для записи звонков на Android — для команд, которые звонят со служебных телефонов.',
          },
          fig(
            'voiceqa-upload',
            1600,
            875,
            'Загрузка 13 записей в Voice QA: каждая автоматически сопоставлена с оператором и клиентом',
            'Загрузка записей: оператор и клиент подставляются сами по имени файла.',
          ),
          {
            h3: 'От балла к обучению',
          },
          {
            p: 'Список сотрудников показывает по отделам балл каждого, его динамику и правило, над которым стоит поработать. Панель коучинга собирает для оператора самые слабые правила и подсказки из оценок, чтобы разговор в понедельник утром шёл от фактов. Отчёт о прогрессе показывает, растёт ли балл после того, как вы поменяли правила или скрипт, а отчёт «почему не записались» собирает причины, по которым клиенты не купили или не записались.',
          },
          fig(
            'voiceqa-staff-list',
            1600,
            1000,
            'Список сотрудников в Voice QA по отделам: число звонков, балл, динамика за восемь недель и правило для работы',
            'Сотрудники по отделам: балл, тренд за восемь недель и правило, над которым работать каждому.',
          ),
          fig(
            'voiceqa-reports-coaching',
            1600,
            1000,
            'Отчёт Voice QA по отделу: баллы по сотрудникам и правилам и панель коучинга для одного оператора',
            'Панель коучинга: правила, на которых оператор может вырасти больше всего, с подсказками из оценок.',
          ),
          fig(
            'voiceqa-not-booked',
            1600,
            1000,
            'Отчёт о причинах, по которым звонки не закончились записью: цена, ещё думает, даты, сравнивает с другими',
            'Почему звонки не закончились записью — по всем оценкам сразу.',
          ),
          {
            p: 'Отчёты Voice QA можно получать на 30 языках, поэтому русскоязычный и румыноязычный супервайзеры читают одни и те же оценки каждый на своём языке. А при желании оператор может видеть в Voice QA только свои звонки. Хороший чек-лист правил — в <a href="/blog/call-center-qa-checklist/" ${A}>гиде по контролю качества</a>, а об обучении операторов — в <a href="/blog/coach-call-center-agents-with-voice-qa/" ${A}>статье о коучинге</a>.',
          },
        ],
      },
      {
        id: 'kanaly',
        h2: 'Телефон рядом с чатом, WhatsApp и CRM',
        blocks: [
          {
            p: 'Клиенты в Молдове не только звонят. Они пишут в Telegram, WhatsApp, Direct в Instagram, Messenger и в чат на сайте — часто о том же, о чём звонили вчера. Колл-центр, который видит только телефон, видит половину истории.',
          },
          {
            p: 'В Fineguide одни и те же ИИ-ассистенты отвечают и в чате, и по телефону. Переписка попадает в <strong>Сообщения</strong> — общие входящие команды с очередью, назначением, отделами, рабочими часами и шаблонами ответов. Когда клиент просит человека, разговор переходит к сотруднику со всей историей, а если двое начинают отвечать в одном чате, появляется предупреждение.',
          },
          fig(
            'messages-handover-website',
            1600,
            1412,
            'Чат с сайта, переданный ИИ-ассистентом сотруднику в разделе Сообщения, со всей историей и внутренней заметкой',
            'Чат, который сотрудник принял у ассистента, со всей историей и внутренней заметкой для команды.',
          ),
          {
            p: 'Всё это связано с <a href="/ru/crm/" ${A}>CRM</a>. В карточке контакта видны его чаты, задачи, сделки и звонки, причём у каждого звонка — свой балл Voice QA. Когда оператор звонит клиенту, он знает, что тот покупал, что писал и как прошли прошлые разговоры.',
          },
        ],
      },
      {
        id: 'avtomatizaciya',
        h2: 'Автоматизация звонков: что происходит после того, как вы положили трубку',
        blocks: [
          {
            p: 'То, что происходит после звонка, важно не меньше самого звонка. Визуальный конструктор сценариев в Fineguide запускает сценарий, когда звонок принят, расшифрован или оценён. Шаги умеют с помощью ИИ классифицировать, кратко пересказывать и извлекать данные, создавать задачу, добавлять комментарий, ставить тег, переводить сделку на другой этап, отправлять email или уведомление.',
          },
          {
            p: 'Несколько полезных сценариев для колл-центра:',
          },
          {
            ul: [
              '<strong>Коучинг после слабого звонка</strong>: если звонок получил балл ниже вашего порога, супервайзер получает задачу со ссылкой на звонок и проваленным правилом. Для этого есть готовый шаблон.',
              '<strong>Распознанная жалоба</strong>: если в расшифровке есть жалоба, звонок получает нужный тег, а для отдела качества создаётся задача.',
              '<strong>Сделка двигается сама</strong>: продающий звонок с итогом «продано» переводит сделку на следующий этап.',
              '<strong>Отчёт руководителю</strong>: каждое утро письмо со сделками, которые застряли.',
            ],
          },
          fig(
            'workflow-templates',
            1600,
            590,
            'Шаблоны сценариев в Fineguide, среди них коучинг после звонка с низким баллом и застрявшие сделки',
            'Шаблоны сценариев: среди них коучинг после звонка с низким баллом.',
          ),
          {
            p: 'Для связи с другими программами в Fineguide встроен n8n с сотнями доступных через него интеграций, а REST API и вебхуки — в распоряжении вашей технической команды. См. также <a href="/ru/automations/" ${A}>автоматизации</a>.',
          },
        ],
      },
      {
        id: 'pokazateli',
        h2: 'Показатели, за которыми стоит следить',
        blocks: [
          {
            p: 'Колл-центром управляют по нескольким показателям, а не по ощущениям. Вот те, что видны прямо в Fineguide, и что каждый из них говорит:',
          },
          {
            table: {
              head: ['Показатель', 'Что он показывает', 'Где его смотреть'],
              rows: [
                ['Средний балл качества', 'Насколько команда соблюдает ваши правила, по отделам и по сотрудникам', 'Voice QA → Отчёты'],
                ['Доля успешных звонков', 'Сколько разговоров закончились записью или продажей', 'Voice QA → Отчёты и Прогресс'],
                ['Звонки ниже порога', 'Какая часть звонков получила балл ниже минимума и требует внимания', 'Voice QA → Прогресс'],
                ['Удовлетворённость клиента', 'Насколько довольным казался клиент, по шкале от 1 до 10', 'Voice QA, в каждом звонке и в отчётах'],
                ['Средняя длительность звонка', 'Не затягиваются ли разговоры из-за непонятного процесса', 'Voice QA → Прогресс'],
                ['Причины отказа', 'Почему клиенты не покупают или не записываются', 'Voice QA → отчёт «почему нет»'],
                ['Итоги кампании', 'Сколько ответили, сколько нет, сколько отказались или не заинтересованы', 'Кампании → отчёт кампании'],
                ['Открытые обратные звонки', 'Сколько заявок на обратный звонок ещё ждут человека', 'CRM → Задачи'],
              ],
            },
          },
          fig(
            'voiceqa-progress',
            1600,
            1000,
            'Отчёт о прогрессе в Voice QA: средний балл, доля записей, звонки ниже 60, удовлетворённость и средняя длительность во времени',
            'Прогресс во времени, с отметкой на графике, когда поменялись правила.',
          ),
          {
            p: 'Совет: не следите сразу за десятью показателями. Выберите два (например, средний балл и долю успешных звонков), поставьте цель на месяц и только потом добавляйте остальные.',
          },
        ],
      },
      {
        id: 'vybor',
        h2: 'Как выбрать программу для колл-центра: 8 критериев',
        blocks: [
          {
            p: 'Коммерческие презентации похожи друг на друга. Вопросы ниже помогут сравнить программы по тому, что важно в ежедневной работе:',
          },
          {
            table: {
              head: ['Критерий', 'Почему это важно', 'Что спросить у поставщика'],
              rows: [
                ['Ваши номера', 'Перенос номеров занимает время и стоит денег', 'Можно оставить текущего оператора и номера, через SIP?'],
                ['Языки', 'В Молдове говорят по-румынски и по-русски, часто в одном звонке', 'Отвечает ли ИИ на румынском и на русском, в зависимости от того, как говорит клиент?'],
                ['Передача человеку', 'Некоторым клиентам нужен человек, и точка', 'Как клиент попадает к оператору и что происходит в нерабочее время?'],
                ['Исходящие звонки', 'Опросы и напоминания съедают часы рабочей смены', 'Можно ли обзвонить всю базу с ИИ, с расписанием, повторами и тестовым звонком?'],
                ['Контроль качества', 'Маленькая выборка не показывает правды', 'Оценивается ли каждый звонок, по моим правилам и по отделам?'],
                ['Связь с CRM', 'Звонок без клиента — потерянная информация', 'Видны ли звонки и их баллы в карточке клиента?'],
                ['Другие каналы', 'Клиенты пишут так же часто, как звонят', 'Чат, WhatsApp и Telegram находятся там же, где звонки?'],
                ['Автоматизация', 'Работа после звонка легко забывается', 'Можно ли запустить сценарий, когда звонок оценён или расшифрован?'],
              ],
            },
          },
          {
            p: 'Сравнительный обзор, где несколько программ стоят рядом, — в нашей подборке <a href="/ru/best/call-center-software/" ${A}>лучших программ для колл-центра</a>.',
          },
        ],
      },
      {
        id: 'zapusk',
        h2: 'Как запустить колл-центр за четыре недели',
        blocks: [
          {
            p: 'Не нужно менять всё за один день. План, который работает для небольшой или средней команды:',
          },
          {
            ol: [
              '<strong>Неделя 1: сначала качество.</strong> Напишите правила для каждого отдела (5–8 правил, а не 30) и загрузите в Voice QA записанные звонки за последний месяц. У вас сразу появится точка отсчёта: сегодняшний средний балл и самые слабые правила.',
              '<strong>Неделя 2: ассистент.</strong> Дайте ассистенту знания: сайт, прайс-лист, условия доставки, ответы на 20 самых частых вопросов. Сначала проверьте его в чате на сайте, где ошибки легко заметить.',
              '<strong>Неделя 3: телефон.</strong> Подключите линию через SIP, назначьте номер ассистенту, настройте график, перевод на команду и заявки на обратный звонок. Позвоните ему сами и попросите коллег, на румынском и на русском, а потом откройте его для клиентов на одном номере.',
              '<strong>Неделя 4: первая кампания.</strong> Выберите небольшую базу (например, клиентов прошлого месяца) и опрос удовлетворённости из трёх вопросов. Сделайте тестовый звонок, запустите кампанию и прочитайте ответы.',
            ],
          },
          {
            p: 'Через месяц сравните средний балл и пропущенные звонки с точкой отсчёта. И только потом расширяйтесь: больше номеров, больше кампаний, автоматические сценарии.',
          },
        ],
      },
      {
        id: 'primer',
        h2: 'Пример: служба доставки в Кишинёве',
        blocks: [
          {
            p: '<em>Пример условный, компания вымышленная.</em> В службе доставки в Кишинёве работают восемь операторов, клиенты звонят на румынском и на русском, а пик звонков приходится на 9–11 утра, когда все спрашивают, где их посылка.',
          },
          {
            ul: [
              '<strong>8:55.</strong> Первые звонки приходят на номер поддержки, назначенный ИИ-ассистенту. Клиентка по-русски спрашивает, можно ли перенести доставку на завтра. Ассистент проверяет заказ через пользовательское действие и подтверждает новую дату.',
              '<strong>9:20.</strong> Раздражённый клиент требует «человека, а не робота». Ассистент переводит его на номер команды, и звонок принимает оператор.',
              '<strong>12:00.</strong> Клиент звонит в обед, когда команда работает в сокращённом составе. Ассистент принимает заявку на обратный звонок, и задача появляется в CRM с номером и причиной.',
              '<strong>14:00.</strong> Стартует кампания-опрос по клиентам, получившим заказ вчера: три вопроса о пунктуальности и курьере. Ассистент звонит с 14 до 18, повторяет попытки на занятые номера и оставляет результаты в каждом контакте.',
              '<strong>17:30.</strong> Записи операторов за день оценены в Voice QA. У двух звонков балл ниже 60, и сценарий коучинга создаёт для супервайзера по задаче со звонком и проваленным правилом.',
              '<strong>Пятница.</strong> Недельный отчёт показывает, что главная причина недовольства — слишком широкий интервал доставки. Компания его сужает, а отчёт о прогрессе показывает эффект уже на следующей неделе.',
            ],
          },
          {
            p: 'Что изменилось: операторы больше не отвечают на одни и те же десять вопросов, ни один обратный звонок не теряется, а руководитель видит качество каждого разговора, а не нескольких, прослушанных наугад.',
          },
        ],
      },
      {
        id: 'oshibki',
        h2: 'Ошибки, которые губят новый колл-центр',
        blocks: [
          {
            ul: [
              '<strong>Слишком много правил качества.</strong> 30 правил — это когда никто не понимает, что важно. Начните с 5–8 на отдел.',
              '<strong>Ассистент без знаний.</strong> Голосовой ИИ-агент хорош ровно настолько, насколько хороша информация, которую вы ему дали. Добавьте цены, условия и точные ответы на частые вопросы до того, как выпускать его на телефон.',
              '<strong>Нет пути к человеку.</strong> Клиент, который хочет оператора, должен до него дозвониться. Настройте перевод и заявки на обратный звонок с первого дня.',
              '<strong>Кампания без тестового звонка.</strong> Всегда прослушивайте первый звонок на своём номере. Неправильно произнесённое название или слишком длинный вопрос исправляются за две минуты.',
              '<strong>Качество как наказание.</strong> Voice QA — инструмент обучения. Команды, которые разбирают баллы, чтобы учиться, растут; те, кто использует их только для штрафов, начинают скрывать проблемы.',
              '<strong>Телефон отдельно от всего остального.</strong> Если звонки не попадают в карточку клиента, оператор каждый раз говорит с незнакомцем.',
            ],
          },
          {
            p: 'Хотите увидеть, как это будет выглядеть на ваших звонках? <a href="/ru/schedule-demo/" ${A}>Запишитесь на демо</a> или начните сами: загрузите несколько записей в Voice QA и посмотрите первые оценки. Цены — на <a href="/ru/pricing/" ${A}>странице тарифов</a>, а с вопросами пишите через <a href="/ru/contact/" ${A}>страницу контактов</a>: мы говорим по-румынски, по-русски и по-английски.',
          },
        ],
      },
    ],
  },
};
