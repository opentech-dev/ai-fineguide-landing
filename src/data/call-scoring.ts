/**
 * Copy for the call-scoring offer (/call-scoring/) and the free call score tool (/tools/call-score/).
 *
 * English only for now (src/pseo/config.mjs, ENGLISH_ONLY_PAGES): there is no Romanian or Russian copy yet and no
 * made-language copy, so the text lives here rather than in src/i18n/en.ts, whose sections every language must have.
 *
 * What the pages say the product does is what the Voice QA page already says (src/i18n/en.ts, voiceQaPage) or what
 * the app does today (Needs attention). The example call in the hero is marked as an example on the page.
 */

/**
 * Whether the free call scorer (/tools/call-score/) answers. Until it is switched on, the call-scoring page and the
 * footer leave out every link to it; the page itself stays reachable at its address. Set to true when it is on.
 */
export const CALL_SCORE_TOOL_LIVE = false;

/** The product's page in each hand-written language: English here, Romanian and Russian the Voice QA copy moved to
 *  /ro/call-scoring/ and /ru/call-scoring/ (apache/fineguide.conf sends /voice-qa/ in every language here). */
export const CALL_SCORING_ALTERNATES: Array<[string, string]> = [
  ['en', '/call-scoring/'],
  ['ro', '/ro/call-scoring/'],
  ['ru', '/ru/call-scoring/'],
];

/** The sign-up that starts the call-scoring trial (the app reads `start`). */
export const CALL_SCORING_SIGNUP = 'https://app.fineguide.ai/register?start=call-scoring';
export const CALL_SCORING_PATH = '/call-scoring/';
export const CALL_SCORE_TOOL_PATH = '/tools/call-score/';

