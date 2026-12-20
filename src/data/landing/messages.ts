/**
 * Messages & Inbox's landing page (/messages/, /ro/messages/, /ru/messages/), on the shared structure
 * (src/data/landing/types.ts).
 *
 * Claims are the ones the page already made (src/i18n/*.ts, messagesPage, audited and corrected): eight chat channels
 * (WhatsApp, Telegram, Instagram, Messenger, Slack, the website chat, amoCRM, Kommo) plus your own email over IMAP and
 * SMTP; one pull queue for unassigned and escalated conversations; department handover; collision detection; saved
 * replies; business hours; email rules by mailbox, sender or subject to a person, department or tag; each mailbox in a
 * department; a signature per person. The page must not claim per-mailbox reporting.
 * The handover settings are read off the real screen (assistant-human-handoff): a visitor asking for a person always
 * hands over, your own reasons in plain words, a message sent once on WhatsApp, Messenger, Instagram and Telegram, and
 * the chat going back to the assistant after a quiet spell (20 minutes by default).
 *
 * Price: the inbox uses no credits (src/i18n/en.ts pricingExplainer); an assistant reply is about 1 credit
 * (pricingPlans creditsNote: Starter about 3,000, Business about 8,000, Premium about 25,000 replies); a drafted email
 * reply costs 1 credit (UsageService.DRAFT_REPLY_CREDITS, backend .claude/rules/inbox.md). Seats from pricingPlans:
 * Free "You + 1 teammate" with 200 one-time credits, Starter "You + 3", Business "You + 5", Premium "You + 10".
 *
 * Proof: 1,500+ conversations answered by assistants in November 2026 (src/data/home.ts header); 8 chat channels
 * (the list above); 24 languages of the website chat's interface (messagesPage.channels, home.ts header); 0 credits
 * for your team's own replies (pricing copy above).
 */
import type { Lang } from '../../i18n/utils';
import { guideShot, type LandingCopy } from './types';

const S = {
  website: (alt: string) => guideShot('messages-handover-website', 1600, 1412, alt, { x: 0.17, y: 0.03, w: 0.83 }),
  channels: (alt: string) => guideShot('assistant-connect-apps', 1600, 823, alt, { x: 0.47, y: 0.33, w: 0.5 }),
  rules: (alt: string) => guideShot('assistant-human-handoff', 1600, 1112, alt, { x: 0.38, y: 0.15, w: 0.6 }),
  takeover: (alt: string) => guideShot('messages-handover-instagram', 1600, 1245, alt, { x: 0.17, y: 0.03, w: 0.83 }),
};

