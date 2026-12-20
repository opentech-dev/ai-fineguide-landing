/**
 * The CRM guide under /ro/crm/ and /ru/crm/ (src/components/LocalGuide.astro), for "crm", "program crm",
 * "crm moldova", "crm система", "срм", "crm с ии" (Moldova program, 2026-12-12).
 *
 * Facts and where they come from:
 * - CRM menu and its names (Tablou de bord, Contacte, Companii, Duplicate, Sarcini, Oportunități, Facturi, Rapoarte,
 *   Setări / Панель управления … Настройки): ai-backoffice-frontend apps/ai-workspace/src/locales/{ro,ru}/crm.json.
 * - Import: XLSX/XLS/CSV/TSV, column names suggested from RO/RU/EN headers (denumire, companie, компания, cod fiscal,
 *   IDNO, CUI, ИНН, responsabil, ответственный, etapa, этап, воронка, suma, сумма, valuta, валюта, motiv pierdere,
 *   причина проигрыша), Pipedrive exports, owner by email or full name, a per-row preview (create / update with each
 *   change / unchanged / refuse with the reason), the other system's ID: ai-backoffice-api
 *   src/modules/crm/import/{import-mapping,import-plan,spreadsheet}.ts. 1C has no connector: the REST API or n8n.
 * - Roles Owner / Manager / Member, access presets (view only, can change, full access) or per module (see, change,
 *   delete), departments, Voice QA call scope: locales/{ro,ru}/organizations.json.
 * - Invoices (one-off, billing plans, PDF, VAT, IBAN, sent from your mailbox): fineguide.ai/blog/crm-invoicing-
 *   recurring-invoices/ (2026-12-03) and src/modules/crm/invoice.
 * - Channels, lead capture, Google Calendar, duplicates, Personal Agent acting with your access (asks before an outward step, 2026-12-20), workflows, Voice QA
 *   scores on a contact's calls, MCP (more than 300 actions): the marketing facts sheet (features.md, checked against
 *   the code 2026-11-25 / 2026-12-10).
 * - Billing in euros for Moldova and Romania: ai-backoffice-api src/pricing/currency.ts (EURO_COUNTRIES has MD, RO).
 * - Free plan: the CRM for you and one colleague, no card, CRM work uses no credits (no amounts on this page): the
 *   pricing page (src/data/pricing.ts, product-faq.ts).
 * - Screenshots: real app screens with invented demo data (marketing assistant's media/screens, README).
 * Not claimed: Viber, a mobile CRM app, MDL prices or invoices in MDL, e-Factura, a 1C connector, data migration
 * through the amoCRM/Kommo connection.
 */
import type { LocalGuide } from './types';

const fig = (img: string, w: number, h: number, alt: string, caption: string, widths: [number, number] = [800, 1600]) => ({
  fig: { img, widths, w, h, alt, caption },
});

