/**
 * Copy for the call coaching page (/call-coaching/): Deep dive in Voice QA, as its tutorial shows it
 * (youtube.com/watch?v=QX4j-uO5fuw, "Coach every sales call with Deep dive", on the Fineguide channel, 2026-12-18).
 *
 * English only for now (src/pseo/config.mjs, ENGLISH_ONLY_PAGES), like /call-scoring/, so the text lives here rather
 * than in src/i18n/en.ts. Every sentence says what Deep dive does in that video; nothing it does not show. The call,
 * the company and the people in the video and its still frame are sample data, as its description says.
 */
import { CALL_SCORING_PATH } from './call-scoring';

export const CALL_COACHING_PATH = '/call-coaching/';

/** The tutorial, as it is on YouTube: its own title, description, upload day, length and chapters. */
export const deepDiveVideo = {
  id: 'QX4j-uO5fuw',
  title: 'Coach every sales call with Deep dive | FineGuide Voice QA tutorial',
  description:
    'How to turn one scored call into a coaching conversation with Deep dive in FineGuide Voice QA: find the missed opportunities, check the score, write coaching notes on the exact moments, and see what the agent gets.',
  uploadDate: '2026-12-18',
  seconds: 439,
  poster: '/images/video/deep-dive-coaching.jpg',
  chapters: [
    { at: 0, label: 'Introduction' },
    { at: 33, label: 'Where Deep dive lives' },
    { at: 66, label: 'Read a call at a glance' },
    { at: 115, label: 'Find the missed opportunities' },
    { at: 183, label: 'Check the score' },
    { at: 214, label: 'Write coaching notes' },
    { at: 288, label: 'Before you send' },
    { at: 340, label: 'What the agent sees' },
    { at: 399, label: 'Closing the loop' },
  ],
  playLabel: 'Play the 7-minute tour of Deep dive',
  chaptersLabel: 'Jump to',
};

