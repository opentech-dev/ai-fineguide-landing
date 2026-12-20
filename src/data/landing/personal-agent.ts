/**
 * The Personal Agent band (src/components/landing/PersonalAgentBand.astro): the agent inside the app, on the home
 * page and on each module page.
 *
 * Every claim is checked against the code (2026-12-20):
 * - On for every member of every organization in production (`PERSONAL_AGENT_FOR_EVERYONE: 'true'` in
 *   ai-backoffice-api build.configs/prod.config), unless the plan, the organization or the member turns it off
 *   (assistant/personal-agent-switch.ts).
 * - "Ask anything, or ask it to do something. It acts with your access." and "It sees the page you are on": the
 *   panel's own words (ai-workspace locales/en/personal-agent.json). It acts, and asks only before an outward step
 *   such as an email (preview/personal-agent.tsx, the runtime states). New accounts are set up with it (onboarding
 *   greeting, locales/en/onboarding.json).
 * - What it can do per page is its action catalog (mcp-server/mcp-catalog.generated.ts): assistants 42 actions
 *   (create, settings, websites, answers, custom actions), CRM 183 (records, pipelines, stages, fields, tasks),
 *   workflows 26 (create, from template, update, test, publish, turn on), and read only for calls (Voice QA),
 *   campaigns and phone lines (telephony test), with an inbox reply written as a draft. Workspace documents have no
 *   action, so the Workspace page has no band. Nothing here names a price: no charge for the agent is in the code.
 */
export type AgentPage = 'home' | 'ai-assistants' | 'voice-ai' | 'call-scoring' | 'campaigns' | 'crm' | 'messages' | 'automations' | 'mcp' | 'workspace';

export interface AgentCopy {
  eyebrow: string;
  asksLabel: string;
  note: string;
  alt: string;
  pages: Record<AgentPage, { heading: string; body: string; asks: string[] }>;
}

const en: AgentCopy = {
  eyebrow: 'Personal Agent',
  asksLabel: 'Things to ask it',
  note: 'It sees the page you are on and acts with your access, so it changes only what you could change yourself. Before anything goes out, such as an email, it asks you first.',
  alt: 'The Personal Agent panel beside the Deals page: “How can I help?”, with questions to start from',
  pages: {
    home: {
      heading: 'A Personal Agent that sets Fineguide up with you.',
      body: 'Every account comes with a Personal Agent inside the app. Ask it about your deals, calls or inbox, or ask it to do the work: add a page to an assistant’s knowledge, build a workflow, add a pipeline stage, create a task. When you sign up, it sets up your organization with you.',
      asks: [
        'Which deals have had no activity for two weeks?',
        'Add our pricing page to the assistant’s knowledge',
        'Build a workflow that raises a task when a chat ends with a complaint',
      ],
    },
    'ai-assistants': {
      heading: 'Or ask your Personal Agent to set it up.',
      body: 'Instead of looking for the right screen, tell the Personal Agent in the app what you want. It can create an assistant, change its settings and welcome message, add a website or an answer to what it knows, and add an action.',
      asks: [
        'Add our new returns page to the assistant’s knowledge',
        'Change the welcome message to mention our weekend hours',
        'Create a second assistant for our Romanian website',
      ],
    },
    'voice-ai': {
      heading: 'Change it by asking your Personal Agent.',
      body: 'The phone agent is one of your assistants, so the Personal Agent in the app can change what it knows and how it answers, check that your phone line is connected, and tell you how a campaign went.',
      asks: [
        'Add the new opening hours to what the phone agent knows',
        'Check that our phone line is connected',
        'How many people did the October campaign reach?',
      ],
    },
    'call-scoring': {
      heading: 'Ask about your calls instead of reading reports.',
      body: 'The Personal Agent in the app finds calls, explains a score and shows how a person is doing over time, then raises a task for whoever should follow up.',
      asks: [
        'Which calls scored under 60 this week, and why?',
        'How is Maya doing on closing the call?',
        'Create a task for Sam to review the call with Daniel Price',
      ],
    },
    campaigns: {
      heading: 'Ask how a campaign is going.',
      body: 'The Personal Agent in the app tells you who answered, what people said and who is still waiting, and turns the results into tasks or deals in the CRM.',
      asks: [
        'How many people said yes in the October survey?',
        'Who on the list has not been reached yet?',
        'Create a task to call back everyone who asked for a callback',
      ],
    },
    crm: {
      heading: 'Ask your CRM in plain words.',
      body: 'The Personal Agent in the app finds and updates contacts, companies and deals, adds a pipeline stage or a custom field, and creates tasks. Ask for a report or a change the way you would ask a colleague.',
      asks: [
        'Which deals have had no activity for two weeks?',
        'Add a “Demo booked” stage to the sales pipeline',
        'Create a task for Dan to call Beta Wholesale tomorrow at 10',
      ],
    },
    messages: {
      heading: 'Ask what is waiting in your inbox.',
      body: 'The Personal Agent in the app tells you what a customer wrote and what still needs an answer, and drafts a reply for you to read and send.',
      asks: [
        'What did Acme ask us about this week?',
        'Which emails are still waiting for an answer?',
        'Draft a reply to the latest email from Acme',
      ],
    },
    automations: {
      heading: 'Describe the automation. The Personal Agent builds it.',
      body: 'Tell the Personal Agent in the app what should happen and when. It builds the workflow, tests it on a real chat or call, and turns it on when you say so. It also tells you why a run failed.',
      asks: [
        'Build a workflow that tags the contact when a chat ends with a complaint',
        'Why did last night’s run fail?',
        'Turn on the stale deals template',
      ],
    },
    mcp: {
      heading: 'No AI app of your own? Use the Personal Agent.',
      body: 'The Personal Agent inside Fineguide works through the same actions with your access, so you can ask the same things without connecting anything.',
      asks: [
        'Which of my deals are expected to close this month?',
        'Summarize the open emails from Acme',
        'Build a workflow from the stale deals template',
      ],
    },
    workspace: {
      heading: 'Ask about the customers behind your documents.',
      body: 'The Personal Agent in the app does not edit documents, but it knows the contacts, deals and tasks a case is about, so you can ask about them and set the next step without leaving the page.',
      asks: [
        'What has Acme bought from us this year?',
        'Which tasks are still open for Elena Moraru?',
        'Create a task to update the onboarding playbook by Friday',
      ],
    },
  },
};

