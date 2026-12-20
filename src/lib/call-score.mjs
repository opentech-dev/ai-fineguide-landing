// @ts-check
/**
 * The free call score tool's rules (/tools/call-score/), kept apart from the page so they can be checked on their own
 * (`npm run check:call-score`). The page uploads one recording to the free scorer and polls for the result:
 *
 *   POST <api>/public/call-score       multipart: file, email, consent ('true'), website (a honeypot, left empty)
 *                                      202 {id, statusUrl}; 400 {message}; 429 {message} with Retry-After
 *   GET  <api>/public/call-score/:id   {status: 'processing'|'done'|'failed', result?, signupUrl, message?}
 *
 * Nothing the API answers is put into the page as HTML: the page writes every value as text.
 */

export const MAX_BYTES = 25 * 1024 * 1024;
export const MAX_SECONDS = 10 * 60;
/** Where the result's sign-up button goes when the API names nothing we trust. */
export const SIGNUP_FALLBACK = 'https://app.fineguide.ai/register?start=call-scoring';

/**
 * The recordings the scorer takes: MP3 and WAV, the two whose real length it can count from the audio (a header can
 * understate it). By type, or by extension for the browsers and systems that give a recording no type or a generic one.
 */
const AUDIO_TYPE = /^audio\/(mpeg|mp3|mpeg3|x-mpeg|x-mp3|wav|x-wav|wave|vnd\.wave)$/;
const AUDIO_EXT = /\.(mp3|wav)$/i;

/**
 * What is wrong with the chosen file, as the key of the page's error text; null when it may be sent.
 * `seconds` is the length the browser read from the file, or null when it could not read one (the API decides then).
 * @param {{ size: number, type?: string, name?: string } | null | undefined} file
 * @param {number | null} [seconds]
 * @returns {'noFile' | 'empty' | 'tooBig' | 'notAudio' | 'tooLong' | null}
 */
export function fileProblem(file, seconds = null) {
  if (!file) return 'noFile';
  if (file.size === 0) return 'empty';
  if (file.size > MAX_BYTES) return 'tooBig';
  const type = (file.type ?? '').toLowerCase();
  if (!AUDIO_TYPE.test(type) && !AUDIO_EXT.test(file.name ?? '')) return 'notAudio';
  if (typeof seconds === 'number' && Number.isFinite(seconds) && seconds > MAX_SECONDS) return 'tooLong';
  return null;
}

/** @param {string} v */
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

/**
 * The first problem with the form, as an error key; null when it may be sent.
 * @param {{ file: { size: number, type?: string, name?: string } | null | undefined, seconds?: number | null, email: string, consent: boolean }} f
 * @returns {'noFile' | 'empty' | 'tooBig' | 'notAudio' | 'tooLong' | 'email' | 'consent' | null}
 */
export function formProblem(f) {
  return fileProblem(f.file, f.seconds ?? null) ?? (isEmail(f.email ?? '') ? null : 'email') ?? (f.consent ? null : 'consent');
}

/**
 * When to try again, from a Retry-After header (seconds, or an HTTP date), as words that end a sentence
 * ("Try again in about 20 minutes."). Null when the header says nothing usable.
 * @param {string | null | undefined} header
 * @param {number} [now] milliseconds, for the date form
 */
export function retryAfterText(header, now = Date.now()) {
  const h = (header ?? '').trim();
  if (!h) return null;
  let seconds = /^\d+$/.test(h) ? Number(h) : NaN;
  if (Number.isNaN(seconds)) {
    const at = Date.parse(h);
    if (Number.isNaN(at)) return null;
    seconds = Math.max(0, Math.round((at - now) / 1000));
  }
  if (seconds < 90) return 'in a minute';
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `in about ${minutes} minutes`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return hours === 1 ? 'in about an hour' : `in about ${hours} hours`;
  return 'tomorrow';
}

/**
 * The sign-up link the result offers: the API's own when it is an https address on app.fineguide.ai, else ours.
 * @param {unknown} url
 */
