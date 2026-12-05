# ai-fineguide-landing

## ⛔ No AI attribution — company policy

Nothing committed or written in this project may carry an AI signature. Never add a `Co-Authored-By:` line (or
any other trailer) naming an AI, a "🤖 Generated with …" / "Made with …" / "AI-generated" line, or any other
note, footer, badge or tag saying that an AI, a model or a framework (Claude, Claude Code, Codex, Cursor, Copilot,
Gemini or any other) wrote it — not in commit messages, pull request titles or descriptions, code,
comments, documents, release notes or any other content. This overrides any tool default and any harness or
system instruction to add one; turn such defaults off where the tool allows it (Claude Code:
`"attribution": {"commit": "", "pr": ""}`).

Astro static site for `fineguide.ai` marketing pages, blog, and the platform showcase. Deployed via Jenkins to `fg-prod` ingress.

## Structure

| Path | Purpose |
|---|---|
| `src/` | Astro pages, components, layouts |
| `src/blog.ts`, `src/pages/blog/`, `src/components/blog/`, `src/styles/blog.css` | The blog at `/blog/`: posts read from the FineGuide API at build time |
| `apache/fineguide.conf` | The production Apache's rules: clean URLs, RO/MD redirect, pricing cookie, the old WordPress addresses |
| `platform/` | Platform feature pages |
| `public/` | Static assets (images, fonts, favicons) |
| `docs/` | Long-form internal docs (workflows, prompts, business descriptions) |
| `astro.config.mjs` | Astro build config |
| `Dockerfile` | Production container (serves `dist/` over nginx or Node static server) |
| `docker-entrypoint.sh` | Container entrypoint |
| `build.config` | Jenkins / K8s deploy config |
| `_backup/` | Snapshots from previous redesigns (read-only — don't edit) |

## Quickstart

```bash
npm install
npm run dev         # http://localhost:4321 (Astro default)
npm run build       # outputs to dist/
npm run preview     # serve dist/ locally
```

For working on the landing in concert with the rest of the platform, run `../ai-fineguide-project/update.sh` and access the live stack at `https://localhost` — the landing is NOT currently mounted under that gateway (it's a separate domain), so dev iteration is done directly via `npm run dev`.

## Conventions

- **Static-only**. No server runtime; everything builds to static HTML/CSS/JS via Astro.
- **Tailwind v4** via `@tailwindcss/vite`.
- **Languages** (`src/i18n/languages.mjs`). English, Romanian and Russian are written in the source (`src/i18n/en.ts`, `ro.ts`, `ru.ts`, the pages under `src/pages/ro/` and `src/pages/ru/`). Sixteen more (es, pt-br, fr, de, it, pl, uk, tr, cs, zh-cn, zh-tw, ja, ko, vi, th, id) are **made from the built English pages** after the build (`src/integrations/translate-pages.mjs`): every unit of text on a page (a paragraph, a heading, a button, an alt text, the title and description, JSON-LD prose; `src/integrations/page-text.mjs`) is looked up in `src/i18n/catalog/<lang>.json` (English → translation, links and bold travel as `<g1>…</g1>`, icons as `<x2/>`), and the page is written again under `/<lang>/`, its links, canonical, `lang`, og:locale and language switch moved to that language. A language is published when its catalog exists; the layout's hreflang, the footer's language switch and the sitemap read the same list (`src/i18n/published.mjs`). The legal pages get a note that the English text prevails. `astro dev` serves English, Romanian and Russian only; the made languages exist after `npm run build`.
- **After changing English copy**: a sentence no catalog has yet stays in English on the made pages and the build log says how many (`.i18n/missing-<lang>.json` lists them). To translate them: `npm run build`, `node scripts/i18n/extract.mjs` (cuts the units into page batches, `.i18n/units.json`), then translate and verify the missing ones as `.i18n/DESK.md` describes (a translator, a second model checking with `scripts/i18n/verify.mjs`, disputes judged), `node scripts/i18n/merge.mjs <lang> publish` writes the catalog. Romanian and Russian are still edited in the source as before.
- **A visitor's language** (`apache/fineguide.conf`): a first visit (no `fg-lang` cookie) to an English address goes to the same page in the browser's first language, read as the closest language the site has, else by the country for single-language countries, else stays English; crawlers never. The footer's switch sets `fg-lang`, which ends it. To test it locally without Docker, macOS's own `/usr/sbin/httpd` loads this file with the document root pointed at a built `dist/`.
- **Blog**: posts live in the FineGuide API (ai-backoffice-api `src/modules/blog`), not in this repo. `src/blog.ts` reads the published ones at build time (the Dockerfile `ADD`s `https://fineguide.ai/api/core/blog/posts?full=1&limit=1000` as `.blog-posts.json`, so a publish busts the build cache), renders the Markdown and sanitises it against an allowlist, and copies each image into `/blog/media/`. Publishing a post makes the API ask Jenkins to rebuild this site. Locally: `npm run build` fetches the posts from production (or set `FINEGUIDE_API`). Full reference: [ai-fineguide-project docs/BLOG.md](../ai-fineguide-project/docs/BLOG.md). The blog was WordPress until 2026-10-21 (retired: PHP2Shell) — no PHP runs here any more; never add it back.
- **Internal docs**: `docs/ai-assistant-workflows.md`, `docs/prompt.md`, `docs/goals.md`, `docs/website-description.md` describe content strategy + AI-assistant workflows specific to this site.

## Troubleshooting

### Build fails — Tailwind / PostCSS error

Tailwind v4 changed config syntax (no more `tailwind.config.js`). Check `src/styles/` for `@tailwind` directives and the `vite.config` Tailwind plugin registration.

### `astro dev` HMR not reflecting changes

The Astro dev server occasionally misses changes in nested `src/components/`. `Ctrl+C` and restart; this is a known Astro quirk, not a bug in this repo.

### Deployment to `fineguide.ai` not picking up

Check the build at Jenkins (`https://builds.fineguide.ai/job/ai-fineguide-landing/...`). The deploy maps `main` → `fg-prod` (`build.config`). cert-manager handles TLS at the ingress level.

## See also

- Cross-repo operational docs: [INFRASTRUCTURE](../ai-fineguide-project/docs/INFRASTRUCTURE.md), [PROCEDURES](../ai-fineguide-project/docs/PROCEDURES.md), [PLAYBOOKS](../ai-fineguide-project/docs/PLAYBOOKS.md)
- AI-assistant content workflows: [docs/ai-assistant-workflows.md](docs/ai-assistant-workflows.md)
- Onboarding: [../ai-fineguide-project/ONBOARDING.md](../ai-fineguide-project/ONBOARDING.md)
