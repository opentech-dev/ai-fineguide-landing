/**
 * The Voice AI index's words, written from the data so the HTML page and its Markdown copy say the same: each page's
 * short answer and questions, and the method. Only what was measured; no prices.
 */
import {
  BASE, DOWNLOADS, kindName, languagePath, languageView, longDate, modelLabel, pct, providerPath, providerView, secs, unitName, unitOf, unitShort,
  type Kind, type Language, type VoiceIndexData,
} from './data';

export interface Faq { q: string; a: string }

const list = (xs: string[]): string => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

export function languageAnswer(d: VoiceIndexData, kind: Kind, l: Language): string {
  const v = languageView(d, kind, l.code);
  const unit = unitShort(unitOf(l.code));
  const best = v.today.find((r) => r.errorRate != null);
  const fastest = [...v.today].filter((r) => r.totalMsP50 != null).sort((a, b) => a.totalMsP50! - b.totalMsP50!)[0];
  const failed = v.today.filter((r) => r.failures > 0);
  const w30 = v.w30.find((x) => x.errorRate != null);
  const what = kind === 'stt' ? `transcribing the same ${d.testSet.languages[l.code]?.clips.length ?? 10} ${l.name} FLEURS clips` : `speaking the same ${l.name} FLEURS sentences, scored by how well ${modelLabel(d, d.roundTripModel)} understood the audio`;
  const parts = [
    best ? `On ${longDate(v.last)}, ${modelLabel(d, best.model)} had the lowest ${unit} in ${l.name} (${pct(best.errorRate)}) of ${v.today.length} ${kind === 'stt' ? 'speech-to-text models' : 'voices'} ${what}.` : '',
    fastest ? `The fastest ${kind === 'stt' ? 'full transcript' : 'complete audio'} came from ${modelLabel(d, fastest.model)} (median ${secs(fastest.totalMsP50)}).` : '',
    w30 && v.w30.length ? `Over the last ${w30.days} measured days the lowest average ${unit} was ${modelLabel(d, w30.model)}'s (${pct(w30.errorRate)}).` : '',
    failed.length ? `${failed.length === 1 ? 'One model' : `${failed.length} models`} had failed requests that day.` : 'No request failed that day.',
  ];
  return parts.filter(Boolean).join(' ');
}

export function languageFaq(d: VoiceIndexData, kind: Kind, l: Language): Faq[] {
  const v = languageView(d, kind, l.code);
  const unit = unitName(unitOf(l.code));
  const ranked = v.w30.filter((x) => x.errorRate != null);
  const quick = [...v.w30].filter((x) => x.totalMs != null).sort((a, b) => a.totalMs! - b.totalMs!);
  const out: Faq[] = [];
  if (ranked.length) {
    out.push({
      q: kind === 'stt' ? `Which speech-to-text API is most accurate for ${l.name}?` : `Which text-to-speech voice is easiest to understand in ${l.name}?`,
      a: `In our daily measurements over the last ${ranked[0].days} days, ${list(ranked.slice(0, 3).map((x) => `${modelLabel(d, x.model)} (average ${unitShort(unitOf(l.code))} ${pct(x.errorRate)})`))} ${ranked.length > 1 ? 'were' : 'was'} the lowest. ` +
        (kind === 'stt' ? `The ${unit} counts the words a model got wrong, left out or added, against the reference transcript.` : `This is a round-trip measure: the voice's audio is transcribed by ${modelLabel(d, d.roundTripModel)}, and the ${unit} of that transcript against the sentence is the score. It measures how clearly words come through, not how natural the voice sounds.`),
    });
  }
  if (quick.length) {
    out.push({
      q: kind === 'stt' ? `Which speech-to-text API is fastest for ${l.name}?` : `Which text-to-speech engine is fastest in ${l.name}?`,
      a: `By the median time to the ${kind === 'stt' ? 'whole transcript of a 4–15 second clip' : 'last byte of a sentence\'s audio'} over the last ${quick[0].days} days: ${list(quick.slice(0, 3).map((x) => `${modelLabel(d, x.model)} (${secs(x.totalMs)})`))}. ` +
        (kind === 'stt' ? 'Times are measured from our server in Germany to each provider\'s file transcription API and include the network.' : 'The time to the first audio byte, which is what a caller waits for, is in the table above.'),
    });
  }
  out.push({
    q: 'How is this measured?',
    a: `Every day at 03:00 UTC the same fixed ${kind === 'stt' ? 'clips' : 'sentences'} from Google's FLEURS test set (CC BY 4.0) are sent to every model, one request at a time per provider. Transcripts are lower-cased and stripped of punctuation before scoring. The full method, including what is not measured, is at ${BASE}method/.`,
  });
  out.push({
    q: 'Can I use this data?',
    a: `Yes. The daily results are free to download as CSV and JSON under CC BY 4.0 (${DOWNLOADS.csv}); please credit Fineguide's Voice AI index and Google FLEURS.`,
  });
  return out;
}