const en: LandingCopy = {
  meta: {
    title: 'Shared Inbox for WhatsApp, Chat and Email | Fineguide',
    description:
      'One shared inbox for eight chat channels, WhatsApp included, and your own email. The assistant answers what it can and hands over with the whole conversation. Your team’s replies use no credits.',
  },
  hero: {
    eyebrow: 'Messages & Inbox',
    title: 'No message left',
    titleAccent: ' in an app nobody checks.',
    subtitle:
      'WhatsApp, Telegram, Instagram, Messenger, Slack, your website chat, amoCRM and Kommo in one queue, with your email beside it. The assistant answers what it can, and when it hands over, a colleague already has the whole conversation and the customer record.',
    ctaPrimary: 'Start free',
    ctaSecondary: 'Book a demo',
    shot: S.website('The team inbox: conversations from the website, Instagram, Messenger and WhatsApp in one list, and a website chat the assistant handed to a colleague about a damaged delivery'),
  },
  how: {
    eyebrow: 'How it works',
    heading: 'The assistant answers first. Your team takes over when it matters.',
    body: 'You decide what the assistant handles and when a person steps in. Nobody has to watch eight apps to know what is waiting.',
    steps: [
      {
        title: 'Connect each channel once',
        body: 'Connect WhatsApp, Telegram, Instagram, Messenger, Slack, amoCRM or Kommo to your assistant, and put the chat widget on your site. From then on every message lands in the same queue, whichever app it came from.',
        shot: S.channels('Connecting apps to an assistant: Facebook Messenger and Instagram connected, Kommo ready to connect'),
      },
      {
        title: 'Decide when it hands over',
        body: 'A customer who asks for a person always reaches your team. Add your own reasons in plain words, such as a refund or a damaged delivery, and the message they get on WhatsApp, Messenger, Instagram and Telegram when it happens. If nobody on the team writes for a while, the chat goes back to the assistant.',
        shot: S.rules('The handover settings: always hand over when the visitor asks for a person, the team’s own reasons such as a damaged shipment or a refund, and the message sent when a colleague takes over'),
      },
      {
        title: 'A colleague picks it up with the whole thread',
        body: 'The chat waits in one queue until someone accepts it. They see everything the customer and the assistant said, with the customer record beside it, so nobody asks the same question twice.',
        shot: S.takeover('An Instagram chat taken over by a colleague: the assistant explains it is passing the customer on, and the colleague confirms the refund'),
      },
    ],
  },
  price: {
    eyebrow: 'What it costs',
    heading: 'Your team’s replies are free. The assistant’s cost about a credit each.',
    body: 'The inbox itself uses no credits. Credits pay for the assistant’s replies, about 1 credit each, and for an email reply drafted for you, 1 credit.',
    rows: [
      { plan: 1, covers: 'The inbox for you and 3 teammates, and about 3,000 assistant replies a month.' },
      { plan: 2, covers: 'The inbox for you and 5 teammates, and about 8,000 assistant replies a month.' },
      { plan: 3, covers: 'The inbox for you and 10 teammates, and about 25,000 assistant replies a month.' },
    ],
    note: 'The Free plan includes the inbox for you and one teammate, with 200 credits to try the assistant. On a paid plan you can add more people at any time, billed per seat each month.',
    link: 'See every plan',
  },
  proof: {
    eyebrow: 'In use',
    heading: 'Real conversations, in one queue.',
    facts: [
      { value: '1,500+', label: 'conversations answered by our assistants in November 2026' },
      { value: '8', label: 'chat channels in one queue, with your email beside them' },
      { value: '24', label: 'languages for the website chat’s interface' },
      { value: '0', label: 'credits for the replies your team writes' },
    ],
  },
  fits: {
    eyebrow: 'Part of one platform',
    heading: 'The conversation, the customer and the follow-up in one place.',
    body: 'The inbox is not a separate tool bolted on: the assistant that answers, the record it writes to and the work that follows are the same platform.',
    items: [
      { name: 'AI assistants', desc: 'The assistant that answers in every channel, from your documents, and knows when to hand over.', href: '/ai-assistants' },
      { name: 'CRM', desc: 'Everyone who writes becomes a contact, and each conversation and email thread sits on their record.', href: '/crm' },
      { name: 'Automations', desc: 'Workflows that sort new email to the right person, follow up after a resolved chat and raise tasks from conversations.', href: '/automations' },
    ],
  },
  closing: {
    heading: 'Put every channel in one queue.',
    body: 'Connect a channel, watch the assistant work, and take over whenever you want to.',
    ctaPrimary: 'Start free',
    ctaSecondary: 'Book a demo',
  },
};

