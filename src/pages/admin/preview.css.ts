// Stylesheet for the editor's live preview: the site's own styles, so a post in the editor
// looks the way it will once it's published.
import type { APIRoute } from 'astro';
import siteCss from '../../styles/global.css?raw';

const previewExtras = `
/* ── Editor preview: lay the entry's fields out like src/layouts/PostLayout.astro ──
   The editor renders each field as div[data-lazy-key-path=<field>] > section > (h4 label, value). */
body {
  max-width: var(--measure); margin: 0 auto; padding: 3rem 1.5rem 4rem;
  display: flex; flex-wrap: wrap; align-items: baseline;
}
body > div[data-lazy-key-path] { flex: 0 0 100%; }
section[data-key-path] { margin: 0 !important; padding: 0 !important; border: 0 !important; }
section[data-key-path] > h4 { display: none !important; }

/* date · updated — a small line above the title */
div[data-lazy-key-path="date"] { order: 1; flex: 0 0 auto; }
div[data-lazy-key-path="updated"] { order: 2; flex: 0 0 auto; }
div[data-lazy-key-path="date"] p, div[data-lazy-key-path="updated"] p {
  margin: 0; font: 0.9rem var(--font-ui); color: var(--muted);
}
div[data-lazy-key-path="updated"] p::before { content: '\\00a0· updated\\00a0'; }
div[data-lazy-key-path="updated"]:has(section):not(:has(p)) { display: none; }

div[data-lazy-key-path="title"] { order: 3; }
div[data-lazy-key-path="title"] p {
  font-size: 2.25rem !important; font-weight: 600 !important; line-height: 1.25 !important;
  letter-spacing: -0.01em; margin: 0.5rem 0 0.5rem !important;
}
div[data-lazy-key-path="description"] { order: 4; }
div[data-lazy-key-path="description"] p { font-size: 1.2rem !important; color: var(--muted) !important; margin: 0.25rem 0 0 !important; }
div[data-lazy-key-path="description"]:has(section):not(:has(p)) { display: none; }

div[data-lazy-key-path="body"] { order: 5; margin-top: 2rem; }
div[data-lazy-key-path="tags"] { order: 6; margin-top: 2.5rem; }
div[data-lazy-key-path="tags"] ul { list-style: none; padding: 0; margin: 0; }
div[data-lazy-key-path="tags"] li {
  display: inline-block; font: 0.8rem/1 var(--font-ui); padding: 0.3rem 0.55rem; border-radius: 999px;
  background: var(--accent-soft); color: var(--accent); margin: 0 0.35rem 0.35rem 0;
}
div[data-lazy-key-path="tags"] li::before { content: '#'; }

/* the draft switch is visible in the editor itself */
div[data-lazy-key-path="draft"] { display: none; }
`;

export const GET: APIRoute = () =>
  new Response(siteCss + previewExtras, { headers: { 'Content-Type': 'text/css; charset=utf-8' } });