export function safeSignupUrl(url) {
  if (typeof url !== 'string') return SIGNUP_FALLBACK;
  try {
    const u = new URL(url);
    return u.protocol === 'https:' && u.hostname === 'app.fineguide.ai' ? u.href : SIGNUP_FALLBACK;
  } catch {
    return SIGNUP_FALLBACK;
  }
}

/** @param {unknown} v @returns {v is Record<string, unknown>} */
const isObject = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
/** @param {unknown} v @param {number} max */
const text = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

/**
 * @typedef {{ name: string, passed: boolean, comment: string }} Rule
 * @typedef {{ score: number, summary: string, rules: Rule[] }} Result
 * @typedef {{ status: 'processing' } | { status: 'done', result: Result, signupUrl: string } | { status: 'failed', message: string, signupUrl: string }} Status
 */

/**
 * The status answer, read defensively: null when it is not one the page can show (the page then keeps polling a
 * moment, as for a network blip). A score is rounded and kept to 0..100; a rule without a name is left out.
 * @param {unknown} body
 * @returns {Status | null}
 */
export function readStatus(body) {
  if (!isObject(body)) return null;
  const signupUrl = safeSignupUrl(body.signupUrl);
  if (body.status === 'processing') return { status: 'processing' };
  if (body.status === 'failed') return { status: 'failed', message: text(body.message, 500), signupUrl };
  if (body.status !== 'done' || !isObject(body.result)) return null;
  const r = body.result;
  if (typeof r.score !== 'number' || !Number.isFinite(r.score)) return null;
  const rules = (Array.isArray(r.rules) ? r.rules : [])
    .filter(isObject)
    .map((x) => ({ name: text(x.name, 200), passed: x.passed === true, comment: text(x.comment, 600) }))
    .filter((x) => x.name);
  return {
    status: 'done',
    result: { score: Math.min(100, Math.max(0, Math.round(r.score))), summary: text(r.summary, 2000), rules },
    signupUrl,
  };
}

/**
 * The 202 answer's id, or null when there is none. The page builds the status address from it itself.
 * @param {unknown} body
 */
export function acceptedId(body) {
  const id = isObject(body) ? body.id : undefined;
  return typeof id === 'string' && /^[A-Za-z0-9_-]{8,200}$/.test(id) ? id : null;
}

/**
 * What to tell somebody whose upload was refused: the API's own message when it gave one, else ours by the status.
 * @param {number} status 0 for no answer at all
 * @param {unknown} body
 * @param {string | null} [retryAfter] the Retry-After header
 * @param {number} [now]
 * @returns {{ key: 'bad' | 'tooBig' | 'limited' | 'network' | 'server', message: string | null, retry: string | null }}
 */
export function refusal(status, body, retryAfter = null, now = Date.now()) {
  const message = isObject(body) ? text(body.message, 500) || null : null;
  if (status === 0) return { key: 'network', message: null, retry: null };
  if (status === 413) return { key: 'tooBig', message: null, retry: null };
  if (status === 429) return { key: 'limited', message, retry: retryAfterText(retryAfter, now) };
  if (status >= 400 && status < 500) return { key: 'bad', message, retry: null };
  return { key: 'server', message: null, retry: null };
}

/**
 * How long to wait before asking for the status again: every 2.5 seconds for the first minute, then every 5.
 * @param {number} elapsedMs since the upload was accepted
 */
export const pollDelay = (elapsedMs) => (elapsedMs < 60_000 ? 2_500 : 5_000);

/**
 * After this long without a result the page stops asking and says so: a minute past the scorer's own 30 minutes, after
 * which it fails the call itself and gives the visitor's try back, so a slow call that does finish is still shown.
 */
export const GIVE_UP_MS = 31 * 60_000;

/**
 * "1:05" for 65 seconds.
 * @param {number} ms
 */
export function clock(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/**
 * "4.2 MB" for a file's size.
 * @param {number} bytes
 */
export function sizeText(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