const ro: LandingCopy = {
  meta: {
    title: 'Inbox comun pentru WhatsApp, chat și email | Fineguide',
    description:
      'Un singur inbox comun pentru opt canale de chat, inclusiv WhatsApp, și emailul dumneavoastră. Asistentul răspunde la ce poate și predă conversația întreagă unui coleg. Răspunsurile echipei nu consumă credite.',
  },
  hero: {
    eyebrow: 'Mesaje și Inbox',
    title: 'Niciun mesaj uitat',
    titleAccent: ' într-o aplicație pe care n-o verifică nimeni.',
    subtitle:
      'WhatsApp, Telegram, Instagram, Messenger, Slack, chatul de pe site, amoCRM și Kommo într-o singură coadă, cu emailul alături. Asistentul răspunde la ce poate, iar când predă conversația, colegul are deja în față toată discuția și fișa clientului.',
    ctaPrimary: 'Începeți gratuit',
    ctaSecondary: 'Programați o demonstrație',
    shot: S.website('Inboxul echipei: conversații de pe site, Instagram, Messenger și WhatsApp într-o singură listă și un chat de pe site predat de asistent unui coleg, despre o livrare deteriorată'),
  },
  how: {
    eyebrow: 'Cum funcționează',
    heading: 'Asistentul răspunde primul. Echipa preia când contează.',
    body: 'Dumneavoastră decideți ce face asistentul și când intervine un om. Nimeni nu mai urmărește opt aplicații ca să știe ce așteaptă.',
    steps: [
      {
        title: 'Conectați fiecare canal o singură dată',
        body: 'Conectați WhatsApp, Telegram, Instagram, Messenger, Slack, amoCRM sau Kommo la asistent și puneți widgetul de chat pe site. De atunci, fiecare mesaj ajunge în aceeași coadă, indiferent din ce aplicație vine.',
        shot: S.channels('Conectarea aplicațiilor la un asistent: Facebook Messenger și Instagram conectate, Kommo gata de conectare'),
      },
      {
        title: 'Decideți când predă conversația',
        body: 'Un client care cere un om ajunge întotdeauna la echipă. Adăugați propriile motive, în cuvinte simple, de exemplu o rambursare sau o livrare deteriorată, și mesajul pe care îl primește pe WhatsApp, Messenger, Instagram și Telegram când se întâmplă. Dacă nimeni din echipă nu scrie o vreme, chatul revine la asistent.',
        shot: S.rules('Setările de predare: predă întotdeauna când vizitatorul cere un om, motivele proprii ale echipei și mesajul trimis când preia un coleg'),
      },
      {
        title: 'Un coleg preia cu tot firul discuției',
        body: 'Chatul așteaptă într-o singură coadă până îl acceptă cineva. Colegul vede tot ce au spus clientul și asistentul, cu fișa clientului alături, așa că nimeni nu pune aceeași întrebare de două ori.',
        shot: S.takeover('Un chat Instagram preluat de un coleg: asistentul explică faptul că predă clientul, iar colegul confirmă rambursarea'),
      },
    ],
  },
  price: {
    eyebrow: 'Cât costă',
    heading: 'Răspunsurile echipei sunt gratuite. Cele ale asistentului costă cam un credit fiecare.',
    body: 'Inboxul în sine nu consumă credite. Creditele plătesc răspunsurile asistentului, aproximativ 1 credit fiecare, și un răspuns la email redactat pentru dumneavoastră, 1 credit.',
    rows: [
      { plan: 1, covers: 'Inboxul pentru dumneavoastră și 3 colegi, plus aproximativ 3.000 de răspunsuri ale asistentului pe lună.' },
      { plan: 2, covers: 'Inboxul pentru dumneavoastră și 5 colegi, plus aproximativ 8.000 de răspunsuri ale asistentului pe lună.' },
      { plan: 3, covers: 'Inboxul pentru dumneavoastră și 10 colegi, plus aproximativ 25.000 de răspunsuri ale asistentului pe lună.' },
    ],
    note: 'Planul Free include inboxul pentru dumneavoastră și un coleg, cu 200 de credite pentru a încerca asistentul. Pe un plan plătit puteți adăuga oricând alți oameni, fiecare loc fiind facturat lunar.',
    link: 'Vedeți toate planurile',
  },
  proof: {
    eyebrow: 'În uz',
    heading: 'Conversații reale, într-o singură coadă.',
    facts: [
      { value: '1.500+', label: 'conversații la care au răspuns asistenții noștri în noiembrie 2026' },
      { value: '8', label: 'canale de chat într-o singură coadă, cu emailul alături' },
      { value: '24', label: 'de limbi pentru interfața chatului de pe site' },
      { value: '0', label: 'credite pentru răspunsurile scrise de echipă' },
    ],
  },
  fits: {
    eyebrow: 'Parte dintr-o singură platformă',
    heading: 'Conversația, clientul și pasul următor, în același loc.',
    body: 'Inboxul nu este o unealtă separată adăugată pe lângă: asistentul care răspunde, fișa în care scrie și munca de după sunt aceeași platformă.',
    items: [
      { name: 'Asistenți AI', desc: 'Asistentul care răspunde pe fiecare canal, din documentele dumneavoastră, și știe când să predea conversația.', href: '/ai-assistants' },
      { name: 'CRM', desc: 'Oricine scrie devine contact, iar fiecare conversație și fir de email stă pe fișa lui.', href: '/crm' },
      { name: 'Automatizări', desc: 'Fluxuri de lucru care trimit emailurile noi la persoana potrivită, revin după un chat rezolvat și creează sarcini din conversații.', href: '/automations' },
    ],
  },
  closing: {
    heading: 'Puneți toate canalele într-o singură coadă.',
    body: 'Conectați un canal, urmăriți cum lucrează asistentul și preluați conversația oricând doriți.',
    ctaPrimary: 'Începeți gratuit',
    ctaSecondary: 'Programați o demonstrație',
  },
};