export const callCoachingPage = {
  meta: {
    title: 'Call Coaching Software: Coach Every Sales Call | Fineguide',
    description:
      'Deep dive shows where a call went wrong, lets you check its score, and leaves coaching notes on the exact moments your agent can listen to. 20 calls free.',
  },
  hero: {
    eyebrow: 'Call coaching with Deep dive',
    title: 'Coach on the exact moment',
    titleAccent: 'the call went wrong.',
    subtitle:
      'Deep dive puts a scored call on one timeline, takes you to every point it lost, lets you check the score, and turns it into notes your agent can listen to, each on its own moment of the call.',
    ctaPrimary: 'Score 20 of your calls free',
    ctaSecondary: 'See call scoring',
  },
  glance: {
    eyebrow: 'Read a call at a glance',
    heading: 'The whole call on one line.',
    body: 'The agent speaks above the line, the customer below. A purple line follows the customer’s tone, each part of the call is shaded from green to red by how it scored, and every red dot is a rule that lost points.',
    items: [
      { term: 'The story first', desc: 'You see where the call turned: good questions in green, then the price comes in, the shading turns red and the customer’s tone drops.' },
      { term: 'The facts under it', desc: 'Who talked, the longest agent turn, silences, talk-overs and how many questions each side asked. Click any of them to jump to that moment.' },
      { term: 'The transcript follows', desc: 'It moves with the recording. Search what was said, or show only the agent or only the customer.' },
    ],
  },
  missed: {
    eyebrow: 'Find the missed opportunities',
    heading: 'Every point the call lost, where it was lost.',
    body: 'Press N, or use Issues, and Deep dive takes you to the next lost point. Every line that cost points is marked where it was said.',
    items: [
      { term: 'The exact words', desc: 'Each rule that lost points comes with the words that cost them and why the evaluator scored it that way.' },
      { term: 'Where the points went', desc: 'Lost points are added up by category, so you see whether the pricing, the closing or the opening is worth coaching.' },
    ],
  },
  check: {
    eyebrow: 'Check the score',
    heading: 'You know your team. Correct the score where it is wrong.',
    body: 'An evaluation is a strong first read. For each lost point you can agree, correct the score with your reason, or write a note. The call’s score moves, and the agent sees which rule you corrected and why.',
  },
  notes: {
    eyebrow: 'Write coaching notes',
    heading: 'Notes on the exact moment, in three kinds.',
    body: 'Drag across the timeline to pick a stretch, or press I and O while you listen, then press Note. Each note sits on the timeline where it happened.',
    items: [
      { term: 'Well done', desc: 'Something to keep doing. Praise counts: coaching that only lists mistakes rarely lands.' },
      { term: 'To improve', desc: 'Something to do differently, in a sentence or two, the way you would say it to their face.' },
      { term: 'Managers only', desc: 'For your team alone. A colleague can answer in a comment on the note, and the agent never sees any of it.' },
      { term: 'Listening closely', desc: 'Loop or zoom into a stretch and skip the silences. Press the question mark for every keyboard shortcut.' },
    ],
  },
  agent: {
    eyebrow: 'What the agent gets',
    heading: 'One page, made for the agent.',
    body: 'Before anything goes out, switch to what the agent sees. Write the one thing they should take from the call and press Send. Once it is sent, the coaching is fixed: nobody can quietly change what the agent was told.',
    items: [
      { term: 'A notification', desc: 'The agent hears about it in Fineguide, and finds it under My calls, with a count of the coaching they have not read yet.' },
      { term: 'Their score, with your correction', desc: 'The rule you corrected, the old score, the new one and your reason.' },
      { term: 'The moments, ready to play', desc: 'Numbered as they are on the recording. One click plays exactly that stretch of their own call, one by one or all at once.' },
      { term: 'A reply', desc: 'They can reply on any moment and press I have read it, with a line back to you if they want.' },
    ],
  },
  loop: {
    eyebrow: 'Closing the loop',
    heading: 'See that the coaching landed.',
    body: 'The call’s evaluation shows that the agent read your coaching, with their reply. On Calls, the coaching column and filter show what is in progress, sent and read, so nothing gets sent and forgotten.',
  },
  faq: {
    heading: 'Call coaching: common questions',
    items: [
      {
        q: 'What is Deep dive?',
        a: 'Deep dive is the part of Fineguide Voice QA where a manager reviews one scored call on its timeline and turns it into coaching for the agent. Open any scored call in Voice QA and press Deep dive.',
      },
      {
        q: 'Does the agent see managers-only notes?',
        a: 'No. Managers-only notes and the comments on them stay with your team. The agent gets the Well done and To improve notes, each with its moment to play, your corrected score and your short note.',
      },
      {
        q: 'Can I change the coaching after it is sent?',
        a: 'No. Once it is sent, what the agent was told is fixed. You and your team can still add managers-only notes.',
      },
      {
        q: 'What if the evaluator scored a rule wrongly?',
        a: 'Every lost point can be checked. Agree with it, correct the score with your reason, or leave a note. The agent sees which rule you corrected and why.',
      },
      {
        q: 'Does the agent need a Fineguide account?',
        a: 'Yes, to read the coaching. If they do not have one yet, you can invite them from the screen where you send it.',
      },
      {
        q: 'How do I try it on my own calls?',
        a: 'Sign up and score 20 of your calls free in your first 14 days, up to 10 minutes each, with no card. Then open any scored call and press Deep dive.',
      },
    ],
    reading: ['/blog/coach-call-center-agents-with-voice-qa/'],
  },
  closing: {
    heading: 'Coach your own calls.',
    body: 'Score 20 of your calls free in your first 14 days, then open any of them in Deep dive. The account is free and needs no card.',
    ctaPrimary: 'Score 20 of your calls free',
    ctaSecondary: 'See call scoring',
  },
} as const;

export { CALL_SCORING_PATH };