// Wording (2026-12-19): the page says "scorecard" for the list of checks a team defines, the word every call scoring
// vendor and buyer uses (no competitor's title or headline says "rules"); the app calls each check a rule. The
// headline leads with the search term, "AI call scoring", and the one thing a manager wants from it.
export const callScoringPage = {
  meta: {
    title: 'AI Call Scoring Software: Score 20 Calls Free | Fineguide',
    description:
      'Every sales and service call scored out of 100 against your team’s scorecard, with the reasons, and a daily list of the calls that need you. 20 calls free.',
  },
  hero: {
    eyebrow: 'For sales and service teams of 10 to 200 people',
    title: 'AI call scoring:',
    titleAccent: ' know how every call went.',
    subtitle:
      'Fineguide listens to every call so you don’t have to, and scores it out of 100 against your team’s scorecard: did the agent introduce themselves, ask before naming a price, agree a next step? Each day you see which calls need you, and why.',
    ctaPrimary: 'Score 20 of your calls free',
    ctaSecondary: 'Score one call now',
  },
  example: {
    label: 'Example',
    title: 'Inbound sales call',
    meta: '6 min 40 s · 5-point scorecard',
    score: 72,
    rules: [
      { name: 'Greeted the caller and said who they are', passed: true, comment: 'Gave the company name and their own in the first line.' },
      { name: 'Asked what the caller needs before naming a price', passed: true, comment: 'Asked about timing and budget first.' },
      { name: 'Explained the price clearly', passed: true, comment: 'Said what is included and what costs extra.' },
      { name: 'Confirmed how to reach the caller', passed: false, comment: 'Did not check the email the offer goes to.' },
      { name: 'Agreed the next step', passed: false, comment: 'The call ended without a time to follow up.' },
    ],
    footnote: 'Each point comes with the words from the call that decided it.',
  },
  what: {
    eyebrow: 'What it does',
    heading: 'Every call, the same scorecard, every day.',
    body:
      'A manager can listen to a few calls a day. Fineguide scores all of them the same way, so you see what really happens on the phone, not only the calls somebody had time for.',
    items: [
      {
        term: 'Every call',
        desc: 'Calls come in from your phone system, the Fineguide call recording app for Android, the API or an upload. Each one is transcribed and scored. Nobody has to pick which calls to hear.',
      },
      {
        term: 'Your own scorecard',
        desc: 'A scorecard is the list of things a good call includes, written in plain words: how to open, what to ask, how to answer a price question, what to agree before hanging up. Start from one of eight ready scorecards or write your own. Each team has its own scorecard, with up to 50 points on it, and every call gets a score out of 100.',
      },
      {
        term: 'The reason for every mark',
        desc: 'Each point of the scorecard comes back with a score, the reasoning, direct quotes from the call and one suggestion for the agent. A coaching talk starts from what was said, not from opinion.',
      },
      {
        term: 'The AI’s calls too',
        desc: 'If an AI voice agent answers some of your calls, add its recordings the same way and score them against a scorecard of their own, or the one your people use. There is a ready scorecard for AI voice agents.',
      },
      {
        term: 'What needs attention today',
        desc: 'Each day, Needs attention lists the calls that meet the conditions you set: a low score, a point of the scorecard missed, an outcome you care about. A manager starts there, not at the top of a call log.',
      },
      {
        term: 'In your language',
        desc: 'Scores, reasoning and suggestions come back in the language you choose, whatever language the call was in.',
      },
    ],
  },
  trial: {
    eyebrow: 'How the trial works',
    heading: 'Your calls, your scorecard, before you decide anything.',
    body: 'The trial runs on real calls from your own team, so what you see is your team, not a demo.',
    steps: [
      'Create your Fineguide account. It is free and needs no card.',
      'Start from a ready scorecard for your kind of calls, or write your own. Change any point in plain words.',
      'Add your calls, 20 calls free in your first 14 days, up to 10 minutes each. Upload the recordings, or connect your phone system so new calls come in on their own.',
      'Read each call’s score, its summary and the points it missed, and see which calls Needs attention picks out.',
      'If it helps, choose a plan for your team. If not, you have paid nothing.',
    ],
  },
  offer: {
    eyebrow: 'The offer',
    heading: 'Score 20 of your calls free.',
    body: 'Twenty real calls tell you more than any demo. You get 20 calls free in your first 14 days, up to 10 minutes each. Sign up, add your calls, and read what your team does well and what it misses.',
    items: [
      { term: 'Your calls', desc: 'Real recordings from your own team, not a sample somebody picked for you.' },
      { term: 'Your scorecard', desc: 'Start from a ready scorecard or write your own, and change it as often as you like.' },
      { term: 'No card', desc: 'The account is free and needs no card. You choose a plan only if you want to go on.' },
    ],
    cta: 'Score 20 of your calls free',
    toolLink: 'Or score one call now, without an account',
  },
  travel: {
    eyebrow: 'For travel sales teams',
    heading: 'Get ready for the January and February peak.',
    body:
      'For many travel agencies, January and February bring the busiest booking weeks of the year. New seasonal agents start, the phones ring all day, and nobody has time to listen back. Set up call scoring now, while it is quieter, and every call in the peak is checked against your scorecard.',
    items: [
      { term: 'Before the quote', desc: 'Asked for the dates, how many people are travelling and the budget before naming a price.' },
      { term: 'Extras', desc: 'Offered travel insurance and transfers where they fit the trip.' },
      { term: 'Documents', desc: 'Checked that the names match the passports and said which documents the customer needs.' },
      { term: 'The next step', desc: 'Agreed when the offer will be sent and when to call back.' },
      { term: 'New agents', desc: 'Read the first calls of each new agent the same day, and coach them on the point they missed.' },
    ],
    note: 'These are examples of what travel teams put on their scorecard. Yours is your own.',
    link: 'How travel businesses use Fineguide',
    linkHref: '/industries/hotels-travel/',
  },
  // Carried from the Voice QA page when it was merged into this one (src/i18n/en.ts, voiceQaPage: sources and
  // reporting). Phone systems named are the ones Voice QA imports from today (2026-12-20, backoffice origin/main:
  // phone-systems/presets.ts and custom/templates.ts): Aircall, a custom HTTP connection with the Moldcell template, and
  // the Android app. 3CX, Asterisk, FreePBX and Twilio are the AI phone agent's SIP providers, not call sources.
  sources: {
    eyebrow: 'Getting calls in',
    heading: 'Upload them, connect your phone system, or post them.',
    body: 'Nothing is scored until you ask for it, or until you switch on automatic scoring for a team.',
    items: [
      { term: 'Upload', desc: 'Drop in one recording or a batch: MP3, WAV, M4A or MP4, up to 50 MB each.' },
      { term: 'Your phone system', desc: 'Connect Aircall, or any phone system that lets you read its call history and recordings through an API (Moldcell’s virtual PBX has a ready template), and new calls arrive on their own. Using something else? Ask us before you sign up.' },
      { term: 'Mobile phones', desc: 'Teams that call from their own phones record with the Fineguide app for Android, and the calls arrive the same way.' },
      { term: 'API', desc: 'Post a recording, a link to one, or a transcript you already have, and read back the scores and transcripts.' },
    ],
  },
  managers: {
    eyebrow: 'What managers see',
    heading: 'One call is an incident. Ten is a pattern.',
    body: 'Each score tells an agent how they did. The views above them show where the team is losing customers.',
    items: [
      { term: 'By team and agent', desc: 'Average score, how it compares with last month, and who is furthest ahead and furthest behind.' },
      { term: 'By point', desc: 'Which points of the scorecard the team meets and which they keep missing, so training goes where it is needed.' },
      { term: 'Over time', desc: 'Score, minutes scored and call volume, day by day.' },
      { term: 'Into your systems', desc: 'Every finished call can be sent to your own webhook, or to AmoCRM or Kommo.' },
    ],
  },
  // Deep dive, the coaching half of the product: the tutorial and the way to /call-coaching/ (src/data/call-coaching.ts).
  coaching: {
    eyebrow: 'Then coach',
    heading: 'Coach on the exact moment the call went wrong.',
    body: 'Open any scored call in Deep dive: the whole call on one timeline, every lost point where it was lost, a score you can correct, and notes your agent listens to on their own call.',
    link: 'How call coaching works',
  },
  /** The second button of the hero and the closing while the free scorer is off (CALL_SCORE_TOOL_LIVE). */
  demo: 'Schedule a demo',
  tool: {
    eyebrow: 'Free tool',
    heading: 'Not ready to sign up? Score one call now.',
    body:
      'Upload one recording and get its score, a short summary and how it did on a general scorecard for sales and service calls. No account needed.',
    cta: 'Score one call free',
  },
  closing: {
    heading: 'See your own calls scored.',
    body: 'Your calls, scored against your scorecard: 20 calls free in your first 14 days, up to 10 minutes each. The account is free and needs no card.',
    ctaPrimary: 'Score 20 of your calls free',
    ctaSecondary: 'Score one call now',
  },
} as const;