const ro: AgentCopy = {
  eyebrow: 'Personal Agent',
  asksLabel: 'Ce îl puteți întreba',
  note: 'Vede pagina pe care sunteți și lucrează cu accesul dumneavoastră, deci schimbă doar ce ați putea schimba și dumneavoastră. Înainte să trimită ceva în afară, de exemplu un email, vă întreabă.',
  alt: 'Panoul Personal Agent lângă pagina de oportunități: „Cu ce vă pot ajuta?”, cu întrebări de la care să porniți',
  pages: {
    home: {
      heading: 'Un Personal Agent care configurează Fineguide împreună cu dumneavoastră.',
      body: 'Fiecare cont are un Personal Agent în aplicație. Întrebați-l despre oportunități, apeluri sau emailuri, sau cereți-i să facă treaba: să adauge o pagină la ce știe un asistent, să construiască un flux, să adauge o etapă în pipeline, să creeze o sarcină. Când vă înregistrați, configurează organizația împreună cu dumneavoastră.',
      asks: [
        'Ce oportunități n-au avut nicio activitate de două săptămâni?',
        'Adaugă pagina noastră de prețuri la ce știe asistentul',
        'Construiește un flux care creează o sarcină când un chat se încheie cu o reclamație',
      ],
    },
    'ai-assistants': {
      heading: 'Sau cereți-i Personal Agent-ului să-l configureze.',
      body: 'În loc să căutați ecranul potrivit, spuneți-i Personal Agent-ului din aplicație ce vreți. Poate crea un asistent, îi poate schimba setările și mesajul de bun venit, poate adăuga un site sau un răspuns la ce știe și poate adăuga o acțiune.',
      asks: [
        'Adaugă noua pagină de retururi la ce știe asistentul',
        'Schimbă mesajul de bun venit ca să pomenească programul din weekend',
        'Creează un al doilea asistent pentru site-ul nostru în română',
      ],
    },
    'voice-ai': {
      heading: 'Îl schimbați cerându-i Personal Agent-ului.',
      body: 'Agentul telefonic este unul dintre asistenții dumneavoastră, așa că Personal Agent-ul din aplicație poate schimba ce știe și cum răspunde, poate verifica dacă linia telefonică e conectată și vă spune cum a mers o campanie.',
      asks: [
        'Adaugă noul program de lucru la ce știe agentul telefonic',
        'Verifică dacă linia noastră telefonică e conectată',
        'Pe câți oameni a reușit să-i sune campania din octombrie?',
      ],
    },
    'call-scoring': {
      heading: 'Întrebați despre apeluri în loc să citiți rapoarte.',
      body: 'Personal Agent-ul din aplicație găsește apeluri, explică un scor și arată cum evoluează un angajat, apoi creează o sarcină pentru cine trebuie să revină.',
      asks: [
        'Ce apeluri au avut sub 60 săptămâna asta și de ce?',
        'Cum se descurcă Maya la încheierea apelului?',
        'Creează o sarcină pentru Sam să revadă apelul cu Daniel Price',
      ],
    },
    campaigns: {
      heading: 'Întrebați cum merge o campanie.',
      body: 'Personal Agent-ul din aplicație vă spune cine a răspuns, ce au spus oamenii și cine încă așteaptă, și transformă rezultatele în sarcini sau oportunități în CRM.',
      asks: [
        'Câți oameni au spus da în sondajul din octombrie?',
        'Pe cine din listă nu am reușit încă să-l contactăm?',
        'Creează o sarcină să-i sunăm înapoi pe toți cei care au cerut asta',
      ],
    },
    crm: {
      heading: 'Întrebați CRM-ul în cuvinte simple.',
      body: 'Personal Agent-ul din aplicație găsește și actualizează contacte, companii și oportunități, adaugă o etapă în pipeline sau un câmp nou și creează sarcini. Cereți un raport sau o schimbare așa cum i-ați cere unui coleg.',
      asks: [
        'Ce oportunități n-au avut nicio activitate de două săptămâni?',
        'Adaugă etapa „Demo programat” în pipeline-ul de vânzări',
        'Creează o sarcină pentru Dan să sune Beta Wholesale mâine la 10',
      ],
    },
    messages: {
      heading: 'Întrebați ce așteaptă în inbox.',
      body: 'Personal Agent-ul din aplicație vă spune ce a scris un client și ce încă are nevoie de răspuns, și pregătește un răspuns pe care îl citiți și îl trimiteți.',
      asks: [
        'Ce ne-a întrebat Acme săptămâna asta?',
        'Ce emailuri încă așteaptă răspuns?',
        'Pregătește un răspuns la ultimul email de la Acme',
      ],
    },
    automations: {
      heading: 'Descrieți automatizarea. Personal Agent-ul o construiește.',
      body: 'Spuneți-i Personal Agent-ului din aplicație ce trebuie să se întâmple și când. Construiește fluxul, îl testează pe un chat sau un apel real și îl pornește când îi spuneți. Vă spune și de ce a eșuat o rulare.',
      asks: [
        'Construiește un flux care etichetează contactul când un chat se încheie cu o reclamație',
        'De ce a eșuat rularea de azi-noapte?',
        'Pornește șablonul pentru oportunitățile blocate',
      ],
    },
    mcp: {
      heading: 'Nu aveți o aplicație AI? Folosiți Personal Agent-ul.',
      body: 'Personal Agent-ul din Fineguide lucrează prin aceleași acțiuni, cu accesul dumneavoastră, așa că puteți întreba aceleași lucruri fără să conectați nimic.',
      asks: [
        'Ce oportunități ar trebui să se încheie luna asta?',
        'Rezumă emailurile deschise de la Acme',
        'Construiește un flux din șablonul pentru oportunitățile blocate',
      ],
    },
    workspace: {
      heading: 'Întrebați despre clienții din spatele documentelor.',
      body: 'Personal Agent-ul din aplicație nu editează documente, dar cunoaște contactele, oportunitățile și sarcinile despre care este un caz, așa că îl puteți întreba despre ele și puteți stabili pasul următor fără să ieșiți din pagină.',
      asks: [
        'Ce a cumpărat Acme de la noi anul acesta?',
        'Ce sarcini sunt încă deschise pentru Elena Moraru?',
        'Creează o sarcină să actualizăm ghidul de onboarding până vineri',
      ],
    },
  },
};

