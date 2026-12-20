// @ts-check
/**
 * Fineguide speaks to its readers with the formal "you" (owner 2026-12-12; the app's glossary for ro and ru):
 * Romanian "dumneavoastră" with 2nd-person plural verbs ("alegeți", "puteți", "vă"), Russian «вы/вас/ваш» with plural
 * verbs ("выберите", "подключите"). This finds the informal "you" in Romanian or Russian text: the pronouns and
 * possessives (RO tu/te/îți/tău/ta…, RU ты/тебя/твой…), 2nd-person singular verbs (RO "poți", "conectezi", "să alegi";
 * RU "можешь", "получаешь") and the singular imperatives that can be told apart (RO "fă", "conectează-te", "nu uita";
 * RU "выбери", "подключи"). A Romanian sentence that starts with "Alege…" may be an imperative or a statement about
 * the assistant with its subject left out: that hit comes back with `sure: false`, for a person to read.
 *
 * Quoted text keeps its own register (what a customer writes, what a bot answers): anything inside «…», „…”, “…” or
 * "…" is skipped. The few unquoted places that may stay informal are in EXCEPTIONS, each with its reason.
 *
 * Used by the pSEO gate (gate.mjs, Romanian and Russian records) and by scripts/check-register.mjs (the built
 * Romanian and Russian pages).
 */

const S = '(?<![\\p{L}\\p{N}\\-])';
const E = '(?![\\p{L}\\p{N}])';
const re = (/** @type {string} */ src) => new RegExp(src.replaceAll('‹', S).replaceAll('›', E), 'giu');

/** Text with every quoted span removed (quotes up to 400 characters, on one line). @param {string} text */
export function unquoted(text) {
  return String(text ?? '')
    .replace(/«[^«»\n]{0,400}»/g, ' ')
    .replace(/„[^„”“"\n]{0,400}[”“"]/g, ' ')
    .replace(/“[^“”\n]{0,400}”/g, ' ')
    .replace(/"[^"\n]{0,400}"/g, ' ');
}

// ── Russian ──────────────────────────────────────────────────────────────────────────────────────────────────────
const RU_PRONOUN = re('‹(ты|тебя|тебе|тобой|тобою|тво(й|я|ё|е|и|его|ей|ему|им|ими|их|ю|ём|ем))›');
/** 2nd-person singular present/future: "можешь", "получаешь", "сможешь", "учишься". */
const RU_VERB = re('‹\\p{L}{2,}(ешь|ёшь|ишь)(ся)?›');
const RU_VERB_OK = new Set(['лишь', 'мышь', 'тишь', 'глушь', 'финишь']);
/** Singular imperatives that have a different plural form (выбери → выберите). */
const RU_IMPERATIVE = re(
  '‹(выбери|выбирай|подключи|подключай|напиши|пиши|добавь|открой|попробуй|загрузи|нажми|жми|создай|настрой|укажи|посмотри|смотри|начни|начинай|зайди|перейди|позвони|звони|оставь|сравни|проверь|задай|включи|отключи|используй|сохрани|введи|спроси|получи|отправь|ответь|запусти|представь|помни|учти|обрати|дай|сделай|делай|читай|прочитай|иди|подумай|реши|узнай|найди|запиши|опиши|отметь|поставь|убери|назначь|скажи|покажи|подготовь|собери|свяжи|пригласи|разреши|определи|подключись|зарегистрируйся|не бойся|не забудь|не забывай|не трать|заведи|заполни|выгрузи|импортируй|опубликуй|вставь|скопируй|переключи|приходи|загляни|учитывай|следи|держи|продолжай|оцени|убедись|договорись|напомни|запишись|свяжись|обратись|заходи)›',
);