export function providerAnswer(d: VoiceIndexData, provider: string): string {
  const v = providerView(d, provider);
  const name = d.providers[provider]?.name ?? provider;
  const lines = v.models.map((m) => {
    const ranked = m.languages.filter((x) => x.today?.errorRate != null).sort((a, b) => a.today!.errorRate! - b.today!.errorRate!);
    if (!ranked.length) return '';
    const best = ranked[0];
    const worst = ranked[ranked.length - 1];
    return `${m.model.label} was measured in ${m.languages.length} languages on ${longDate(v.last)}; its lowest ${unitShort(unitOf(best.language.code))} was in ${best.language.name} (${pct(best.today!.errorRate)})${ranked.length > 1 ? `, its highest in ${worst.language.name} (${pct(worst.today!.errorRate)})` : ''}.`;
  });
  return [`${name}'s ${v.models.length === 1 ? 'model' : `${v.models.length} models`} in the Fineguide Voice AI index, measured every day on the same open test set.`, ...lines].filter(Boolean).join(' ');
}

/** The method, as Markdown sections (the /voice-ai-index/method/ page and its Markdown copy). */
export function methodSections(d: VoiceIndexData): Array<{ h2: string; md: string }> {
  const stt = d.models.filter((m) => m.kind === 'stt');
  const tts = d.models.filter((m) => m.kind === 'tts');
  const el = tts.find((m) => m.ttsPerDay);
  const set = d.testSet;
  const ref = modelLabel(d, d.roundTripModel);
  return [
    {
      h2: 'What the index measures',
      md: [
        `Every day at 03:00 UTC, the same test material is sent to ${stt.length} speech-to-text models and ${tts.length} text-to-speech engines in ${d.languages.length} languages: ${list(d.languages.map((l) => l.name))}.`,
        '',
        `**Speech-to-text:** ${list(stt.map((m) => `${m.label} (\`${m.model}\`)`))}.`,
        '',
        `**Text-to-speech:** ${list(tts.map((m) => `${m.label} (\`${m.model}\`)`))}.`,
        '',
        'Every provider is asked the same way and gets the same material; none is treated differently. Each result records the model asked for, the model the provider reported (where it reports one), the endpoint and the time of the run.',
      ].join('\n'),
    },
    {
      h2: 'The test set',
      md: [
        `The audio and text come from [FLEURS](${set.sourceUrl}) ([paper](${set.paper})), Google's read-speech benchmark in 102 languages, licensed ${set.license}. Test set ${set.version} takes, for each language, the first 10 clips of the FLEURS **test** split, in the order its audio archive holds them, that:`,
        '',
        '- last 4 to 15 seconds,',
        '- read a sentence no earlier pick reads (one clip per sentence),',
        '- have no digit in their transcript, so no number ever has to be normalised ("25" against "twenty-five").',
        '',
        'Speakers are taken as they come; each clip\'s speaker gender (as FLEURS records it) is listed with the clip.',
        '',
        'Each clip was re-encoded losslessly from FLEURS\' 32-bit float WAV to 16 kHz mono 16-bit FLAC, and is checked against its SHA-256 before every run. The clips and their transcripts are the same every day, so a change in a number is a change in the model.',
        '',
        `For text-to-speech, each language's 5 shortest transcripts of those 10 are the sentences. Every engine speaks all 5 each day${el ? `, except ${el.label}, which speaks ${el.ttsPerDay} a day per language in turn (the character allowance of our account is the limit), so its daily sample is smaller` : ''}.`,
        '',
        `The clip ids, durations, transcripts and checksums are in the [JSON download](${DOWNLOADS.json}); the clips themselves are at \`${set.clipBaseUrl}/<language>/<clip id>.flac\`.`,
      ].join('\n'),
    },
    {
      h2: 'How each request is made and timed',
      md: [
        `Requests go from ${d.measuredFrom || 'our server in Germany'}. Providers run side by side; each provider's requests go one after another, so no request waits behind another of ours. A request with no answer within 60 seconds is a timeout.`,
        '',
        '**Speech-to-text** uses each provider\'s file (pre-recorded) API with the language named, the FLAC clip in the request:',
        '',
        ...stt.map((m) => `- ${m.label}: \`${m.endpoint}\`${m.streams ? ', answer streamed' : ''}.`),
        '',
        'Two times are kept per clip, from the moment the request is sent: **time to first text** (the first transcript text received) and **total time** (the whole transcript received). They differ only where the API streams its answer; elsewhere the transcript arrives in one piece. AssemblyAI\'s total includes the upload, its queue and polling every 0.4 seconds. Gemini is asked with a fixed instruction ("Transcribe this <language> speech recording verbatim … Output only the transcript") at temperature 0 with minimal thinking. Google access tokens are fetched outside the timed part.',
        '',
        `**Text-to-speech** uses each engine's streaming endpoint where it has one: **time to first audio byte** and **total time** (the last byte). Google Cloud Text-to-Speech is asked through its REST API, which answers in one piece, so its two times are equal. The voices are fixed: ${list(Object.entries({ ElevenLabs: d.voices.elevenlabsName, OpenAI: d.voices.openai, 'Google Chirp 3: HD': d.voices.chirp3, Gemini: d.voices.gemini }).filter(([, v]) => v).map(([k, v]) => `${k} "${v}"`))}.`,
      ].join('\n'),
    },
    {
      h2: 'Scoring: word and character error rate',
      md: [
        'Before scoring, the reference and the transcript are both normalised the same way:',
        '',
        '1. Unicode NFKC, then lower case. Diacritics are kept: "Inainte" for "Înainte" is an error.',
        '2. Every punctuation mark and symbol becomes a space; an apostrophe inside a word is dropped ("don\'t" matches "dont").',
        '3. Runs of spaces become one.',
        '4. Words are split on spaces. Japanese and Chinese have no spaces between words, so there every remaining character is one unit.',
        '',
        '**Error rate = (substitutions + deletions + insertions) ÷ units in the reference**, the minimum edit distance, summed over the day\'s samples of a model in a language (one rate for the whole set, not an average of per-clip rates). It is the word error rate (WER), or the character error rate (CER) for Japanese and Chinese. Lower is better; it can pass 100% when a model adds many words.',
        '',
        `**Text-to-speech intelligibility** is a round trip: each synthesised sentence is transcribed by ${ref}, always the same model with the language named, and scored against the sentence the same way. Deepgram makes none of the voices measured here, so no voice is heard by its maker\'s own model. A low round-trip error rate means the words came through clearly; it says nothing about how natural or pleasant the voice is.`,
        '',
        'A failed or timed-out request is counted in the failures and left out of the error rate and the times; both are shown next to each other.',
      ].join('\n'),
    },
    {
      h2: 'How the numbers are summarised',
      md: [
        'For each model, language and day: the number of samples, failures and timeouts, the error rate, and the median (p50) and 90th percentile (p90) of each time over the successful samples.',
        '',
        'Tables rank by error rate, then by median total time. The 7-, 30- and 90-day columns are the mean of the daily error rates and the median of the daily median times over the days measured in that window.',
        '',
        `A language or provider page is published once it has ${d.minDaysForPage} measured days. Every run is kept, failures included; a day that was not measured (or a run stopped by our daily spending cap) has no row rather than an estimate.`,
      ].join('\n'),
    },
    {
      h2: 'What is not measured',
      md: [
        '- **Price.** The index publishes no prices; see each provider\'s own pricing page.',
        '- **Live streaming.** Speech-to-text uses file APIs, not real-time WebSocket streams, so endpointing and partial results during speech are not measured.',
        '- **Phone audio and noise.** FLEURS is clean read speech at 16 kHz. Call audio (8 kHz), background noise, accents beyond the FLEURS speakers and spontaneous conversation would give higher error rates.',
        '- **Formatting.** Punctuation and capitals are removed before scoring; numbers are kept out of the test set.',
        '- **Naturalness.** No listening test (MOS) is run; the round trip measures intelligibility only.',
        '- **Other features:** diarisation, custom vocabulary, voice cloning, long recordings, other regions, rate limits and uptime beyond our own daily requests.',
        '- **Hidden model changes.** A provider may change what runs behind a model name; we record the model name or version it reports where it reports one.',
      ].join('\n'),
    },
    {
      h2: 'Data and licence',
      md: [
        `The results are free to use under [CC BY 4.0](${set.licenseUrl}): [CSV of every daily result](${DOWNLOADS.csv}) and [JSON with the test set, the models and the newest transcripts](${DOWNLOADS.json}). Please credit "Fineguide Voice AI index" with a link to ${'https://fineguide.ai'}${BASE}.`,
        '',
        `Test material: ${set.attribution}`,
        '',
        'Found a mistake? Write to ops@fineguide.ai.',
      ].join('\n'),
    },
  ];
}

/** Links between the index's pages: every published language page of a kind. */
export function publishedLanguages(d: VoiceIndexData, kind: Kind): Language[] {
  return d.pages.languages.filter((p) => p.kind === kind).map((p) => d.languages.find((l) => l.code === p.language)!).filter(Boolean);
}

export function publishedProviders(d: VoiceIndexData): Array<{ id: string; name: string; path: string }> {
  return d.pages.providers.map((p) => ({ id: p.provider, name: d.providers[p.provider]?.name ?? p.provider, path: providerPath(d.providers[p.provider]?.slug ?? p.provider) }));
}

export const languageTitle = (kind: Kind, l: Language): string =>
  kind === 'stt' ? `${l.name} speech-to-text benchmark: accuracy and speed` : `${l.name} text-to-speech benchmark: intelligibility and speed`;

export { kindName, languagePath };
