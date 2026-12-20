/**
 * The shape every module landing page fills in (src/components/landing/). One structure for every module, so a
 * visitor who lands on any of them reads the same things in the same order:
 *
 *   1. the problem, in the buyer's words (the hero)
 *   2. the result (the hero's subtitle)
 *   3. a real product screen (the hero's picture)
 *   4. how it works, in three or four steps, each with a real screen (HowItWorks)
 *   5. what it costs for this job, in money (JobPrice)
 *   6. proof: figures we can stand behind (Proof)
 *   7. how it fits the rest of Fineguide (FitsPlatform)
 *   8. the questions people search for (ProductAnswers, src/data/product-faq.ts)
 *   9. one main button, to the sign-up that starts this module (ClosingCta)
 *
 * Screens are real screenshots of the product with sample data, from public/images/guide/ (a 1600 and an 800 wide
 * copy of each). Nothing here may be drawn in code to look like the product.
 */
import type { Shot } from '../home';

export type { Shot };

/** A screenshot from public/images/guide/ by its name and its 1600-wide size. */
export const guideShot = (name: string, width: number, height: number, alt: string, crop?: Shot['crop']): Shot => ({
  src: `/images/guide/${name}`,
  width,
  height,
  alt,
  crop,
});

export interface LandingStep {
  title: string;
  body: string;
  shot: Shot;
}

export interface LandingCopy {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    shot: Shot;
  };
  how: { eyebrow: string; heading: string; body?: string; steps: LandingStep[] };
  /** `plan` is the index in PLANS (1 Starter, 2 Business, 3 Premium); `covers` what that plan pays for in this job. */
  price: { eyebrow: string; heading: string; body: string; rows: { plan: 1 | 2 | 3; covers: string }[]; note: string; link: string };
  proof: { eyebrow: string; heading: string; facts: { value: string; label: string }[]; note?: string };
  fits: { eyebrow: string; heading: string; body: string; items: { name: string; desc: string; href: string }[] };
  closing: { heading: string; body: string; ctaPrimary: string; ctaSecondary: string };
}
