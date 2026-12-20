// @ts-check
/**
 * One neutral sentence about what changed on a page, for the public "What changed" feed. The change itself was found
 * by hashing (extract.mjs); the model only writes the sentence, or says the difference is cosmetic (dates, wording
 * order, rotating promotions), in which case nothing is published.
 *
 * - FineGuide's OpenAI key and address (OPENAI_API_KEY, OPENAI_BASE_URL: the fg-prod "openai" secret), the light model
 *   (FACTCHECK_MODEL, default gpt-6-luna).
 * - Spend capped per run (FACTCHECK_MAX_USD, default 1.00), counted from the tokens each answer reports at an assumed
 *   upper-bound price (FACTCHECK_USD_PER_M_IN / _OUT, default 1.00 / 6.00 per million tokens); a summary that would
 *   pass the cap is not asked for, and the plain sentence below is used.
 * - Never a price on our pages: the model is told so, and a sentence with an amount, a currency or a percentage is
 *   replaced by "<Company> updated its pricing page." (or "… its <page> page.").
 * - No opinion: a sentence with judging words is replaced by the plain sentence too.
 */

const MODEL = process.env.FACTCHECK_MODEL || 'gpt-6-luna';
const MAX_USD = Number(process.env.FACTCHECK_MAX_USD || 1);
const PRICE_IN = Number(process.env.FACTCHECK_USD_PER_M_IN || 1) / 1e6;
const PRICE_OUT = Number(process.env.FACTCHECK_USD_PER_M_OUT || 6) / 1e6;

const MONEY = /[$€£¥₹₽]|\b(?:usd|eur|gbp|chf|cad|aud|inr|rub|dollars?|euros?|pounds?|cents?)\b|\d\s*%|\bper\s+(?:month|year|user|seat|agent|minute|call|conversation|resolution)\b|\/\s*(?:mo|month|yr|year|user|seat|agent|min)\b|\b\d+(?:[.,]\d+)?\s*(?:\/|per)\b/i;
const OPINION = /\b(?:cheaper|pricier|expensive|better|worse|best|worst|great|amazing|unfortunately|fortunately|finally|sadly|disappointing|impressive|aggressive|controversial|hike|gouge|slashed|bold)\b|!/i;
const PRICING_PAGE = /pric|plans?\b|\/plans|billing|cost/i;

/** Whether a change looks like it is about prices. @param {string} url @param {string} title @param {string} text */
export const aboutPrices = (url, title, text) => PRICING_PAGE.test(`${url} ${title}`) || MONEY.test(text);

/**
 * The sentence used without the model, or when its sentence is refused.
 * @param {{ company: string, title: string, url: string, sections: string[], pricing: boolean }} c
 */
export function plainSentence(c) {
  if (c.pricing && PRICING_PAGE.test(`${c.url} ${c.title}`)) return `${c.company} updated its pricing page.`;
  const page = pageName(c.title, c.company);
  const where = c.sections.filter((s) => s && s !== '(top)' && s.length <= 60 && !MONEY.test(s) && !/\d/.test(s)).slice(0, 2);
  return where.length ? `${c.company} updated the “${where.join('” and “')}” part of its ${page} page.` : `${c.company} updated its ${page} page.`;
}

/** "Intercom Help: Deploy Fin Voice" → "Deploy Fin Voice" (the page's own name, without the company in front). @param {string} title @param {string} company */
function pageName(title, company) {
  let t = title.replace(/\s*[|·–—-]\s*[^|·–—-]*$/, (m) => (m.length < title.length / 2 ? '' : m)).trim();
  const colon = t.indexOf(':');
  if (colon > 0 && colon < 40) t = t.slice(colon + 1).trim();
  t = t.replace(/\(.*?\)/g, '').trim();
  if (!t || t.toLowerCase() === company.toLowerCase()) return 'home';
  return t.length > 80 ? `${t.slice(0, 77).trim()}…` : t;
}