const ru: LandingCopy = {
  meta: {
    title: 'Общий ящик входящих для WhatsApp, чатов и почты | Fineguide',
    description:
      'Один общий ящик входящих для восьми каналов чата, включая WhatsApp, и вашей почты. Ассистент отвечает на то, что может, и передаёт сотруднику весь разговор. Ответы команды не тратят кредиты.',
  },
  hero: {
    eyebrow: 'Сообщения и входящие',
    title: 'Ни одного сообщения',
    titleAccent: ' в забытом приложении.',
    subtitle:
      'WhatsApp, Telegram, Instagram, Messenger, Slack, чат на сайте, amoCRM и Kommo в одной очереди, а рядом ваша почта. Ассистент отвечает на то, что может, а когда передаёт разговор, у коллеги уже перед глазами вся переписка и карточка клиента.',
    ctaPrimary: 'Начать бесплатно',
    ctaSecondary: 'Записаться на демо',
    shot: S.website('Входящие команды: разговоры с сайта, из Instagram, Messenger и WhatsApp в одном списке и чат с сайта о повреждённой доставке, который ассистент передал коллеге'),
  },
  how: {
    eyebrow: 'Как это работает',
    heading: 'Ассистент отвечает первым. Команда подключается, когда это важно.',
    body: 'Вы решаете, что берёт на себя ассистент и когда вступает человек. Никому не нужно следить за восемью приложениями, чтобы знать, что ждёт ответа.',
    steps: [
      {
        title: 'Подключите каждый канал один раз',
        body: 'Подключите к ассистенту WhatsApp, Telegram, Instagram, Messenger, Slack, amoCRM или Kommo и поставьте виджет чата на сайт. После этого каждое сообщение попадает в одну очередь, из какого бы приложения оно ни пришло.',
        shot: S.channels('Подключение приложений к ассистенту: Facebook Messenger и Instagram подключены, Kommo готов к подключению'),
      },
      {
        title: 'Решите, когда он передаёт разговор',
        body: 'Клиент, который просит человека, всегда попадает к команде. Добавьте свои причины простыми словами, например возврат денег или повреждённую доставку, и сообщение, которое клиент получит в WhatsApp, Messenger, Instagram и Telegram в этот момент. Если никто из команды какое-то время не пишет, чат возвращается к ассистенту.',
        shot: S.rules('Настройки передачи: всегда передавать, когда посетитель просит человека, собственные причины команды и сообщение, которое отправляется, когда подключается коллега'),
      },
      {
        title: 'Коллега подхватывает разговор целиком',
        body: 'Чат ждёт в одной очереди, пока его кто-то не примет. Коллега видит всё, что говорили клиент и ассистент, а рядом карточку клиента, поэтому никто не задаёт один и тот же вопрос дважды.',
        shot: S.takeover('Чат в Instagram, который принял коллега: ассистент объясняет, что передаёт клиента, а коллега подтверждает возврат'),
      },
    ],
  },
  price: {
    eyebrow: 'Сколько стоит',
    heading: 'Ответы команды бесплатны. Ответ ассистента стоит около кредита.',
    body: 'Сам ящик входящих не тратит кредиты. Кредиты оплачивают ответы ассистента, примерно 1 кредит за ответ, и черновик ответа на письмо, 1 кредит.',
    rows: [
      { plan: 1, covers: 'Входящие для вас и 3 коллег и примерно 3 000 ответов ассистента в месяц.' },
      { plan: 2, covers: 'Входящие для вас и 5 коллег и примерно 8 000 ответов ассистента в месяц.' },
      { plan: 3, covers: 'Входящие для вас и 10 коллег и примерно 25 000 ответов ассистента в месяц.' },
    ],
    note: 'Бесплатный тариф включает входящие для вас и одного коллеги и 200 кредитов, чтобы попробовать ассистента. На платном тарифе вы в любой момент можете добавить людей, каждое место оплачивается помесячно.',
    link: 'Все тарифы',
  },
  proof: {
    eyebrow: 'В работе',
    heading: 'Настоящие разговоры в одной очереди.',
    facts: [
      { value: '1 500+', label: 'разговоров, на которые ответили наши ассистенты в ноябре 2026' },
      { value: '8', label: 'каналов чата в одной очереди, а рядом ваша почта' },
      { value: '24', label: 'языка интерфейса чата на сайте' },
      { value: '0', label: 'кредитов за ответы, которые пишет ваша команда' },
    ],
  },
  fits: {
    eyebrow: 'Часть одной платформы',
    heading: 'Разговор, клиент и следующий шаг в одном месте.',
    body: 'Входящие не прикручены сбоку отдельным инструментом: ассистент, который отвечает, карточка, в которую он пишет, и работа после разговора находятся на одной платформе.',
    items: [
      { name: 'ИИ-ассистенты', desc: 'Ассистент, который отвечает в каждом канале по вашим документам и знает, когда передать разговор.', href: '/ai-assistants' },
      { name: 'CRM', desc: 'Каждый, кто пишет, становится контактом, а каждый разговор и цепочка писем лежат в его карточке.', href: '/crm' },
      { name: 'Автоматизация', desc: 'Сценарии, которые направляют новые письма нужному человеку, пишут клиенту после закрытого чата и создают задачи из разговоров.', href: '/automations' },
    ],
  },
  closing: {
    heading: 'Соберите все каналы в одну очередь.',
    body: 'Подключите канал, посмотрите, как работает ассистент, и подключайтесь к разговору, когда захотите.',
    ctaPrimary: 'Начать бесплатно',
    ctaSecondary: 'Записаться на демо',
  },
};

export function messagesLanding(lang: Lang): LandingCopy {
  return lang === 'ro' ? ro : lang === 'ru' ? ru : en;
}
