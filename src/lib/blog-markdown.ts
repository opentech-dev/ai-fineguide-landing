/**
 * A post as Markdown, for language models and answer engines (the page links it as rel="alternate"
 * type="text/markdown"; llms.txt points readers of the site at the Markdown copies): the same words as the page, with
 * its title, summary, dates, topics and address on top. Served at the post's address with `.md` in place of the
 * trailing slash, in every language (src/pages/blog/[slug].md.ts, src/pages/[lang]/blog/[slug].md.ts).
 */
import { SITE, type RenderedPost } from '../blog';

export function postMarkdown(p: RenderedPost): Response {
  const labels = [...p.categories, ...p.tags];
  const text = [
    `# ${p.title}`,
    '',
    `> ${p.description}`,
    '',
    `By ${p.author} · published ${p.publishedAt.slice(0, 10)}${p.updatedAt.slice(0, 10) !== p.publishedAt.slice(0, 10) ? ` · updated ${p.updatedAt.slice(0, 10)}` : ''}${labels.length ? ` · ${labels.join(', ')}` : ''}`,
    `Source: ${SITE}${p.path}`,
    ...(p.translations.length > 1 ? [`Also in: ${p.translations.filter((v) => v.id !== p.id).map((v) => `${v.lang} ${SITE}${v.path}`).join(', ')}`] : []),
    '',
    p.body.replace(/\]\((\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?blog\/)/g, `](${SITE}$1`).trim(),
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