export const callScoreTool = {
  meta: {
    title: 'Free Call Score: Upload a Call, Get Its Score | Fineguide',
    description:
      'Upload one sales or service call and get a score out of 100, a short summary and a point by point check against a general scorecard. Free, no account needed.',
  },
  hero: {
    eyebrow: 'Free call score',
    title: 'Upload a call.',
    titleAccent: ' See how it scored.',
    subtitle:
      'Fineguide transcribes the recording and checks it against a general scorecard for inbound sales and service calls. You get a score out of 100, a short summary and each point with a comment. No account needed.',
    more: 'Want this on every call, against your own scorecard?',
    moreLink: 'See call scoring',
  },
  form: {
    fileLabel: 'Call recording',
    fileChoose: 'Choose an audio file',
    fileDrop: 'or drop it here',
    fileHint: 'MP3 or WAV. Up to 25 MB and 10 minutes.',
    fileChange: 'Choose another file',
    emailLabel: 'Your email',
    emailHint: 'So we can stop misuse and send you one follow-up email.',
    consent: 'I agree to the',
    consentLink: 'privacy policy',
    consentRest: 'and to one follow-up email about this result.',
    honeypot: 'Website',
    submit: 'Score my call',
    rights: 'Only upload a call you are allowed to share.',
  },
  progress: {
    heading: 'Scoring your call',
    upload: 'Uploading',
    scoring: 'Listening and scoring',
    result: 'Your result',
    note: 'A long call can take a few minutes. Keep this page open.',
  },
  result: {
    heading: 'Your call scored',
    outOf: 'out of 100',
    summary: 'Summary',
    rules: 'Point by point',
    met: 'met',
    missed: 'missed',
    ctaHeading: 'Now score 20 calls against your own scorecard.',
    ctaBody:
      'This call was checked against a general scorecard. With an account, you use your team’s own scorecard, and you get 20 calls free in your first 14 days, up to 10 minutes each.',
    cta: 'Score 20 of your calls free',
    again: 'Score another call',
  },
  errors: {
    noFile: 'Choose a recording first.',
    empty: 'That file is empty. Choose another recording.',
    tooBig: 'That file is larger than 25 MB. Save the call as MP3 or cut it, then try again.',
    notAudio: 'This tool takes MP3 and WAV recordings. Save the call as MP3 or WAV, then try again.',
    tooLong: 'That call is longer than 10 minutes. Choose a shorter call.',
    email: 'Enter your email.',
    consent: 'Tick the box to agree to the privacy policy and one follow-up email.',
    bad: 'Something in the form is not right. Check the file and your email, then try again.',
    limited: 'You have scored as many calls as the free tool allows for now.',
    tryAgain: 'Try again',
    network: 'We could not reach the scorer. Check your connection and try again.',
    server: 'The scorer is not answering right now. Try again in a few minutes.',
    failed: 'We could not score this call. Try again, or try another recording.',
    botCheck: 'We could not confirm that you are a person. Please try again.',
    lost: 'We could not find this result any more. Score the call again.',
    slow: 'This is taking longer than it should. Try again later, or with a shorter call.',
  },
  what: {
    eyebrow: 'What you get',
    heading: 'A score, a summary and the reasons.',
    items: [
      { term: 'A score out of 100', desc: 'How the call did on a general scorecard for inbound sales and service calls.' },
      { term: 'A short summary', desc: 'What the call was about and how it went, in a few sentences.' },
      { term: 'Point by point', desc: 'Each point of the scorecard, met or missed, with a short comment on why.' },
    ],
  },
  how: {
    eyebrow: 'How it works',
    heading: 'Four steps, one call.',
    steps: [
      'Upload one recording of a sales or service call.',
      'The call is transcribed and checked against a general scorecard for inbound sales and service calls.',
      'You see the score, a summary and each point with a short comment.',
      'Want this on every call, against your own scorecard? Score 20 calls free in your first 14 days, up to 10 minutes each.',
    ],
  },
  questions: {
    eyebrow: 'Questions',
    heading: 'Before you upload.',
    items: [
      { term: 'Which calls work?', desc: 'A recording of a phone call between someone on your team and a customer, as an MP3 or WAV file of up to 25 MB and 10 minutes.' },
      { term: 'Can I use my own scorecard?', desc: 'Not here. This tool uses one general scorecard. With an account, you use your own, and you get 20 calls free in your first 14 days, up to 10 minutes each.' },
      { term: 'Is there a limit?', desc: 'Yes, a daily one, so the tool stays free for everybody. If you reach it, the page tells you when to try again.' },
    ],
  },
  closing: {
    heading: 'Every call, against your own scorecard.',
    body: 'One call shows how scoring works. Twenty of your own calls show what your team does on the phone.',
    ctaPrimary: 'Score 20 of your calls free',
    ctaSecondary: 'How call scoring works',
  },
} as const;
