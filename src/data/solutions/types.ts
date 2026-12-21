/**
 * Copy for one "solution" page (a capability or channel page) on fineguide.ai, in English, Romanian and Russian.
 * One file per page next to this one; src/data/solutions/index.ts lists them, src/components/SolutionPage.astro renders them.
 */
export interface SolutionCopy {
  /** <title> ≤ 60 characters, ending in " | Fineguide"; description 140–160 characters. Both carry the page's main keyword. */
  meta: { title: string; description: string };
  /** H1 = title + titleAccent (the accent is rendered in colour). Subtitle 1–2 sentences. */
  hero: { eyebrow: string; title: string; titleAccent: string; subtitle: string };
  /** Answer-first block right under the hero: 2–3 sentences an AI assistant can quote verbatim:
      "<Category> is …. Fineguide's <thing> …". Plain facts, no hype. */
  definition: { heading: string; body: string };
  /** What it does: 5–8 rows, each a short term + one or two factual sentences. */
  capabilities: { eyebrow: string; heading: string; body: string; items: { term: string; desc: string }[] };
  /** How it works / how to start, in order: 3–5 steps, one sentence each. */
  steps: { eyebrow: string; heading: string; body: string; items: string[] };
  /** Hard facts in numbers and names: languages, channels, integrations, plans that include it, credits. 4–6 rows. */
  facts: { eyebrow: string; heading: string; items: { term: string; desc: string }[] };
  /** Who it is for (category pages): 3–5 kinds of team, each with what it gets. Rendered after the capabilities. */
  audience?: { eyebrow: string; heading: string; items: { term: string; desc: string }[] };
  /** How it compares with the usual alternatives (category pages): capabilities only, no prices; each row may link to
      the comparison or "best" guide that carries the vendor-sourced facts. Rendered after the facts. */
  alternatives?: { eyebrow: string; heading: string; body: string; items: { term: string; desc: string; path?: string; label?: string }[] };
  /** Internal links to related pages. `path` is the English path WITHOUT language prefix, e.g. '/call-scoring' or '/blog/kommo-integration-guide/'. 3–5 links. */
  related: { eyebrow: string; heading: string; links: { path: string; label: string; desc: string }[] };
  /** 5–7 questions in the words people type into Google or ask ChatGPT; answers 1–3 sentences, factual. Rendered visibly AND as FAQPage. */
  faq: { heading: string; items: { q: string; a: string }[] };
  closing: { heading: string; body: string };
}

export interface Solution {
  /** URL slug under the site root, e.g. 'ai-call-center' → /ai-call-center/, /ro/ai-call-center/, /ru/ai-call-center/ */
  slug: string;
  /** Hero image: one of the existing files in public/images/photos/ (account-review, agent-call, call-review,
      channels-phone, office-golden, partner-call, team-collab, voice-desk, tablet-review .jpg; all 1376×768). */
  image: string;
  /** A real product screen shown in the hero instead of the photo: a name in public/images/guide/ (its -800 and -1600
      .webp) and the 1600-wide file's size. The photo is still the page's link preview (og:image). */
  heroShot?: {
    name: string;
    width: number;
    height: number;
    /** the part shown, zoomed in a 16:10 frame so its text reads at hero size: its left and top edge and its width,
        as fractions of the image (as the home page's tour crops) */
    crop?: { x: number; y: number; w: number };
  };
  /** Alt text per language (of the screen when `heroShot` is set, else of the photo). */
  imageAlt: { en: string; ro: string; ru: string };
  /** The capability's name in JSON-LD (a Service node), e.g. 'Fineguide Call Center'. */
  appName: string;
  /** Date the claims were checked against the code (YYYY-MM-DD). */
  checked: string;
  /** Blog posts to read next (paths like '/blog/call-center-qa-checklist/'); titles come from the blog itself, and a
      post that is not published is skipped. */
  reading?: string[];
  /** Slug of the software guide (src/data/best) for this page's category, linked first under "Further reading".
      Leave it out on a page that already links its guide in the text. */
  guide?: string;
  /** Code paths / site sources that back the claims (kept for reviewers; never printed on the page). */
  sources: string[];
  copy: { en: SolutionCopy; ro: SolutionCopy; ru: SolutionCopy };
}