/** Whether a model sentence can be published as it is. @param {string} s @param {boolean} pricing */
export function acceptable(s, pricing) {
  if (!s || s.length > 220 || s.length < 15) return false;
  if (/\n/.test(s)) return false;
  if ((s.match(/[.?]\s+[A-Z]/g) ?? []).length > 0) return false; // more than one sentence
  if (MONEY.test(s)) return false;
  if (pricing && /\d/.test(s.replace(/\b(?:19|20)\d{2}\b/g, ''))) return false;
  if (OPINION.test(s)) return false;
  return true;
}

export class Summariser {
  /** @param {{ enabled: boolean, log?: (s: string) => void }} opts */
  constructor({ enabled, log = () => {} }) {
    this.enabled = enabled && !!process.env.OPENAI_API_KEY;
    this.log = log;
    this.spent = 0;
    this.calls = 0;
    this.skipped = 0;
  }

  /**
   * @param {{ company: string, title: string, url: string, sections: Array<{ heading: string, before: string, after: string, change: string }>, pricing: boolean }} c
   * @returns {Promise<{ sentence: string, minor: boolean, by: 'model' | 'plain' }>}
   */
  async summarise(c) {
    const plain = plainSentence({ ...c, sections: c.sections.map((s) => s.heading) });
    if (!this.enabled) return { sentence: plain, minor: false, by: 'plain' };
    const parts = c.sections.slice(0, 4).map((s, i) => `Section ${i + 1}: "${s.heading}" (${s.change})\nBEFORE: ${s.before || '(nothing)'}\nAFTER: ${s.after || '(nothing)'}`);
    const user = [`Company: ${c.company}`, `Page title: ${c.title}`, `Address: ${c.url}`, '', ...parts].join('\n').slice(0, 9000);
    const system = [
      'You write entries for a public log of changes on companies’ and public bodies’ web pages.',
      'Given the text of the changed parts of one page before and after, answer in JSON: {"minor": true|false, "sentence": "..."}.',
      'minor = true when the difference is only cosmetic: dates, times, counters, punctuation, typo fixes, reordering, rotating testimonials or promotions, cookie or navigation text. Then sentence = "".',
      'Otherwise sentence = ONE short, neutral, factual English sentence saying what changed on the page, naming the company first, e.g. "Intercom’s pricing page now lists a Copilot add-on." or "Vapi’s documentation adds a section on call transfers."',
      'Rules: never state a price, amount, currency, discount or percentage (for a price change write "<Company> updated its pricing page."); no opinion, praise or criticism; no comparison with other products; nothing that is not in the text; no quotes from the page longer than four words.',
    ].join('\n');
    const estimate = ((system.length + user.length) / 3.2) * PRICE_IN + 120 * PRICE_OUT;
    if (this.spent + estimate > MAX_USD) {
      this.skipped++;
      return { sentence: plain, minor: false, by: 'plain' };
    }
    try {
      const base = (process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '');
      const r = await fetch(`${base}/chat/completions`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: MODEL, messages: [{ role: 'system', content: system }, { role: 'user', content: user }], response_format: { type: 'json_object' }, max_completion_tokens: 400 }),
        signal: AbortSignal.timeout(60000),
      });
      const j = await r.json().catch(() => ({}));
      this.calls++;
      const usage = j?.usage ?? {};
      this.spent += (usage.prompt_tokens ?? user.length / 3.2) * PRICE_IN + (usage.completion_tokens ?? 120) * PRICE_OUT;
      if (!r.ok) throw new Error(`model answered ${r.status}`);
      const text = String(j?.choices?.[0]?.message?.content ?? '');
      const parsed = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
      if (parsed.minor === true) return { sentence: '', minor: true, by: 'model' };
      const s = String(parsed.sentence ?? '').trim().replace(/^["“]|["”]$/g, '');
      if (acceptable(s, c.pricing)) return { sentence: /[.?]$/.test(s) ? s : `${s}.`, minor: false, by: 'model' };
      this.log(`model sentence refused for ${c.url}: using the plain one`);
    } catch (e) {
      this.log(`summary for ${c.url} failed (${/** @type {Error} */ (e).message}): using the plain one`);
    }
    return { sentence: plain, minor: false, by: 'plain' };
  }
}
