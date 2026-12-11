/**
 * The long-form guides on the Romanian and Russian product pages (src/components/LocalGuide.astro): the questions
 * buyers in Moldova and Romania ask about a category ("what is a CRM", "how do I choose one", "how do I move from
 * Excel"), answered under the product's own page. Hand-written in each language, never translated by machine.
 *
 * Every statement about Fineguide comes from the product's code or its checked facts sheet; each guide file names
 * where. Strings may hold inline HTML (<a>, <strong>, <em>): they are the site's own text, rendered as written.
 */
export type GuideBlock =
  | { p: string }
  | { h3: string }
  | { ul: string[] }
  | { ol: string[] }
  | { table: { caption?: string; head: string[]; rows: string[][] } }
  | {
      fig: {
        /** Basename under /images/guide/: <name>-<width>.webp for each width in `widths`. */
        img: string;
        widths: [number, number];
        /** Intrinsic size of the largest file, for the layout box. */
        w: number;
        h: number;
        alt: string;
        caption: string;
      };
    };

export interface GuideSection {
  id: string;
  h2: string;
  blocks: GuideBlock[];
}

export interface LocalGuide {
  eyebrow: string;
  heading: string;
  lead: string;
  /** The label over the table of contents. */
  contents: string;
  /** Under every screenshot: what the picture is (real app, demo data). */
  shotNote: string;
  sections: GuideSection[];
}
