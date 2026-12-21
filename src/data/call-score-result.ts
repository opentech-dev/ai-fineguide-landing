// The words of the free call score result's charts (src/pages/tools/call-score.astro, drawn by
// src/lib/call-score-charts.ts): the score's grade, the customer's satisfaction and mood, the conversation flow, the
// scorecard donut and the talk share, as the Voice QA call page shows them. The rest of the tool's copy is
// callScoreTool in ./call-scoring.ts. English only, as the page is.
export const callScoreResult = {
  quality: 'Quality score',
  grades: { excellent: 'Excellent', good: 'Good', fair: 'Fair', attention: 'Needs attention', poor: 'Poor' },
  satisfaction: 'Customer satisfaction',
  mood: 'Customer mood',
  moods: { positive: 'Positive', neutral: 'Neutral', negative: 'Negative' },
  flow: 'Conversation flow',
  flowAria: 'Customer mood over the call',
  flowStart: 'at the start',
  flowEnd: 'at the end',
  signals: 'Signals',
  scorecard: 'Scorecard',
  outcomes: { pass: 'Met', partial: 'Partly', fail: 'Missed' },
  points: 'points',
  partly: 'partly met',
  talk: 'Talk share',
  staff: 'Staff',
  customer: 'Customer',
  words: 'words',
} as const;
