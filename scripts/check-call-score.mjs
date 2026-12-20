#!/usr/bin/env node
// @ts-check
/**
 * `npm run check:call-score` — the free call score tool's rules (src/lib/call-score.mjs): which files and forms are
 * sent, how the scorer's answers are read, and what a refused upload says. Exits 1 on the first case that fails.
 */
import assert from 'node:assert/strict';
import {
  MAX_BYTES,
  SIGNUP_FALLBACK,
  acceptedId,
  clock,
  fileProblem,
  formProblem,
  pollDelay,
  readStatus,
  refusal,
  retryAfterText,
  safeSignupUrl,
  sizeText,
} from '../src/lib/call-score.mjs';

let n = 0;
/** @param {string} name @param {() => void} fn */
const check = (name, fn) => {
  try {
    fn();
    n++;
  } catch (e) {
    console.error(`✗ ${name}\n${e instanceof Error ? e.message : e}`);
    process.exit(1);
  }
};

const MB = 1024 * 1024;
/** @type {Array<[string, Parameters<typeof fileProblem>[0], number | null, ReturnType<typeof fileProblem>]>} */
const files = [
  ['no file', null, null, 'noFile'],
  ['empty file', { size: 0, type: 'audio/mpeg', name: 'a.mp3' }, null, 'empty'],
  ['25 MB exactly is fine', { size: MAX_BYTES, type: 'audio/mpeg', name: 'a.mp3' }, null, null],
  ['over 25 MB', { size: MAX_BYTES + 1, type: 'audio/mpeg', name: 'a.mp3' }, null, 'tooBig'],
  ['audio type', { size: MB, type: 'audio/wav', name: 'call' }, null, null],
  ['no type, MP3 extension', { size: MB, type: '', name: 'Call 12.MP3' }, null, null],
  ['generic type, WAV extension', { size: MB, type: 'application/octet-stream', name: 'call.wav' }, null, null],
  ['m4a, which the scorer cannot measure', { size: MB, type: 'audio/mp4', name: 'call.m4a' }, null, 'notAudio'],
  ['ogg, which the scorer cannot measure', { size: MB, type: 'audio/ogg', name: 'call.ogg' }, null, 'notAudio'],
  ['a PDF', { size: MB, type: 'application/pdf', name: 'notes.pdf' }, null, 'notAudio'],
  ['an image', { size: MB, type: 'image/png', name: 'call.png' }, null, 'notAudio'],
  ['10 minutes exactly is fine', { size: MB, type: 'audio/mpeg', name: 'a.mp3' }, 600, null],
  ['over 10 minutes', { size: MB, type: 'audio/mpeg', name: 'a.mp3' }, 600.5, 'tooLong'],
  ['length unknown: the scorer decides', { size: MB, type: 'audio/mpeg', name: 'a.mp3' }, null, null],
  ['length not a number: the scorer decides', { size: MB, type: 'audio/mpeg', name: 'a.mp3' }, Infinity, null],
];
for (const [name, file, seconds, want] of files) check(`fileProblem: ${name}`, () => assert.equal(fileProblem(file, seconds), want));

const ok = { size: MB, type: 'audio/mpeg', name: 'a.mp3' };
/** @type {Array<[string, Parameters<typeof formProblem>[0], ReturnType<typeof formProblem>]>} */
const forms = [
  ['all there', { file: ok, email: 'ana@example.com', consent: true }, null],
  ['email with spaces around', { file: ok, email: '  ana@example.com ', consent: true }, null],
  ['the file first', { file: null, email: '', consent: false }, 'noFile'],
  ['no email', { file: ok, email: '', consent: true }, 'email'],
  ['not an email', { file: ok, email: 'ana@example', consent: true }, 'email'],
  ['no consent', { file: ok, email: 'ana@example.com', consent: false }, 'consent'],
  ['too long a call', { file: ok, seconds: 900, email: 'ana@example.com', consent: true }, 'tooLong'],
];
for (const [name, f, want] of forms) check(`formProblem: ${name}`, () => assert.equal(formProblem(f), want));

const NOW = Date.parse('2026-12-18T10:00:00Z');
/** @type {Array<[string | null, string | null]>} */
const retries = [
  [null, null],
  ['', null],
  ['soon', null],
  ['30', 'in a minute'],
  ['89', 'in a minute'],
  ['600', 'in about 10 minutes'],
  ['3540', 'in about 59 minutes'],
  ['3600', 'in about an hour'],
  ['7200', 'in about 2 hours'],
  ['86400', 'tomorrow'],
  ['Fri, 18 Dec 2026 10:20:00 GMT', 'in about 20 minutes'],
  ['Fri, 18 Dec 2026 09:00:00 GMT', 'in a minute'],
];
for (const [header, want] of retries) check(`retryAfterText: ${header}`, () => assert.equal(retryAfterText(header, NOW), want));

/** @type {Array<[unknown, string]>} */
const signups = [
  ['https://app.fineguide.ai/register?start=call-scoring&email=a%40b.c', 'https://app.fineguide.ai/register?start=call-scoring&email=a%40b.c'],
  ['http://app.fineguide.ai/register', SIGNUP_FALLBACK],
  ['https://app.fineguide.ai.evil.com/register', SIGNUP_FALLBACK],
  ['https://evil.com/?https://app.fineguide.ai/', SIGNUP_FALLBACK],
  ['javascript:alert(1)', SIGNUP_FALLBACK],
  ['/register', SIGNUP_FALLBACK],
  [undefined, SIGNUP_FALLBACK],
  [42, SIGNUP_FALLBACK],
];
for (const [url, want] of signups) check(`safeSignupUrl: ${String(url)}`, () => assert.equal(safeSignupUrl(url), want));

