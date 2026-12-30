// Pré-rendu SEO : après `vite build`, écrit un HTML par page publique dans dist/
// avec son <title>, sa description, ses données structurées et le texte de la page.
// Tout vient des composants React eux-mêmes (scripts/ssr-entry.tsx) : robots et visiteurs lisent le même contenu.
// React remplace ce contenu au chargement.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const tmp = path.join(root, 'node_modules', '.cache', 'ssr.cjs');

// Aucune donnée n'est lue pendant le pré-rendu : le client Supabase est remplacé par une coquille vide.
const sansSupabase = {
  name: 'sans-supabase',
  setup(b) {
    b.onResolve({ filter: /^@\/lib\/supabase$/ }, () => ({ path: 'supabase', namespace: 'vide' }));
    b.onLoad({ filter: /.*/, namespace: 'vide' }, () => ({ contents: 'export const supabase = {};', loader: 'js' }));
  },
};
await build({
  entryPoints: [path.join(root, 'scripts/ssr-entry.tsx')], bundle: true, format: 'cjs', platform: 'node', outfile: tmp, logLevel: 'error',
  jsx: 'automatic', tsconfig: path.join(root, 'tsconfig.json'), loader: { '.css': 'empty' }, plugins: [sansSupabase],
  define: { 'import.meta.env': '{"PROD":true}', 'process.env.NODE_ENV': '"production"' },
});
const { SEO_ROUTES, NAV_STATIQUE, PIED_STATIQUE, rendre } = createRequire(import.meta.url)(tmp);

const SITE = 'https://graphiquemotion.com';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const set = (html, re, value) => (re.test(html) ? html.replace(re, value) : html);
const meta = (html, attr, key, content) =>
  set(html, new RegExp(`<meta ${attr}="${key}" content="[^"]*"\\s*/?>`), () => `<meta ${attr}="${key}" content="${esc(content)}" />`);

/** Garde le texte, les titres, les listes et les liens ; retire images, icônes, formulaires et mise en forme. */
function epurer(html) {
  return html
    .replace(/<(svg|form|select|style|script)\b[\s\S]*?<\/\1>/g, '')
    .replace(/<div id="g"[\s\S]*?<\/div>/g, '')
    .replace(/<(img|input|link)\b[^>]*>/g, '')
    .replace(/<(\/?)button\b[^>]*>/g, '<$1span>')
    .replace(/<([a-z][a-z0-9]*)\b([^>]*)>/g, (_, t, a) => `<${t}${t === 'a' ? (a.match(/ href="[^"]*"/) || [''])[0] : ''}${(a.match(/ lang="[^"]*"/) || [''])[0]}>`)
    .replace(/<\/(small|b|span|strong|a|i|em)><(small|b|span|strong|a|i|em)\b/g, '</$1> <$2')
    .replace(/<(span|i|div|a|section|ul|li|p)>\s*<\/\1>/g, '')
    .replace(/<(span|i|div|a|section|ul|li|p)>\s*<\/\1>/g, '');
}
const STYLE = '<style>#seo-static{min-height:100vh;background:#fff;color:#0B2B2E;font-family:Montserrat,system-ui,sans-serif;line-height:1.7;padding:96px 20px}#seo-static nav,#seo-static main{max-width:760px;margin:0 auto 32px}#seo-static nav a{margin-right:18px}#seo-static a{color:#007377}#seo-static h1{font-size:34px;line-height:1.15}</style>';
const liens = (l) => l.map(([h, t]) => `<a href="${h}">${esc(t)}</a>`).join(' ');
const corps = (page) => `<div id="seo-static">${STYLE}<nav aria-label="Navigation principale">${liens(NAV_STATIQUE)}</nav><main>${page}</main>` +
  `<nav aria-label="Nos services">${liens(PIED_STATIQUE)}</nav></div>`;
const jsonLd = (d) => `<script type="application/ld+json" data-dynamic-jsonld="true">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>\n`;

let count = 0;
const vus = new Map();
for (const r of SEO_ROUTES) {
  const url = SITE + r.path;
  const page = rendre(r.path);
  const { title, description } = page.head;
  const img = r.ogImage || page.head.image;
  const texte = epurer(page.html);
  if (!/<h1>[\s\S]*?\S[\s\S]*?<\/h1>/.test(texte)) throw new Error('h1 absent : ' + r.path);
  if (vus.has(title)) throw new Error(`titre en double : ${r.path} et ${vus.get(title)}`);
  vus.set(title, r.path);
  let html = template;
  html = set(html, /<title>[\s\S]*?<\/title>/, () => `<title>${esc(title)}</title>`);
  html = meta(html, 'name', 'description', description);
  html = set(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`);
  html = set(html, /<link rel="alternate" hreflang="(fr|x-default)" href="[^"]*"\s*\/?>/g, (m, l) => `<link rel="alternate" hreflang="${l}" href="${url}" />`);
  html = meta(html, 'property', 'og:title', title);
  html = meta(html, 'property', 'og:description', description);
  html = meta(html, 'property', 'og:url', url);
  html = meta(html, 'property', 'og:type', page.head.type || 'website');
  html = meta(html, 'property', 'og:image', img);
  html = meta(html, 'name', 'twitter:title', title);
  html = meta(html, 'name', 'twitter:description', description);
  html = meta(html, 'name', 'twitter:image', img);
  const ajouts = (r.published ? `<meta property="article:published_time" content="${r.published}" />\n` : '') + (page.head.jsonLd ? jsonLd(page.head.jsonLd) : '');
  html = html.replace('</head>', () => `${ajouts}</head>`);
  html = html.replace('<div id="root"></div>', () => `<div id="root">${corps(texte + (r.path === '/portfolio' ? '<!--projets-->' : ''))}</div>`);
  if (!html.includes('id="seo-static"')) throw new Error('injection impossible pour ' + r.path);
  const out = r.path === '/' ? path.join(dist, 'index.html') : path.join(dist, r.path + '.html'); // /concours -> concours.html (pas de redirection vers /concours/)
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  count++;
}
// Le gabarit sans contenu statique reste disponible pour les routes dynamiques (fiches, paiement, admin…)
fs.writeFileSync(path.join(dist, 'app-shell.html'), template);
console.log(`prerender : ${count} pages écrites dans dist/`);