// ── Romanian ─────────────────────────────────────────────────────────────────────────────────────────────────────
const RO_PRONOUN = re('‹(tu|te|îți|iți|tău|tai|tăi|ta|tale|ție|ţie|îţi)›|‹(te|ți|ţi)-\\p{L}+|‹\\p{L}+-(te|ți|ţi)›');
/** 2nd-person singular present: "poți", "ești", "conectezi", "primești", "vrei", "știi". */
const RO_VERB = re('‹(poți|poţi|ești|eşti|vrei|știi|ştii|vezi|ai (nevoie|deja|putea|vrea|avea|fi|primit|creat|conectat|ales|configurat|un|o|mai|acces|timp|clienți|echipă)|(dacă|când|nu|tu|deja|încă|cât|unde) ai|ai \\p{L}+(at|ut|it|ât|ăsit|şit|șit))›|‹\\p{L}{3,}(ezi|ești|eşti|ăști|ăşti)›');
const RO_VERB_OK = new Set([
  // Nouns, nationalities, adjectives and place names in -ezi / -ești, not verbs.
  'dovezi', 'livezi', 'povești', 'fălești', 'hâncești', 'hîncești', 'telenești', 'florești', 'durlești', 'cărpinești', 'ciorești', 'pitești', 'ploiești', 'mărășești',
  'chinezi', 'francezi', 'englezi', 'japonezi', 'olandezi', 'polonezi', 'portughezi', 'danezi', 'finlandezi', 'irlandezi', 'libanezi', 'vietnamezi', 'taiwanezi', 'senegalezi', 'milanezi',
  'românești', 'moldovenești', 'firești', 'omenești', 'lumești', 'sufletești', 'pământești', 'bisericești', 'orășești', 'bărbătești', 'femeiești', 'englezești', 'nemțești', 'rusești', 'franțuzești', 'turcești', 'grecești', 'țărănești', 'domnești', 'studențești', 'copilărești', 'muncitorești', 'negustorești', 'frățești', 'părintești', 'prietenești', 'ungurești', 'boierești', 'ostășești', 'împărătești', 'meșteșugărești', 'gospodărești', 'cărturărești', 'oamenești', 'tinerești', 'bucureștii', 'bucurești',
]);
/** Subjunctive 2nd singular: "să alegi", "să nu plătești", "să le explici" (not "să alegeți", "să fi"). */
const RO_SUBJ = re('‹să(-\\p{L}+)?((?: (?:nu|mai|și|tot|le|îi|li|ne|se|o|îl|i|vă|își))*) (\\p{L}+)›');
const RO_SUBJ_OK = new Set(['fi', 'mai', 'și', 'îi', 'își', 'îmi', 'li', 'ni', 'vi', 'mi', 'ii']);
/** Singular imperatives that differ from every other form: "fă", "fii", "vino", "nu uita", "nu ezita". */
const RO_IMPERATIVE = re('‹(fă|fii|vino|du-te|adu|nu (uita|lăsa|ezita|amâna|încerca|folosi|copia|bifa|schimba|crea|căuta|rata|pierde timpul|uita să))›');
/**
 * Sentence-initial verbs that read as a singular imperative ("Alege planul…") but are often a statement about the
 * assistant with the subject left out ("Răspunde la mesaje…"): reported as `sure: false`, for a person to read.
 */
const RO_IMPERATIVE_MAYBE = re(
  '(?:^|[.!?:;]\\s+|\\n\\s*(?:[-*]|\\d+[.)])?\\s*)(alege|conectează|adaugă|scrie|încearcă|deschide|creează|pornește|verifică|setează|folosește|pune|trimite|urmărește|activează|compară|citește|începe|intră|mergi|apasă|încarcă|lipește|copiază|testează|stabilește|configurează|leagă|notează|cere|întreabă|programează|spune|lasă|ia|dă|introdu|completează|definește|descrie|importă|exportă|publică|instalează|păstrează|măsoară|decide|găsește|sună|contactează|explorează|învață|înlocuiește|limitează|separă|marchează|atribuie|bifează|asociază|evaluează|gândește)›',
);

/**
 * Unquoted places that may stay informal: [language, pattern, reason]. Keep it short; quote a customer's or a bot's
 * words instead whenever you can.
 */
export const EXCEPTIONS = /** @type {Array<[string, RegExp, string]>} */ ([
  // Brand and product names.
  ['ro', /\bTe Reo\b/g, 'a language name'],
]);

/**
 * The informal "you" in a Romanian or Russian text, outside quotes: up to `max` hits, each the word and a little of
 * its context. Empty for other languages.
 * @param {string} text @param {string} lang @param {number} [max]
 * @returns {Array<{ word: string, context: string, sure: boolean }>}
 */
export function informalHits(text, lang, max = 50) {
  if (lang !== 'ro' && lang !== 'ru') return [];
  let t = unquoted(text);
  for (const [l, x] of EXCEPTIONS) if (l === lang) t = t.replace(x, ' ');
  /** @type {Array<{ word: string, context: string, sure: boolean }>} */
  const out = [];
  const add = (/** @type {RegExpMatchArray} */ m, /** @type {string} */ word, sure = true) => {
    if (out.length >= max) return;
    const at = m.index ?? 0;
    out.push({ word, sure, context: t.slice(Math.max(0, at - 40), at + m[0].length + 40).replace(/\s+/g, ' ').trim() });
  };
  if (lang === 'ru') {
    for (const m of t.matchAll(RU_PRONOUN)) add(m, m[0]);
    for (const m of t.matchAll(RU_VERB)) if (!RU_VERB_OK.has(m[0].toLowerCase())) add(m, m[0]);
    for (const m of t.matchAll(RU_IMPERATIVE)) add(m, m[0]);
  } else {
    for (const m of t.matchAll(RO_PRONOUN)) add(m, m[0]);
    // "AI" in capitals is the abbreviation ("un agent AI antrenat"), not the verb "ai".
    for (const m of t.matchAll(RO_VERB)) if (!RO_VERB_OK.has(m[0].toLowerCase()) && !/(^|\s)AI(\s|$)/.test(m[0])) add(m, m[0]);
    for (const m of t.matchAll(RO_SUBJ)) {
      const w = m[3].toLowerCase();
      if (/i$/.test(w) && !/[țţ]i$/.test(w) && !RO_SUBJ_OK.has(w)) add(m, m[0]);
    }
    for (const m of t.matchAll(RO_IMPERATIVE)) add(m, m[0]);
    for (const m of t.matchAll(RO_IMPERATIVE_MAYBE)) add(m, m[1], false);
  }
  return out;
}