export const CRM_GUIDE: Record<'ro' | 'ru', LocalGuide> = {
  ro: {
    eyebrow: 'Ghid',
    heading: 'CRM pentru afaceri din Moldova și România: ghidul complet',
    lead:
      'Ce este un CRM, cine are nevoie de unul, cum alegeți programul potrivit și cum mutați datele din Excel, Bitrix24, amoCRM sau 1C fără să pierdeți nimic. Cu ecrane reale din Fineguide și un exemplu lucrat pas cu pas.',
    contents: 'Cuprins',
    shotNote: 'Ecran real din Fineguide, cu date demonstrative.',
    sections: [
      {
        id: 'ce-este-crm',
        h2: 'Ce este un CRM, pe scurt',
        blocks: [
          {
            p: 'CRM vine de la <em>Customer Relationship Management</em>, adică gestionarea relațiilor cu clienții. Concret, un CRM este programul în care o firmă ține tot ce știe despre clienții ei: cine sunt, ce au cerut, ce li s-a promis, ce au cumpărat, cine din echipă se ocupă de ei și care e următorul pas. Un sistem CRM înlocuiește caietul, tabelul Excel și memoria fiecărui manager cu o singură fișă de client, pe care o vede toată echipa.',
          },
          {
            p: 'Diferența se simte în a doua săptămână. Fără CRM, un client care a scris pe Instagram, a sunat a doua zi și a trimis un email după o săptămână apare în trei locuri, la trei oameni. Cu un CRM, toate trei ajung pe aceeași fișă, cu istoricul complet, iar managerul care preia clientul vede tot din prima secundă.',
          },
          {
            p: 'Un program CRM are, de regulă, patru piese: <strong>contactele și companiile</strong> (baza de clienți), <strong>oportunitățile</strong> sau dealurile (vânzările în curs, pe etape), <strong>sarcinile</strong> (cine ce face și până când) și <strong>rapoartele</strong> (cât s-a vândut, unde se pierd clienții). Un CRM cu AI adaugă o a cincea: asistenți care vorbesc cu clienții și țin fișa la zi singuri.',
          },
        ],
      },
      {
        id: 'cine-are-nevoie',
        h2: 'Cine are nevoie de un CRM: 8 semne clare',
        blocks: [
          {
            p: 'Nu mărimea firmei decide, ci felul în care lucrează cu clienții. Un salon cu trei angajați care primește 40 de mesaje pe zi pe Instagram are mai multă nevoie de un CRM decât o fabrică cu cinci clienți mari. Dacă recunoașteți măcar trei dintre semnele de mai jos, CRM-ul se amortizează singur.',
          },
          {
            ol: [
              'Clienții scriu pe mai multe canale (WhatsApp, Telegram, Instagram, Facebook, site, telefon) și nimeni nu vede toate conversațiile la un loc.',
              'Când un manager pleacă în concediu sau din firmă, clienții lui „pleacă” odată cu el, pentru că istoricul era în telefonul sau în Excelul lui.',
              'Nu puteți spune repede câte oferte sunt deschise acum, pe ce sumă și care sunt blocate de două săptămâni.',
              'Un client sună a doua oară și trebuie să-și explice problema de la capăt.',
              'Revenirile se uită: „te sun luni” rămâne o promisiune pe care nu o ține nimeni.',
              'Raportul de vânzări se face manual, la sfârșit de lună, din mai multe tabele.',
              'Aceeași persoană apare de trei ori în baza de date, cu numere și emailuri diferite.',
              'Răspundeți la mesaje noaptea sau în weekend, pentru că altfel clientul trece la concurență.',
            ],
          },
          {
            p: 'CRM-ul nu este doar pentru vânzări. Suportul îl folosește pentru cereri și reclamații, marketingul pentru a vedea de unde vin clienții, iar conducerea pentru a vedea întreaga activitate pe un singur tablou de bord.',
          },
        ],
      },
      {
        id: 'crm-excel-erp',
        h2: 'CRM, Excel sau ERP (1C): care e diferența',
        blocks: [
          {
            p: 'Multe firme din Moldova lucrează cu Excel pentru clienți și cu 1C pentru contabilitate și stocuri. Întrebarea firească este dacă mai e nevoie de un CRM. Răspunsul ține de ce face fiecare program.',
          },
          {
            table: {
              head: ['', 'Excel', 'CRM', 'ERP / 1C'],
              rows: [
                ['Pentru ce e făcut', 'Calcule și liste', 'Relația cu clientul, de la primul mesaj la vânzare și după', 'Contabilitate, stocuri, facturare fiscală, salarii'],
                ['Cine lucrează în el', 'De obicei un singur om', 'Vânzări, suport, marketing, conducere', 'Contabilitate și aprovizionare'],
                ['Istoricul conversațiilor', 'Nu există', 'Toate mesajele, emailurile și apelurile pe fișa clientului', 'Nu este scopul lui'],
                ['Reamintiri și sarcini', 'Manual', 'Sarcini cu termen, responsabil și calendar', 'Limitat'],
                ['Lucru simultan', 'Versiuni care se suprapun', 'Toată echipa, în timp real, cu drepturi pe roluri', 'Da, pentru contabilitate'],
              ],
            },
          },
          {
            p: 'Pe scurt: Excelul nu ține minte conversațiile, iar 1C nu a fost făcut pentru ele. CRM-ul stă în fața lor, acolo unde vorbiți cu clientul, și le poate trimite datele de care au nevoie. Nu trebuie să renunțați la 1C: îl legați de CRM (vedeți mai jos, la migrare).',
          },
        ],
      },
      {
        id: 'ai-in-crm',
        h2: 'Ce adaugă AI-ul peste un CRM',
        blocks: [
          {
            p: 'Într-un CRM clasic, oamenii introduc datele, iar programul le păstrează. Într-un CRM cu AI, o parte din muncă o face asistentul. În Fineguide, asta înseamnă lucruri concrete, nu un buton „generează text”:',
          },
          {
            ul: [
              '<strong>Asistenții AI răspund clienților</strong> în chatul de pe site, pe WhatsApp, Telegram, Instagram și Messenger, în limba în care scrie clientul, din documentele și paginile dumneavoastră. Cine scrie devine contact în CRM, cu identitatea de pe canalul respectiv păstrată pe fișă.',
              '<strong>Datele se completează singure.</strong> Pe planurile plătite, asistentul adună în conversație numele, telefonul, emailul și câmpurile pe care le alegeți (buget, produs, oraș) și le scrie direct în oportunitatea din CRM.',
              '<strong>Revenirile nu se mai uită.</strong> Când clientul cere să fie sunat, asistentul programează o sarcină de revenire pentru echipă.',
              '<strong>Agentul personal</strong> din aplicație răspunde la întrebări despre datele dumneavoastră („ce oportunități stau pe loc de două săptămâni?”) și face modificările pe care i le cereți, cu drepturile dumneavoastră. Înainte să trimită ceva în afară, de exemplu un email, vă întreabă.',
              '<strong>Fluxurile de lucru cu AI</strong> clasifică, rezumă și extrag date din conversații și emailuri, apoi creează sarcini, pun etichete sau mută o oportunitate în altă etapă.',
              '<strong>Apelurile primesc notă.</strong> Dacă folosiți Voice QA, fiecare apel al unui contact apare pe fișa lui cu scorul de calitate.',
              '<strong>ChatGPT, Claude și alte aplicații AI</strong> se pot conecta la CRM-ul dumneavoastră prin serverul MCP Fineguide, cu peste 300 de acțiuni, fiecare făcută cu drepturile persoanei care s-a conectat.',
            ],
          },
          fig(
            'personal-agent-panel',
            840,
            1441,
            'Panoul Agentului personal lângă pagina de oportunități: „Cu ce vă pot ajuta?”, cu întrebări de la care să porniți',
            'Agentul personal stă lângă pagina pe care sunteți: întrebați-l despre date sau cereți-i o modificare.',
            [420, 840],
          ),
        ],
      },
      {
        id: 'cum-arata',
        h2: 'Cum arată CRM-ul Fineguide',
        blocks: [
          {
            p: 'Meniul CRM are opt secțiuni: <strong>Tablou de bord, Contacte, Companii, Duplicate, Sarcini, Oportunități, Facturi, Rapoarte</strong>, plus <strong>Setări</strong>. Interfața aplicației este disponibilă în română și în rusă, așa că fiecare coleg lucrează în limba lui.',
          },
          { h3: 'Oportunități: pâlnia de vânzări' },
          {
            p: 'Fiecare oportunitate are valoare, monedă, probabilitate, dată estimată de închidere și un responsabil. O vedeți ca tablă (coloane pe etape, mutați cardul cu mouse-ul) sau ca tabel. Puteți avea mai multe pâlnii, de exemplu una pentru vânzări noi și una pentru reînnoiri, fiecare cu etapele ei.',
          },
          fig('crm-deal-board', 1600, 900, 'Tabla de oportunități din Fineguide, cu etapele New, Qualified, Proposal, Negotiation și Won și cardurile oportunităților', 'Oportunitățile pe tablă, pe etape, cu totalul fiecărei coloane.'),
          {
            p: 'Pe pagina unei oportunități vedeți bara de etape, următorul pas (și dacă e întârziat), valoarea, probabilitatea, persoanele implicate, câmpurile dumneavoastră, etichetele și comentariile echipei. Filele <strong>Cronologie, Sarcini, Emailuri și Chaturi</strong> adună tot ce s-a întâmplat cu ea.',
          },
          fig('crm-deal-page', 1600, 1000, 'Pagina unei oportunități în Fineguide, cu bara de etape, pasul următor, valoarea, probabilitatea și filele Cronologie, Sarcini, Emailuri și Chaturi', 'Pagina unei oportunități: etapa, pasul următor, valoarea și tot istoricul ei.'),
          { h3: 'Contacte și companii' },
          {
            p: 'Contactele au toate numerele de telefon, emailul și conturile de pe aplicațiile de mesagerie. Companiile au codul fiscal (IDNO în Moldova, CUI în România) într-un câmp separat, așa că le căutați și le importați după el. O persoană poate aparține mai multor companii, iar Fineguide caută în fundal aceeași persoană înregistrată de două ori și v-o arată în <strong>Duplicate</strong>, ca un om să decidă unirea.',
          },
          fig('crm-contacts-list', 1600, 844, 'Lista de contacte din Fineguide cu nume, email, telefoane, companie, etichete, oportunități și sarcini', 'Contactele, cu etichete, oportunități și sarcini, plus butonul Import / Export.'),
          fig('crm-companies-list', 1600, 778, 'Lista de companii din Fineguide cu coloana Tax ID pentru codul fiscal', 'Companiile, cu codul fiscal în coloana lui.'),
          { h3: 'Sarcini și tablou de bord' },
          {
            p: 'Sarcinile stau pe table pe care le denumiți dumneavoastră (de exemplu „Vânzări”, „Livrări”, „Reclamații”), cu prioritate, termen, durată și responsabil, și se sincronizează în ambele sensuri cu Google Calendar. Tabloul de bord arată venitul câștigat, pâlnia deschisă, prognoza ponderată, rata de câștig, media zilelor până la vânzare, de unde vin oportunitățile noi și de ce se pierd.',
          },
          fig('crm-tasks-board', 1600, 933, 'Tabla de sarcini din Fineguide cu coloanele To do, In progress și Done', 'Sarcinile pe tablă: prioritate, termen și clientul de care țin.'),
          fig('crm-dashboard', 1600, 1428, 'Tabloul de bord CRM din Fineguide cu venit câștigat, pâlnie deschisă, prognoză ponderată, rată de câștig și motivele pierderilor', 'Tabloul de bord: cât s-a vândut, ce urmează și de ce se pierd oportunitățile.'),
        ],
      },
      {
        id: 'canale',
        h2: 'Canalele pe care vă scriu clienții, într-un singur CRM',
        blocks: [
          {
            p: 'În Moldova și în România, clienții nu completează formulare: scriu pe WhatsApp, pe Telegram, în Direct pe Instagram, pe Messenger, în chatul de pe site sau sună. Un CRM care nu primește aceste mesaje vă obligă să copiați de mână. În Fineguide le conectați direct, din pagina asistentului, la <strong>Conectează aplicații</strong>:',
          },
          {
            ul: [
              '<strong>WhatsApp Business</strong>: mesajele ajung în inboxul comun și pe fișa clientului.',
              '<strong>Telegram</strong>: ca bot sau de pe un cont de utilizator Telegram.',
              '<strong>Instagram</strong>: mesaje directe și comentarii.',
              '<strong>Facebook</strong>: conversațiile din Messenger și comentariile de pe pagină.',
              '<strong>Chatul de pe site</strong>: un widget cu interfața în 24 de limbi și mod vocal.',
              '<strong>Email</strong>: căsuțe Google sau orice căsuță IMAP/SMTP, cu firele așezate pe fișa fiecărui client.',
              '<strong>Telefon</strong>: asistenți AI la apeluri primite și date, pe numerele dumneavoastră, prin SIP.',
            ],
          },
          {
            p: 'Asistentul AI răspunde primul, iar când clientul cere un om sau se aplică una dintre regulile dumneavoastră, conversația trece la echipă în <strong>Mesaje</strong>, cu tot istoricul. Indiferent de canal, mesajul ajunge pe aceeași fișă de client.',
          },
          fig('assistant-connect-apps', 1600, 822, 'Pagina Conectează aplicații a unui asistent Fineguide, cu Slack, WhatsApp, Telegram, Facebook, Instagram, amoCRM și Kommo', 'Canalele se conectează din pagina asistentului.'),
          fig('messages-handover-website', 1600, 1411, 'Conversație din chatul site-ului preluată de un om în Fineguide, cu asistentul AI care predă discuția echipei', 'Un chat de pe site predat de asistent unui coleg, cu tot istoricul.'),
        ],
      },
      {
        id: 'migrare',
        h2: 'Cum mutați datele din Excel, Bitrix24, amoCRM sau 1C',
        blocks: [
          {
            p: 'Partea de care se tem cei mai mulți este mutarea datelor. În Fineguide, contactele, companiile și oportunitățile se importă dintr-un fișier XLSX, XLS, CSV sau TSV, din <strong>Contacte → Import / Export</strong> și din butonul <strong>Importați</strong> de la companii și oportunități.',
          },
          { h3: 'Din Excel' },
          {
            p: 'Încărcați tabelul așa cum e. Fineguide găsește singur rândul cu titlurile, chiar dacă deasupra e un titlu, și propune pentru fiecare coloană câmpul potrivit, recunoscând denumirile în română, rusă și engleză: <em>Denumire, Companie, Cod fiscal, IDNO, CUI, Responsabil, Etapa, Pâlnie, Suma, Valuta, Motiv pierdere</em> sau <em>Компания, Название, ИНН, Ответственный, Этап, Воронка, Сумма, Валюта, Причина проигрыша</em>. Coloanele pe care nu le recunoaște le potriviți dumneavoastră, inclusiv cu câmpurile personalizate.',
          },
          {
            p: 'Înainte să scrie ceva, importul vă arată ce va face cu fiecare rând: creează o fișă nouă, actualizează una existentă (cu fiecare câmp, de la ce valoare la ce valoare), o lasă neschimbată sau refuză rândul, cu motivul spus pe înțeles. Importul rulează în fundal, iar la final vedeți rezultatul.',
          },
          { h3: 'Din Bitrix24, amoCRM sau alt CRM' },
          {
            p: 'Exportați clienții, companiile și oportunitățile din sistemul vechi într-un fișier Excel sau CSV și importați-l în Fineguide. Oportunitățile își păstrează pâlnia și etapa (după nume), statusul (deschisă, câștigată, pierdută), responsabilul (după email sau nume complet), datele de câștig sau pierdere și motivul pierderii. Exporturile din Pipedrive sunt recunoscute direct. Coloana cu ID-ul din sistemul vechi se păstrează: dacă importați din nou același fișier, fișele existente se actualizează în loc să se dubleze.',
          },
          { h3: 'Din 1C' },
          {
            p: '1C rămâne programul de contabilitate, iar CRM-ul se leagă de el prin <strong>API-ul REST Fineguide</strong> sau printr-un flux <strong>n8n</strong> (inclus în Fineguide): de exemplu, la o oportunitate câștigată, fluxul trimite datele clientului către 1C, sau aduce zilnic din 1C lista de clienți activi. ID-urile externe fac ca sincronizarea să poată rula din nou fără dubluri.',
          },
          {
            p: 'Sfat: începeți cu un import mic, de 20 – 30 de rânduri, verificați rezultatul, apoi încărcați restul. Iar înainte de import, curățați coloanele pe care nu le mai folosește nimeni: un CRM nou e ocazia să nu mutați dezordinea veche.',
          },
        ],
      },
      {
        id: 'echipa-acces',
        h2: 'Echipa, rolurile și cine ce vede',
        blocks: [
          {
            p: 'Într-o organizație Fineguide fiecare om are un rol: <strong>Proprietar, Manager</strong> sau <strong>Membru</strong>. Pe lângă rol, stabiliți accesul: <em>doar vizualizare</em>, <em>poate modifica</em> (fără să șteargă) sau <em>acces complet</em>, ori separat pe fiecare modul (CRM, asistenți AI, fluxuri de lucru, Voice QA și altele), cu drept de a vedea, de a modifica și de a șterge. Oamenii se grupează în departamente, cu rolul lor în fiecare.',
          },
          {
            p: 'Echipa discută direct pe fișă: comentarii cu @menționări pe contacte, oportunități și sarcini, iar cronologia arată cine ce a schimbat și când. Pentru apeluri, puteți hotărî ca un operator să vadă în Voice QA doar apelurile lui.',
          },
        ],
      },
      {
        id: 'facturi',
        h2: 'Facturi direct din CRM',
        blocks: [
          {
            p: 'În secțiunea <strong>Facturi</strong> emiteți facturi pentru o companie sau un contact, direct de pe fișa lor: liniile, TVA-ul, datele firmei dumneavoastră, IBAN-ul și numerotarea se completează o singură dată în setări. Factura pleacă din căsuța dvs. de email, cu PDF-ul atașat, iar răspunsul clientului ajunge în același fir. Pentru clienții facturați lunar, un plan de facturare creează factura la data stabilită și fie o trimite singur, fie așteaptă aprobarea dumneavoastră. Facturile neplătite la termen apar singure ca restante. Detalii în <a href="/blog/crm-invoicing-recurring-invoices/" class="underline underline-offset-4 hover:text-[var(--color-primary)]">articolul despre facturare</a>.',
          },
        ],
      },
      {
        id: 'cum-alegi',
        h2: 'Cum alegeți un CRM în Moldova: 9 întrebări de pus',
        blocks: [
          {
            p: 'Comparațiile între programe CRM se pierd ușor în liste lungi de funcții. Întrebările de mai jos sunt cele care contează pentru o firmă din Moldova sau România, indiferent ce program alegeți.',
          },
          {
            ol: [
              '<strong>Lucrează în limba echipei?</strong> Dacă jumătate din colegi preferă rusa și jumătate româna, interfața trebuie să existe în ambele. În Fineguide, fiecare își alege limba.',
              '<strong>Primește mesajele de pe canalele clienților dumneavoastră?</strong> Verificați WhatsApp, Telegram, Instagram, Messenger și chatul de pe site, nu doar emailul.',
              '<strong>Răspunde cineva la mesaje când echipa nu e la birou?</strong> Un asistent AI care răspunde noaptea și în weekend, în română și rusă, păstrează clientul până dimineață.',
              '<strong>Cât de ușor importați datele de acum?</strong> Cereți să vedeți importul pe fișierul dvs. real, cu coloanele dvs.',
              '<strong>Se leagă de ce folosiți deja?</strong> 1C, magazinul online, telefonia: prin API, webhook-uri sau n8n.',
              '<strong>Cât costă cu adevărat?</strong> Uitați-vă la prețul pentru toată echipa, nu la prețul „de la”, și la ce se plătește separat. Fineguide se facturează în euro pentru firmele din Moldova și România.',
              '<strong>Puteți începe fără contract?</strong> Un plan gratuit sau o perioadă de probă vă arată în câteva zile dacă echipa chiar îl folosește.',
              '<strong>Cine ce vede?</strong> Roluri și acces pe module, ca operatorul să nu vadă rapoartele financiare, iar contabilul să nu mute oportunități.',
              '<strong>Datele ies la fel de ușor cum intră?</strong> Export în CSV și API, ca să nu rămâneți blocați într-un program.',
            ],
          },
          {
            p: 'Pentru comparații detaliate, cu fiecare fapt despre celelalte programe luat de pe site-ul lor, vedeți <a href="/ro/compare/bitrix24/" class="underline underline-offset-4 hover:text-[var(--color-primary)]">Fineguide și Bitrix24</a>, <a href="/ro/compare/kommo-amocrm/" class="underline underline-offset-4 hover:text-[var(--color-primary)]">Fineguide și Kommo / amoCRM</a> și <a href="/ro/best/ai-crm/" class="underline underline-offset-4 hover:text-[var(--color-primary)]">cele mai bune CRM-uri cu AI</a>.',
          },
        ],
      },
      {
        id: 'implementare',
        h2: 'Implementarea CRM în 7 pași',
        blocks: [
          {
            p: 'O implementare CRM nu trebuie să dureze luni. Pentru o firmă mică sau medie, pașii de mai jos se fac în câteva zile, iar cei mai mulți îi face echipa dumneavoastră, fără programatori.',
          },
          {
            ol: [
              '<strong>Desenați pâlnia pe hârtie.</strong> Ce etape parcurge un client de la primul mesaj la plată? Cinci – șapte etape ajung de obicei.',
              '<strong>Creați pâlnia în Setări</strong>, cu probabilitatea fiecărei etape și motivele de câștig și de pierdere pe care vreți să le vedeți în rapoarte.',
              '<strong>Adăugați câmpurile dumneavoastră</strong> (de exemplu „Oraș”, „Sursă”, „Produs dorit”) la contacte, companii și oportunități.',
              '<strong>Importați datele</strong> din Excel sau din CRM-ul vechi, întâi un fișier mic de probă.',
              '<strong>Conectați canalele</strong>: WhatsApp, Telegram, Instagram, Facebook, chatul de pe site și căsuța de email.',
              '<strong>Puneți asistentul AI la lucru</strong>: îi dați site-ul și documentele, alegeți ce date să adune și când să predea conversația unui om.',
              '<strong>Invitați echipa</strong>, cu rolul și accesul fiecăruia, și stabiliți o regulă simplă: orice client nou și orice promisiune intră în CRM.',
            ],
          },
        ],
      },
      {
        id: 'exemplu',
        h2: 'Exemplu: un showroom de mobilă din Chișinău',
        blocks: [
          {
            p: '<em>Un exemplu ilustrativ, cu o firmă imaginară.</em> Un showroom de mobilă din Chișinău are patru vânzători și primește cereri pe Instagram, pe WhatsApp și din chatul de pe site, în română și în rusă. Până acum, fiecare vânzător își ținea clienții în telefon, iar seara se pierdeau mesajele.',
          },
          {
            ol: [
              'Duminică seara, o clientă scrie în rusă pe Instagram: vrea o canapea extensibilă și întreabă de livrare. Asistentul AI îi răspunde în rusă, din catalogul și condițiile de livrare încărcate, îi cere numele, numărul de telefon și orașul și creează oportunitatea „Canapea extensibilă” în etapa „Cerere nouă”.',
              'Clienta cere să fie sunată luni. Asistentul programează o sarcină de revenire pentru dimineață.',
              'Luni la 9:00, vânzătorul vede sarcina în calendar, deschide fișa și citește toată conversația. Sună, stabilește modelul și mută oportunitatea în „Ofertă trimisă”.',
              'Miercuri clienta revine pe WhatsApp, de pe același număr. Mesajul ajunge pe aceeași fișă, iar vânzătorul continuă fără să întrebe nimic de la capăt.',
              'La plată, oportunitatea devine „Câștigată”, cu motivul ales din listă. Un flux de lucru creează automat sarcina de livrare pe tabla „Livrări”.',
              'La sfârșit de lună, tabloul de bord arată câte cereri au venit de pe Instagram față de WhatsApp, câte s-au transformat în vânzări și de ce s-au pierdut celelalte.',
            ],
          },
          {
            p: 'Nimic din acest scenariu nu cere programare: pâlnia, câmpurile, asistentul, canalele și fluxul de livrare se configurează din aplicație.',
          },
        ],
      },
      {
        id: 'pe-domenii',
        h2: 'CRM pe domenii: cum îl folosesc firmele din Moldova',
        blocks: [
          {
            p: 'Un CRM bun nu arată la fel în fiecare firmă. Pâlnia, câmpurile și canalele se potrivesc după cum vindeți. Iată cum arată configurarea în domeniile care caută cel mai des un program CRM în Moldova. Exemplele sunt ilustrative, nu clienți reali.',
          },
          { h3: 'Clinici și cabinete stomatologice' },
          {
            p: 'Pacienții scriu pe Instagram și pe WhatsApp seara, după program. Asistentul AI răspunde la întrebările despre servicii și pregătire, din documentele clinicii, și notează numele, telefonul și procedura dorită. Recepția găsește dimineața oportunitățile pe etapele <em>Cerere nouă → Consultație programată → Plan de tratament → Tratament început</em>, iar sarcinile de revenire apar și în Google Calendar.',
          },
          { h3: 'Imobiliare' },
          {
            p: 'Un agent ține zeci de cumpărători și de proprietari în paralel. Pe fișa contactului stau bugetul, sectorul (Botanica, Centru, Râșcani) și tipul de locuință, în câmpuri personalizate după care se poate filtra. Etichetele separă cumpărătorii de chiriași, iar comentariile cu @menționări mută clientul de la un agent la altul fără să se piardă istoricul vizionărilor.',
          },
          { h3: 'Service auto și piese' },
          {
            p: 'Clientul sună sau scrie pe Telegram cu numărul mașinii și problema. O tablă de sarcini „Atelier” cu coloanele <em>Programat, În lucru, Gata de predare</em> arată ce se întâmplă cu fiecare mașină, iar oportunitatea ține valoarea lucrării. După predare, un flux de lucru creează automat o sarcină de revenire cu termenul peste șase luni, pentru revizie.',
          },
          { h3: 'Magazine online și showroom-uri' },
          {
            p: 'Comenzile vin din chatul de pe site, din Direct și din comentariile de pe Facebook. Fiecare conversație devine contact cu canalul păstrat, iar întrebările repetate (livrare, garanție, mărimi) le preia asistentul. Raportul „de unde vin oportunitățile noi” vă spune pe ce canal merită să investiți în reclamă.',
          },
          { h3: 'Școli, cursuri și centre de instruire' },
          {
            p: 'Părinții și cursanții întreabă de orar, nivel și locuri libere, în română și în rusă. Asistentul răspunde în limba în care i se scrie, iar pâlnia <em>Cerere → Test de nivel → Grupă propusă → Înscris</em> arată câte cereri se pierd între test și înscriere. Etichetele pe grupe și pe semestre fac ușoară o campanie de reînscriere.',
          },
          { h3: 'Distribuție și vânzări B2B' },
          {
            p: 'Aici contează compania mai mult decât persoana: codul fiscal IDNO pe fișa companiei, mai multe persoane de contact la același client, oportunități lungi cu probabilitate și dată de închidere. 1C rămâne pentru facturile fiscale și stocuri, iar CRM-ul arată ce oferte sunt deschise, cine trebuie sunat săptămâna asta și de ce s-au pierdut ultimele contracte.',
          },
          {
            p: 'Indiferent de domeniu, regula e aceeași: începeți cu o singură pâlnie și cu canalele pe care vă scriu deja clienții, apoi adăugați automatizări după ce echipa lucrează zilnic în CRM. Pentru comparații detaliate cu sistemele populare, vedeți <a href="/ro/compare/bitrix24/" class="underline underline-offset-4 hover:text-[var(--color-primary)]">Fineguide vs Bitrix24</a> și <a href="/ro/compare/kommo-amocrm/" class="underline underline-offset-4 hover:text-[var(--color-primary)]">Fineguide vs Kommo (amoCRM)</a>.',
          },
        ],
      },
      {
        id: 'greseli',
        h2: 'Greșeli care opresc un CRM după prima lună',
        blocks: [
          {
            ul: [
              '<strong>Prea multe câmpuri obligatorii.</strong> Dacă un vânzător are nevoie de cinci minute ca să salveze un client, nu-l mai salvează. Începeți cu puține câmpuri și adăugați pe parcurs.',
              '<strong>Pâlnia copiată din alt business.</strong> Etapele trebuie să descrie cum vindeți dumneavoastră, nu cum vinde un exemplu din internet.',
              '<strong>Canalele lăsate pe dinafară.</strong> Dacă WhatsApp-ul rămâne în telefonul personal, CRM-ul vede doar jumătate din clienți.',
              '<strong>Datele vechi mutate fără curățenie.</strong> Dublurile și coloanele moarte din Excel devin dubluri și câmpuri moarte în CRM.',
              '<strong>Nimeni nu se uită la rapoarte.</strong> Fixați o întâlnire scurtă pe săptămână în fața tabloului de bord: oportunitățile care stau pe loc ies singure la iveală.',
              '<strong>Fără regula „dacă nu e în CRM, nu există”.</strong> Un CRM ținut doar de jumătate din echipă nu arată adevărul nimănui.',
            ],
          },
        ],
      },
      {
        id: 'pret',
        h2: 'Cât costă un CRM cu AI',
        blocks: [
          {
            p: 'Planul gratuit Fineguide include CRM-ul pentru dumneavoastră și încă un coleg, fără card, iar lucrul cu contacte, oportunități și sarcini nu consumă credite. Planurile plătite adaugă locuri în echipă, credite lunare pentru AI, colectarea datelor de către asistenți și fluxuri de lucru. Firmele din Moldova și România plătesc în euro. Toate detaliile sunt pe <a href="/ro/pricing/" class="underline underline-offset-4 hover:text-[var(--color-primary)]">pagina de prețuri</a>.',
          },
          {
            p: 'Aveți întrebări înainte să începeți? <a href="/ro/schedule-demo/" class="underline underline-offset-4 hover:text-[var(--color-primary)]">Programați un demo</a> sau scrieți-ne de pe <a href="/ro/contact/" class="underline underline-offset-4 hover:text-[var(--color-primary)]">pagina de contact</a>: vorbim română, rusă și engleză, iar clienții din Moldova au și un număr local.',
          },
        ],
      },
    ],
  },

  ru: {
    eyebrow: 'Руководство',
    heading: 'CRM-система для бизнеса в Молдове: полное руководство',
    lead:
      'Что такое CRM, кому она нужна, как выбрать CRM-систему и как перенести данные из Excel, Bitrix24, amoCRM или 1С, ничего не потеряв. С настоящими экранами Fineguide и разобранным примером.',
    contents: 'Содержание',
    shotNote: 'Настоящий экран Fineguide с демонстрационными данными.',
    sections: [
      {
        id: 'chto-takoe-crm',
        h2: 'Что такое CRM простыми словами',
        blocks: [
          {
            p: 'CRM (или, как часто пишут, «срм») — это <em>Customer Relationship Management</em>, управление отношениями с клиентами. На практике CRM-система — это программа, в которой компания хранит всё, что знает о клиентах: кто они, что спрашивали, что им пообещали, что они купили, кто из команды ими занимается и каким будет следующий шаг. CRM заменяет блокнот, таблицу Excel и память каждого менеджера одной карточкой клиента, которую видит вся команда.',
          },
          {
            p: 'Разница становится заметна уже на второй неделе. Без CRM клиент, который написал в Instagram, на следующий день позвонил, а через неделю отправил письмо, оказывается в трёх местах у трёх разных людей. С CRM все три обращения попадают в одну карточку с полной историей, и менеджер, который подхватывает клиента, с первой секунды видит всё.',
          },
          {
            p: 'В любой CRM-системе есть четыре основы: <strong>контакты и компании</strong> (клиентская база), <strong>сделки</strong> (продажи в работе, по этапам воронки), <strong>задачи</strong> (кто что делает и к какому сроку) и <strong>отчёты</strong> (сколько продано и где теряются клиенты). CRM с ИИ добавляет пятую: ассистентов, которые сами общаются с клиентами и поддерживают карточку в актуальном виде.',
          },
        ],
      },
      {
        id: 'komu-nuzhna',
        h2: 'Кому нужна CRM: 8 явных признаков',
        blocks: [
          {
            p: 'Решает не размер компании, а то, как она работает с клиентами. Салону с тремя сотрудниками, который получает 40 сообщений в день в Instagram, CRM нужна больше, чем заводу с пятью крупными клиентами. Если вы узнали хотя бы три признака из списка, CRM окупится.',
          },
          {
            ol: [
              'Клиенты пишут в разные каналы (WhatsApp, Telegram, Instagram, Facebook, сайт, телефон), и никто не видит всю переписку в одном месте.',
              'Когда менеджер уходит в отпуск или из компании, его клиенты «уходят» вместе с ним, потому что история была в его телефоне или в его Excel.',
              'Нельзя быстро ответить, сколько сейчас открытых предложений, на какую сумму и какие из них стоят на месте вторую неделю.',
              'Клиент звонит повторно и объясняет свою проблему с самого начала.',
              'Обещанные звонки забываются: «перезвоню в понедельник» так и остаётся обещанием.',
              'Отчёт о продажах собирается вручную в конце месяца из нескольких таблиц.',
              'Один и тот же человек записан в базе трижды, с разными номерами и почтой.',
              'Вы отвечаете на сообщения ночью и в выходные, потому что иначе клиент уйдёт к конкуренту.',
            ],
          },
          {
            p: 'CRM нужна не только отделу продаж. Поддержка ведёт в ней обращения и жалобы, маркетинг видит, откуда приходят клиенты, а руководитель — всю работу на одной панели.',
          },
        ],
      },
      {
        id: 'crm-excel-erp',
        h2: 'CRM, Excel или ERP (1С): в чём разница',
        blocks: [
          {
            p: 'Многие компании в Молдове ведут клиентов в Excel, а бухгалтерию и склад — в 1С. Естественный вопрос: нужна ли тогда CRM? Ответ зависит от того, для чего создана каждая программа.',
          },
          {
            table: {
              head: ['', 'Excel', 'CRM', 'ERP / 1С'],
              rows: [
                ['Для чего', 'Расчёты и списки', 'Работа с клиентом от первого сообщения до продажи и после', 'Бухгалтерия, склад, фискальные документы, зарплата'],
                ['Кто работает', 'Обычно один человек', 'Продажи, поддержка, маркетинг, руководство', 'Бухгалтерия и снабжение'],
                ['История переписки', 'Нет', 'Все сообщения, письма и звонки в карточке клиента', 'Не её задача'],
                ['Напоминания и задачи', 'Вручную', 'Задачи со сроком, ответственным и календарём', 'Ограниченно'],
                ['Совместная работа', 'Версии перезаписывают друг друга', 'Вся команда в реальном времени, с правами по ролям', 'Да, для учёта'],
              ],
            },
          },
          {
            p: 'Коротко: Excel не помнит переписку, а 1С создавалась не для неё. CRM работает раньше них — там, где вы общаетесь с клиентом, и может передавать им нужные данные. От 1С отказываться не нужно — её можно связать с CRM (подробнее ниже, в разделе о переносе данных).',
          },
        ],
      },
      {
        id: 'ii-v-crm',
        h2: 'Что даёт CRM искусственный интеллект',
        blocks: [
          {
            p: 'В обычной CRM данные вносят люди, а программа их хранит. В CRM с ИИ часть работы берёт на себя ассистент. В Fineguide это конкретные вещи, а не кнопка «сгенерировать текст»:',
          },
          {
            ul: [
              '<strong>ИИ-ассистенты отвечают клиентам</strong> в чате на сайте, в WhatsApp, Telegram, Instagram и Messenger — на том языке, на котором пишет клиент, по вашим документам и страницам сайта. Каждый, кто написал, становится контактом в CRM, а его аккаунт в мессенджере сохраняется в карточке.',
              '<strong>Данные заполняются сами.</strong> На платных тарифах ассистент прямо в диалоге собирает имя, телефон, почту и поля, которые вы выберете (бюджет, товар, город), и записывает их в сделку в CRM.',
              '<strong>Обещанные звонки не теряются.</strong> Если клиент просит перезвонить, ассистент ставит команде задачу на обратный звонок.',
              '<strong>Персональный агент</strong> в приложении отвечает на вопросы о ваших данных («какие сделки стоят на месте две недели?») и вносит изменения, о которых вы просите, с вашими правами. Прежде чем что-то отправить наружу, например письмо, он спрашивает вас.',
              '<strong>Сценарии с ИИ</strong> классифицируют, кратко пересказывают и извлекают данные из переписки и писем, а затем создают задачи, ставят теги или переводят сделку на другой этап.',
              '<strong>Звонки получают оценку.</strong> Если вы пользуетесь Voice QA, каждый звонок контакта появляется в его карточке с оценкой качества.',
              '<strong>ChatGPT, Claude и другие ИИ-приложения</strong> подключаются к вашей CRM через MCP-сервер Fineguide — это более 300 действий, и каждое выполняется с правами того, кто подключился.',
            ],
          },
          fig(
            'personal-agent-panel',
            840,
            1441,
            'Панель персонального агента рядом со страницей сделок: «Чем помочь?» и вопросы, с которых можно начать',
            'Персональный агент открыт рядом со страницей, на которой вы находитесь: спросите о данных или попросите что-то изменить.',
            [420, 840],
          ),
        ],
      },
      {
        id: 'kak-vyglyadit',
        h2: 'Как выглядит CRM Fineguide',
        blocks: [
          {
            p: 'В меню CRM восемь разделов: <strong>Панель управления, Контакты, Компании, Дубликаты, Задачи, Сделки, Счета, Отчёты</strong>, а также <strong>Настройки</strong>. Интерфейс приложения есть на русском и на румынском, поэтому каждый сотрудник работает на своём языке.',
          },
          { h3: 'Сделки: воронка продаж' },
          {
            p: 'У каждой сделки есть сумма, валюта, вероятность, ожидаемая дата закрытия и ответственный. Сделки видны на доске (колонки по этапам, карточку можно перетащить мышью) или в таблице. Воронок может быть несколько — например, для новых продаж и для продлений, у каждой свои этапы.',
          },
          fig('crm-deal-board', 1600, 900, 'Доска сделок в Fineguide с этапами New, Qualified, Proposal, Negotiation и Won и карточками сделок', 'Сделки на доске по этапам, с суммой каждой колонки.'),
          {
            p: 'На странице сделки — шкала этапов, следующий шаг (и не просрочен ли он), сумма, вероятность, участники, ваши поля, теги и комментарии команды. Вкладки <strong>Хронология, Задачи, Письма и Чаты</strong> собирают всё, что с ней происходило.',
          },
          fig('crm-deal-page', 1600, 1000, 'Страница сделки в Fineguide со шкалой этапов, следующим шагом, суммой, вероятностью и вкладками истории', 'Страница сделки: этап, следующий шаг, сумма и вся история.'),
          { h3: 'Контакты и компании' },
          {
            p: 'У контакта хранятся все номера телефонов, почта и аккаунты в мессенджерах. У компании есть отдельное поле для фискального кода (IDNO в Молдове), так что по нему можно искать и импортировать. Один человек может относиться к нескольким компаниям, а Fineguide в фоне ищет одного и того же человека, записанного дважды, и показывает пары в разделе <strong>Дубликаты</strong>, чтобы объединение подтвердил человек.',
          },
          fig('crm-contacts-list', 1600, 844, 'Список контактов в Fineguide с именем, почтой, телефонами, компанией, тегами, сделками и задачами', 'Контакты с тегами, сделками и задачами, кнопка Import / Export.'),
          fig('crm-companies-list', 1600, 778, 'Список компаний в Fineguide с колонкой Tax ID для фискального кода', 'Компании с фискальным кодом в отдельной колонке.'),
          { h3: 'Задачи и панель управления' },
          {
            p: 'Задачи живут на досках, которые вы называете сами («Продажи», «Доставка», «Жалобы»), с приоритетом, сроком, длительностью и ответственным, и синхронизируются с Google Календарём в обе стороны. Панель управления показывает выигранную выручку, открытую воронку, взвешенный прогноз, долю выигранных сделок, средний срок до продажи, откуда приходят новые сделки и почему они проигрываются.',
          },
          fig('crm-tasks-board', 1600, 933, 'Доска задач в Fineguide с колонками To do, In progress и Done', 'Задачи на доске: приоритет, срок и клиент, к которому они относятся.'),
          fig('crm-dashboard', 1600, 1428, 'Панель управления CRM в Fineguide с выручкой, открытой воронкой, взвешенным прогнозом и причинами проигрыша', 'Панель управления: сколько продано, что впереди и почему сделки проигрываются.'),
        ],
      },
      {
        id: 'kanaly',
        h2: 'Мессенджеры и каналы клиентов — в одной CRM',
        blocks: [
          {
            p: 'В Молдове клиенты не заполняют формы: они пишут в WhatsApp и Telegram, в Direct в Instagram, в Messenger, в чат на сайте или звонят. CRM, которая не получает эти сообщения, заставляет копировать всё вручную. В Fineguide каналы подключаются прямо на странице ассистента, в разделе <strong>Подключить приложения</strong>:',
          },
          {
            ul: [
              '<strong>WhatsApp Business</strong>: сообщения попадают в общий ящик и в карточку клиента.',
              '<strong>Telegram</strong>: как бот или с аккаунта пользователя Telegram.',
              '<strong>Instagram</strong>: личные сообщения и комментарии.',
              '<strong>Facebook</strong>: диалоги в Messenger и комментарии на странице.',
              '<strong>Чат на сайте</strong>: виджет с интерфейсом на 24 языках и голосовым режимом.',
              '<strong>Почта</strong>: ящики Google или любой ящик IMAP/SMTP, переписка раскладывается по карточкам клиентов.',
              '<strong>Телефон</strong>: ИИ-ассистенты на входящих и исходящих звонках, на ваших номерах, через SIP.',
            ],
          },
          {
            p: 'Первым отвечает ИИ-ассистент, а когда клиент просит человека или срабатывает ваше правило, диалог со всей историей переходит команде в раздел <strong>Сообщения</strong>. Из какого бы канала ни пришло сообщение, оно попадает в ту же карточку клиента.',
          },
          fig('assistant-connect-apps', 1600, 822, 'Страница подключения приложений ассистента Fineguide: Slack, WhatsApp, Telegram, Facebook, Instagram, amoCRM и Kommo', 'Каналы подключаются на странице ассистента.'),
          fig('messages-handover-website', 1600, 1411, 'Диалог из чата на сайте в Fineguide, который ИИ-ассистент передал сотруднику', 'Чат с сайта, который ассистент передал сотруднику вместе со всей историей.'),
        ],
      },
      {
        id: 'perenos',
        h2: 'Как перенести данные из Excel, Bitrix24, amoCRM или 1С',
        blocks: [
          {
            p: 'Больше всего при внедрении CRM боятся переноса данных. В Fineguide контакты, компании и сделки импортируются из файла XLSX, XLS, CSV или TSV: в разделе <strong>Контакты → Import / Export</strong> и кнопкой импорта у компаний и сделок.',
          },
          { h3: 'Из Excel' },
          {
            p: 'Загрузите таблицу как есть. Fineguide сам найдёт строку с заголовками, даже если над ней стоит название таблицы, и предложит для каждой колонки подходящее поле, узнавая названия на русском, румынском и английском: <em>Компания, Название, ИНН, Ответственный, Этап, Воронка, Сумма, Валюта, Причина проигрыша</em> или <em>Denumire, Companie, Cod fiscal, IDNO, Responsabil, Etapa, Suma, Valuta</em>. Колонки, которые он не узнал, вы сопоставите сами, в том числе со своими полями.',
          },
          {
            p: 'Прежде чем что-то записать, импорт показывает, что он сделает с каждой строкой: создаст новую карточку, обновит существующую (с каждым полем — было и стало), оставит без изменений или откажется, объяснив причину понятными словами. Импорт идёт в фоне, а в конце вы видите результат.',
          },
          { h3: 'Из Bitrix24, amoCRM или другой CRM' },
          {
            p: 'Выгрузите клиентов, компании и сделки из старой системы в файл Excel или CSV и импортируйте его в Fineguide. Сделки сохранят воронку и этап (по названию), статус (открыта, выиграна, проиграна), ответственного (по почте или полному имени), даты выигрыша или проигрыша и причину проигрыша. Выгрузки из Pipedrive распознаются сразу. Колонка с ID из старой системы сохраняется: если загрузить тот же файл ещё раз, существующие карточки обновятся, а не задвоятся.',
          },
          { h3: 'Из 1С' },
          {
            p: '1С остаётся учётной программой, а CRM связывается с ней через <strong>REST API Fineguide</strong> или сценарий <strong>n8n</strong> (он входит в Fineguide): например, при выигранной сделке сценарий передаёт данные клиента в 1С или каждый день забирает из 1С список активных клиентов. Благодаря внешним ID синхронизацию можно запускать повторно без дублей.',
          },
          {
            p: 'Совет: начните с небольшого файла на 20–30 строк, проверьте результат и только потом загружайте остальное. А перед импортом удалите колонки, которыми давно никто не пользуется: новая CRM — хороший повод не переносить старый беспорядок.',
          },
        ],
      },
      {
        id: 'komanda',
        h2: 'Команда, роли и права доступа',
        blocks: [
          {
            p: 'В организации Fineguide у каждого есть роль: <strong>Владелец, Менеджер</strong> или <strong>Участник</strong>. Кроме роли задаётся доступ: <em>только просмотр</em>, <em>можно изменять</em> (без удаления) или <em>полный доступ</em> — либо отдельно по каждому модулю (CRM, ИИ-агенты, сценарии, Voice QA и другие) с правом просмотра, изменения и удаления. Сотрудники объединяются в отделы, с ролью в каждом.',
          },
          {
            p: 'Команда обсуждает клиента прямо в карточке: комментарии с @упоминаниями у контактов, сделок и задач, а хронология показывает, кто и когда что изменил. Для звонков можно сделать так, чтобы оператор видел в Voice QA только свои разговоры.',
          },
        ],
      },
      {
        id: 'scheta',
        h2: 'Счета прямо из CRM',
        blocks: [
          {
            p: 'В разделе <strong>Счета</strong> вы выставляете счёт компании или контакту прямо из их карточки: позиции, НДС, реквизиты вашей компании, IBAN и нумерация заполняются один раз в настройках. Счёт уходит с вашего почтового ящика с PDF во вложении, а ответ клиента попадает в ту же переписку. Для клиентов с ежемесячной оплатой план выставления счетов создаёт счёт в нужный день и либо отправляет его сам, либо ждёт вашего подтверждения. Неоплаченные в срок счета сами становятся просроченными. Подробнее — в <a href="/blog/crm-invoicing-recurring-invoices/" class="underline underline-offset-4 hover:text-[var(--color-primary)]">статье о счетах</a> (на английском).',
          },
        ],
      },
      {
        id: 'kak-vybrat',
        h2: 'Как выбрать CRM-систему в Молдове: 9 вопросов',
        blocks: [
          {
            p: 'В сравнениях CRM легко утонуть в длинных списках функций. Вопросы ниже — те, что действительно важны для компании в Молдове, какую бы программу вы ни выбрали.',
          },
          {
            ol: [
              '<strong>Работает ли она на языке команды?</strong> Если половина сотрудников предпочитает русский, а половина румынский, интерфейс нужен на обоих. В Fineguide каждый выбирает свой язык.',
              '<strong>Получает ли она сообщения из каналов ваших клиентов?</strong> Проверьте WhatsApp, Telegram, Instagram, Messenger и чат на сайте, а не только почту.',
              '<strong>Кто отвечает, когда команды нет на месте?</strong> ИИ-ассистент, который отвечает ночью и в выходные на русском и румынском, удержит клиента до утра.',
              '<strong>Насколько легко перенести текущие данные?</strong> Попросите показать импорт на вашем реальном файле, с вашими колонками.',
              '<strong>Связывается ли она с тем, чем вы уже пользуетесь?</strong> 1С, интернет-магазин, телефония — через API, вебхуки или n8n.',
              '<strong>Сколько она стоит на самом деле?</strong> Смотрите на цену для всей команды, а не на цену «от», и на то, что оплачивается отдельно. Fineguide выставляет счета в евро компаниям из Молдовы и Румынии.',
              '<strong>Можно ли начать без договора?</strong> Бесплатный тариф или пробный период за несколько дней покажут, будет ли команда ею пользоваться.',
              '<strong>Кто что видит?</strong> Роли и доступ по модулям — чтобы оператор не видел финансовые отчёты, а бухгалтер не двигал сделки.',
              '<strong>Так же ли легко данные выходят, как входят?</strong> Выгрузка в CSV и API, чтобы не оказаться привязанным к одной программе.',
            ],
          },
          {
            p: 'Подробные сравнения, где каждый факт о других программах взят с их собственного сайта: <a href="/ru/compare/bitrix24/" class="underline underline-offset-4 hover:text-[var(--color-primary)]">Fineguide и Битрикс24</a>, <a href="/ru/compare/kommo-amocrm/" class="underline underline-offset-4 hover:text-[var(--color-primary)]">Fineguide и Kommo / amoCRM</a> и <a href="/ru/best/ai-crm/" class="underline underline-offset-4 hover:text-[var(--color-primary)]">лучшие CRM с ИИ</a>.',
          },
        ],
      },
      {
        id: 'vnedrenie',
        h2: 'Внедрение CRM за 7 шагов',
        blocks: [
          {
            p: 'Внедрение CRM не обязательно растягивается на месяцы. Для малого и среднего бизнеса эти шаги занимают несколько дней, и большую часть ваша команда сделает сама, без программистов.',
          },
          {
            ol: [
              '<strong>Нарисуйте воронку на бумаге.</strong> Какие этапы проходит клиент от первого сообщения до оплаты? Обычно хватает пяти–семи.',
              '<strong>Создайте воронку в Настройках</strong> — с вероятностью для каждого этапа и причинами выигрыша и проигрыша, которые хотите видеть в отчётах.',
              '<strong>Добавьте свои поля</strong> (например, «Город», «Источник», «Нужный товар») к контактам, компаниям и сделкам.',
              '<strong>Импортируйте данные</strong> из Excel или старой CRM, сначала небольшой пробный файл.',
              '<strong>Подключите каналы</strong>: WhatsApp, Telegram, Instagram, Facebook, чат на сайте и почтовый ящик.',
              '<strong>Запустите ИИ-ассистента</strong>: дайте ему сайт и документы, выберите, какие данные собирать и когда передавать диалог человеку.',
              '<strong>Пригласите команду</strong> с ролью и доступом для каждого и введите простое правило: каждый новый клиент и каждое обещание — в CRM.',
            ],
          },
        ],
      },
      {
        id: 'primer',
        h2: 'Пример: мебельный салон в Кишинёве',
        blocks: [
          {
            p: '<em>Пример условный, компания вымышленная.</em> В мебельном салоне в Кишинёве работают четыре продавца, заявки приходят из Instagram, WhatsApp и чата на сайте, на русском и румынском. Раньше каждый продавец вёл клиентов в своём телефоне, а вечерние сообщения терялись.',
          },
          {
            ol: [
              'В воскресенье вечером клиентка пишет в Instagram по-румынски: ей нужен раскладной диван, и она спрашивает о доставке. ИИ-ассистент отвечает ей по-румынски по загруженному каталогу и условиям доставки, спрашивает имя, телефон и город и создаёт сделку «Раскладной диван» на этапе «Новая заявка».',
              'Клиентка просит перезвонить в понедельник. Ассистент ставит задачу на обратный звонок на утро.',
              'В понедельник в 9:00 продавец видит задачу в календаре, открывает карточку и читает всю переписку. Звонит, согласовывает модель и переводит сделку на этап «Предложение отправлено».',
              'В среду клиентка пишет в WhatsApp с того же номера. Сообщение попадает в ту же карточку, и продавец продолжает разговор, ничего не переспрашивая.',
              'После оплаты сделка становится «Выигранной», с причиной из списка. Сценарий автоматически создаёт задачу на доставку на доске «Доставка».',
              'В конце месяца панель управления показывает, сколько заявок пришло из Instagram и сколько из WhatsApp, сколько из них стали продажами и почему потеряны остальные.',
            ],
          },
          {
            p: 'Ничего из этого не требует программирования: воронка, поля, ассистент, каналы и сценарий доставки настраиваются в самом приложении.',
          },
        ],
      },
      {
        id: 'po-otraslyam',
        h2: 'CRM по отраслям: как её используют компании в Молдове',
        blocks: [
          {
            p: 'Хорошая CRM в каждой компании выглядит по-своему: воронка, поля и каналы подстраиваются под то, как вы продаёте. Ниже — как обычно настраивают CRM в отраслях, которые чаще всего ищут CRM-систему в Молдове. Примеры условные, это не реальные клиенты.',
          },
          { h3: 'Клиники и стоматологии' },
          {
            p: 'Пациенты пишут в Instagram и WhatsApp вечером, когда клиника уже закрыта. ИИ-ассистент отвечает на вопросы об услугах и подготовке к процедурам по документам клиники и записывает имя, телефон и нужную процедуру. Утром администратор видит сделки на этапах <em>Новая заявка → Консультация назначена → План лечения → Лечение начато</em>, а задачи на перезвон появляются и в Google Календаре.',
          },
          { h3: 'Недвижимость' },
          {
            p: 'Агент ведёт десятки покупателей и собственников одновременно. В карточке контакта — бюджет, район (Ботаника, Центр, Рышкановка) и тип жилья, в пользовательских полях, по которым можно фильтровать. Теги отделяют покупателей от арендаторов, а комментарии с @упоминаниями передают клиента от одного агента другому, не теряя историю показов.',
          },
          { h3: 'Автосервис и запчасти' },
          {
            p: 'Клиент звонит или пишет в Telegram с номером машины и описанием проблемы. Доска задач «Мастерская» с колонками <em>Записан, В работе, Готов к выдаче</em> показывает, что происходит с каждой машиной, а сделка хранит стоимость работ. После выдачи сценарий автоматически создаёт задачу на перезвон со сроком через полгода — напомнить о плановом ТО.',
          },
          { h3: 'Интернет-магазины и шоурумы' },
          {
            p: 'Заказы приходят из чата на сайте, из Direct и из комментариев в Facebook. Каждый разговор становится контактом с сохранённым каналом, а повторяющиеся вопросы (доставка, гарантия, размеры) берёт на себя ассистент. Отчёт «откуда приходят новые сделки» показывает, в какой канал стоит вкладывать рекламный бюджет.',
          },
          { h3: 'Школы, курсы и учебные центры' },
          {
            p: 'Родители и слушатели спрашивают о расписании, уровне и свободных местах — на русском и на румынском. Ассистент отвечает на том языке, на котором ему пишут, а воронка <em>Заявка → Тест на уровень → Предложена группа → Записан</em> показывает, сколько заявок теряется между тестом и записью. Теги по группам и семестрам упрощают кампанию по повторной записи.',
          },
          { h3: 'Дистрибуция и B2B-продажи' },
          {
            p: 'Здесь компания важнее отдельного человека: фискальный код IDNO в карточке компании, несколько контактных лиц у одного клиента, длинные сделки с вероятностью и ожидаемой датой закрытия. 1С остаётся для налоговых счетов и складского учёта, а CRM показывает, какие предложения открыты, кому нужно позвонить на этой неделе и почему сорвались последние контракты.',
          },
          {
            p: 'В любой отрасли правило одно: начните с одной воронки и с тех каналов, в которые клиенты уже пишут, а автоматизацию добавляйте, когда команда начнёт работать в CRM каждый день. Подробные сравнения с популярными системами — на страницах <a href="/ru/compare/bitrix24/" class="underline underline-offset-4 hover:text-[var(--color-primary)]">Fineguide и Bitrix24</a> и <a href="/ru/compare/kommo-amocrm/" class="underline underline-offset-4 hover:text-[var(--color-primary)]">Fineguide и Kommo (amoCRM)</a>.',
          },
        ],
      },
      {
        id: 'oshibki',
        h2: 'Ошибки, из-за которых CRM забрасывают через месяц',
        blocks: [
          {
            ul: [
              '<strong>Слишком много обязательных полей.</strong> Если продавцу нужно пять минут, чтобы сохранить клиента, он перестанет его сохранять. Начните с малого и добавляйте поля по ходу.',
              '<strong>Воронка, скопированная у чужого бизнеса.</strong> Этапы должны описывать то, как продаёте вы, а не пример из интернета.',
              '<strong>Каналы остались за бортом.</strong> Если WhatsApp живёт в личном телефоне, CRM видит только половину клиентов.',
              '<strong>Старые данные перенесли без чистки.</strong> Дубли и мёртвые колонки из Excel становятся дублями и мёртвыми полями в CRM.',
              '<strong>Отчёты никто не смотрит.</strong> Назначьте короткую еженедельную встречу перед панелью управления — застрявшие сделки станут видны сами.',
              '<strong>Нет правила «если этого нет в CRM, этого не было».</strong> CRM, которую ведёт половина команды, никому не показывает правду.',
            ],
          },
        ],
      },
      {
        id: 'stoimost',
        h2: 'Сколько стоит CRM с ИИ',
        blocks: [
          {
            p: 'Бесплатный тариф Fineguide включает CRM для вас и ещё одного сотрудника, без привязки карты, а работа с контактами, сделками и задачами не расходует кредиты. Платные тарифы добавляют места в команде, ежемесячные кредиты на ИИ, сбор данных ассистентами и сценарии. Компании из Молдовы и Румынии платят в евро. Все подробности — на <a href="/ru/pricing/" class="underline underline-offset-4 hover:text-[var(--color-primary)]">странице цен</a>.',
          },
          {
            p: 'Остались вопросы? <a href="/ru/schedule-demo/" class="underline underline-offset-4 hover:text-[var(--color-primary)]">Запишитесь на демо</a> или напишите нам со <a href="/ru/contact/" class="underline underline-offset-4 hover:text-[var(--color-primary)]">страницы контактов</a>: мы говорим по-русски, по-румынски и по-английски, а у клиентов из Молдовы есть местный номер.',
          },
        ],
      },
    ],
  },
};