const signupUrl = 'https://app.fineguide.ai/register?start=call-scoring';
/** @type {Array<[string, unknown, unknown]>} */
const statuses = [
  ['processing', { status: 'processing', signupUrl }, { status: 'processing' }],
  [
    'done',
    { status: 'done', signupUrl, result: { score: 72, summary: ' A booking call. ', rules: [{ name: 'Greeted', passed: true, comment: 'Yes.' }, { name: 'Next step', passed: false, comment: '' }] } },
    { status: 'done', signupUrl, result: { score: 72, summary: 'A booking call.', rules: [{ name: 'Greeted', passed: true, comment: 'Yes.' }, { name: 'Next step', passed: false, comment: '' }] } },
  ],
  ['score rounded', { status: 'done', signupUrl, result: { score: 71.6, summary: '', rules: [] } }, { status: 'done', signupUrl, result: { score: 72, summary: '', rules: [] } }],
  ['score kept to 100', { status: 'done', signupUrl, result: { score: 140, summary: '', rules: [] } }, { status: 'done', signupUrl, result: { score: 100, summary: '', rules: [] } }],
  ['score kept to 0', { status: 'done', signupUrl, result: { score: -3, summary: '', rules: [] } }, { status: 'done', signupUrl, result: { score: 0, summary: '', rules: [] } }],
  [
    'rules without a name left out, passed only when true',
    { status: 'done', signupUrl, result: { score: 50, rules: [null, { passed: true }, { name: 'Asked', passed: 'yes' }, 'x'] } },
    { status: 'done', signupUrl, result: { score: 50, summary: '', rules: [{ name: 'Asked', passed: false, comment: '' }] } },
  ],
  ['an untrusted sign-up link replaced', { status: 'processing', signupUrl: 'https://evil.com' }, { status: 'processing' }],
  ['failed with a message', { status: 'failed', message: 'No speech in the recording.', signupUrl }, { status: 'failed', message: 'No speech in the recording.', signupUrl }],
  ['failed with no message', { status: 'failed' }, { status: 'failed', message: '', signupUrl: SIGNUP_FALLBACK }],
  ['done without a result', { status: 'done', signupUrl }, null],
  ['done without a score', { status: 'done', signupUrl, result: { summary: 'x' } }, null],
  ['done with a score as text', { status: 'done', signupUrl, result: { score: '72' } }, null],
  ['an unknown status', { status: 'queued' }, null],
  ['not an object', 'done', null],
  ['nothing', null, null],
];
for (const [name, body, want] of statuses) check(`readStatus: ${name}`, () => assert.deepEqual(readStatus(body), want));
check('readStatus: a done result names its sign-up link', () => {
  const s = readStatus({ status: 'done', signupUrl: 'https://evil.com', result: { score: 1 } });
  assert.equal(s && 'signupUrl' in s ? s.signupUrl : null, SIGNUP_FALLBACK);
});

/** @type {Array<[unknown, string | null]>} */
const accepted = [
  [{ id: 'k3J9_x-2mQpL8vR4', statusUrl: '/api/core/public/call-score/k3J9_x-2mQpL8vR4' }, 'k3J9_x-2mQpL8vR4'],
  [{ id: 'short' }, null],
  [{ id: '../../admin' }, null],
  [{ id: 'abc def ghi jkl' }, null],
  [{ id: 12345678 }, null],
  [{}, null],
  [null, null],
];
for (const [body, want] of accepted) check(`acceptedId: ${JSON.stringify(body)}`, () => assert.equal(acceptedId(body), want));

/** @type {Array<[string, [number, unknown, string | null], ReturnType<typeof refusal>]>} */
const refusals = [
  ['nothing answered', [0, null, null], { key: 'network', message: null, retry: null }],
  ['400 with the API message', [400, { message: 'The file is not audio.' }, null], { key: 'bad', message: 'The file is not audio.', retry: null }],
  ['400 with no message', [400, null, null], { key: 'bad', message: null, retry: null }],
  ['413 from the proxy', [413, '<html>', null], { key: 'tooBig', message: null, retry: null }],
  ['429 with a message and a wait', [429, { message: 'One free call a day per email.' }, '3600'], { key: 'limited', message: 'One free call a day per email.', retry: 'in about an hour' }],
  ['429 with no message or wait', [429, null, null], { key: 'limited', message: null, retry: null }],
  ['500', [500, { message: 'stack trace' }, null], { key: 'server', message: null, retry: null }],
  ['502', [502, null, null], { key: 'server', message: null, retry: null }],
];
for (const [name, [status, body, ra], want] of refusals) check(`refusal: ${name}`, () => assert.deepEqual(refusal(status, body, ra, NOW), want));

/** @type {Array<[string, unknown, unknown]>} */
const small = [
  ['pollDelay at the start', pollDelay(0), 2_500],
  ['pollDelay after a minute', pollDelay(60_000), 5_000],
  ['clock 0', clock(0), '0:00'],
  ['clock 65 s', clock(65_400), '1:05'],
  ['clock 10 min', clock(600_000), '10:00'],
  ['sizeText KB', sizeText(300 * 1024), '300 KB'],
  ['sizeText tiny', sizeText(10), '1 KB'],
  ['sizeText MB', sizeText(4.25 * MB), '4.3 MB'],
];
for (const [name, got, want] of small) check(name, () => assert.equal(got, want));

console.log(`✓ call score: ${n} cases`);