const ru: AgentCopy = {
  eyebrow: 'Personal Agent',
  asksLabel: 'Что у него спросить',
  note: 'Он видит страницу, на которой вы находитесь, и работает с вашими правами, поэтому меняет только то, что могли бы изменить вы сами. Прежде чем что-то отправить наружу, например письмо, он спрашивает вас.',
  alt: 'Панель Personal Agent рядом со страницей сделок: «Чем помочь?» и вопросы, с которых можно начать',
  pages: {
    home: {
      heading: 'Personal Agent, который настраивает Fineguide вместе с вами.',
      body: 'В каждом аккаунте есть Personal Agent прямо в приложении. Спросите его о сделках, звонках или почте или поручите работу: добавить страницу в знания ассистента, собрать сценарий, добавить этап воронки, создать задачу. Когда вы регистрируетесь, он настраивает организацию вместе с вами.',
      asks: [
        'По каким сделкам не было движения две недели?',
        'Добавь нашу страницу с ценами в знания ассистента',
        'Собери сценарий, который создаёт задачу, когда чат закончился жалобой',
      ],
    },
    'ai-assistants': {
      heading: 'Или попросите Personal Agent всё настроить.',
      body: 'Вместо того чтобы искать нужный экран, скажите Personal Agent в приложении, что вам нужно. Он может создать ассистента, изменить его настройки и приветствие, добавить сайт или ответ в его знания и добавить действие.',
      asks: [
        'Добавь нашу новую страницу о возвратах в знания ассистента',
        'Измени приветствие, чтобы в нём был график работы в выходные',
        'Создай второго ассистента для нашего сайта на румынском',
      ],
    },
    'voice-ai': {
      heading: 'Меняйте его, просто попросив Personal Agent.',
      body: 'Телефонный агент является одним из ваших ассистентов, поэтому Personal Agent в приложении может изменить, что он знает и как отвечает, проверить, подключена ли телефонная линия, и рассказать, как прошёл обзвон.',
      asks: [
        'Добавь новый график работы в знания телефонного агента',
        'Проверь, подключена ли наша телефонная линия',
        'Скольким людям удалось дозвониться в октябрьском обзвоне?',
      ],
    },
    'call-scoring': {
      heading: 'Спрашивайте о звонках, а не читайте отчёты.',
      body: 'Personal Agent в приложении находит звонки, объясняет оценку и показывает, как меняются результаты сотрудника, а затем создаёт задачу тому, кто должен заняться звонком.',
      asks: [
        'Какие звонки на этой неделе получили меньше 60 и почему?',
        'Как у Майи с завершением звонка?',
        'Создай Сэму задачу разобрать звонок с Даниэлем Прайсом',
      ],
    },
    campaigns: {
      heading: 'Спросите, как идёт обзвон.',
      body: 'Personal Agent в приложении расскажет, кто ответил, что сказали люди и кто ещё ждёт звонка, и превратит результаты в задачи или сделки в CRM.',
      asks: [
        'Сколько человек ответили «да» в октябрьском опросе?',
        'До кого в списке ещё не дозвонились?',
        'Создай задачу перезвонить всем, кто просил перезвонить',
      ],
    },
    crm: {
      heading: 'Спрашивайте CRM простыми словами.',
      body: 'Personal Agent в приложении находит и обновляет контакты, компании и сделки, добавляет этап воронки или новое поле и создаёт задачи. Просите отчёт или изменение так, как попросили бы коллегу.',
      asks: [
        'По каким сделкам не было движения две недели?',
        'Добавь этап «Демо назначено» в воронку продаж',
        'Создай Дэну задачу позвонить в Beta Wholesale завтра в 10',
      ],
    },
    messages: {
      heading: 'Спросите, что ждёт в почте.',
      body: 'Personal Agent в приложении расскажет, что написал клиент и что ещё ждёт ответа, и подготовит черновик ответа, который вы прочтёте и отправите.',
      asks: [
        'О чём Acme спрашивали нас на этой неделе?',
        'Какие письма ещё ждут ответа?',
        'Подготовь ответ на последнее письмо от Acme',
      ],
    },
    automations: {
      heading: 'Опишите автоматизацию. Personal Agent её соберёт.',
      body: 'Скажите Personal Agent в приложении, что и когда должно происходить. Он соберёт сценарий, проверит его на настоящем чате или звонке и включит, когда вы скажете. А ещё объяснит, почему запуск не удался.',
      asks: [
        'Собери сценарий, который ставит метку контакту, когда чат закончился жалобой',
        'Почему ночной запуск не удался?',
        'Включи шаблон для зависших сделок',
      ],
    },
    mcp: {
      heading: 'Нет своего ИИ-приложения? Есть Personal Agent.',
      body: 'Personal Agent внутри Fineguide работает через те же действия и с вашими правами, поэтому вы можете спросить то же самое, ничего не подключая.',
      asks: [
        'Какие мои сделки должны закрыться в этом месяце?',
        'Кратко перескажи открытые письма от Acme',
        'Собери сценарий из шаблона для зависших сделок',
      ],
    },
    workspace: {
      heading: 'Спрашивайте о клиентах, о которых ваши документы.',
      body: 'Personal Agent в приложении не редактирует документы, но знает контакты, сделки и задачи, к которым относится дело, поэтому можно спросить о них и назначить следующий шаг, не уходя со страницы.',
      asks: [
        'Что Acme купили у нас в этом году?',
        'Какие задачи по Елене Морару ещё открыты?',
        'Создай задачу обновить инструкцию по онбордингу до пятницы',
      ],
    },
  },
};

export const personalAgent: Record<'en' | 'ro' | 'ru', AgentCopy> = { en, ro, ru };
