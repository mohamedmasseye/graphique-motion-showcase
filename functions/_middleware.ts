/* Vraies erreurs 404, redirection www, et pages dynamiques lisibles par les robots.
   - www.graphiquemotion.com                 -> 301 vers graphiquemotion.com
   - Page pré-rendue ou fichier statique     -> servi tel quel (next)
   - /portfolio/:slug                        -> gabarit + titre, description, image, canonical et h1 du projet (Supabase) ;
                                                projet inexistant ou non publié -> vrai 404 ; fiches regroupées -> 301
   - /portfolio                              -> page pré-rendue + liste des projets publiés
   - /boutique/:slug                         -> gabarit avec son propre canonical
   - Autres routes de l'app (paiement, admin…) -> gabarit neutre (200)
   - Tout le reste                           -> gabarit avec statut 404 + noindex
   En cas d'erreur, on laisse passer la requête : le site ne doit jamais tomber à cause de ce fichier. */
import { NAV_STATIQUE, SEO_PATHS } from '../src/data/seoRoutes';
import { titrePage } from '../src/data/content';
import { GT_SUP, REGROUPES, TYPES, VITRINE, ranger } from '../src/data/vitrine';
import type { PortfolioProject } from '../src/types/database';

interface Env {
  ASSETS: { fetch: (r: Request | string) => Promise<Response> };
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_KEY?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
}

const SITE = 'https://graphiquemotion.com';
const NAME = 'Graphique & Motion';
const REDIRECT_ONLY = new Set(['/reglement', '/realisations']);
const SLUGGED = /^\/(boutique|portfolio|realisations)\/[^/]+$/;
const APP_ONLY = /^\/(checkout|paiement|admin(\/.*)?|oauth(\/.*)?)$/;
const PASS_THROUGH = /^\/gm-studio-x7k9(\/.*)?$/; // CMS statique (public/gm-studio-x7k9)

const esc = (s: string) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const setTag = (html: string, re: RegExp, value: string) => (re.test(html) ? html.replace(re, value) : html);
const meta = (html: string, attr: string, key: string, content: string) =>
  setTag(html, new RegExp(`<meta ${attr}="${key}" content="[^"]*"\\s*/?>`), `<meta ${attr}="${key}" content="${esc(content)}" />`);

function withCanonical(html: string, canonical: string): string {
  let h = setTag(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`);
  h = h.replace(/<link rel="alternate" hreflang="(fr|x-default)" href="[^"]*"\s*\/?>/g, (_, l) => `<link rel="alternate" hreflang="${l}" href="${canonical}" />`);
  return meta(h, 'property', 'og:url', canonical);
}

interface Project {
  slug: string; title: string; category: string; seo_title?: string | null; seo_description?: string | null; short_description?: string | null;
  description?: string | null; long_description?: string | null; image?: string | null; og_image?: string | null; client_name?: string | null;
  industry?: string | null; year?: string | number | null; case_study?: boolean | null; challenge?: string | null; strategy?: string | null;
  solution?: string | null; development?: string | null; outcome?: string | null;
}
const COLONNES = 'slug,title,category,seo_title,seo_description,short_description,description,long_description,image,og_image,client_name,industry,year,case_study,challenge,strategy,solution,development,outcome';
/** Mêmes titres que src/pages/ProjectDetail.tsx */
const PARTIES = [['challenge', 'Le défi'], ['strategy', 'Notre stratégie'], ['solution', 'La solution'], ['development', 'La réalisation'], ['outcome', 'Le résultat']] as const;
/** Page de service liée à chaque type de projet. */
const SERVICE_LIE: Record<string, [string, string]> = {
  logo: ['branding-identite', 'Création de logo et identité visuelle'], branding: ['branding-identite', 'Création de logo et identité visuelle'],
  web: ['creation-site-web', 'Création de site web'], ecommerce: ['ecommerce', 'Création de boutique en ligne'],
  app: ['solutions-digitales', 'Création d’application mobile'], pwa: ['solutions-digitales', 'Création d’application mobile'],
  print: ['impression-supports', 'Impression et supports'], design: ['design-graphique', 'Design graphique'],
  event: ['communication-evenementielle', 'Communication événementielle'], video: ['production-audiovisuelle', 'Production audiovisuelle'],
};

/** Projets publiés (celui du dépôt compris) ; null = Supabase injoignable. */
async function loadProjects(env: Env): Promise<Project[] | null> {
  const key = env.SUPABASE_SERVICE_KEY || env.SUPABASE_SERVICE_ROLE_KEY || '';
  if (!env.SUPABASE_URL || !key) return null;
  try {
    const r = await fetch(`${env.SUPABASE_URL}/rest/v1/portfolio?published=eq.true&select=${COLONNES}&order=sort_order`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
    if (!r.ok) return null;
    return ranger((await r.json()) as PortfolioProject[]) as unknown as Project[];
  } catch { return null; }
}

const typeProjet = (p: Project) => VITRINE[p.slug]?.type ?? TYPES[p.category.toLowerCase()] ?? p.category;
const lienProjet = (p: Project) => `<li><a href="/portfolio/${esc(p.slug)}">${esc(p.title)}</a> · ${esc(typeProjet(p))}</li>`;
const para = (t?: string | null) => (t ? t.split(/\n+/).filter(Boolean).map((x) => `<p>${esc(x)}</p>`).join('') : '');
const menu = (l: [string, string][]) => l.map(([h, t]) => `<a href="${h}" style="color:#007377;margin-right:18px">${esc(t)}</a>`).join(' ');

function projectHtml(shell: string, pr: Project, tous: Project[], url: string): string {
  const v = VITRINE[pr.slug];
  const title = titrePage(pr.seo_title || pr.title);
  const intro = v?.texte || pr.short_description || pr.description || '';
  const desc = (pr.seo_description || intro || `${pr.title} — ${NAME}`).slice(0, 300);
  let img = v ? `/gm/${v.id}_pc.webp` : pr.og_image || pr.image || `${SITE}/partage-graphique-motion.jpg`;
  if (img.startsWith('/lovable-uploads/')) img += '?v=2';  // version aux coordonnées masquées
  if (img.startsWith('/')) img = SITE + img;
  let h = withCanonical(shell, url);
  h = setTag(h, /<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  h = meta(h, 'name', 'description', desc);
  h = meta(h, 'property', 'og:title', title);
  h = meta(h, 'property', 'og:description', desc);
  h = meta(h, 'property', 'og:type', 'article');
  h = meta(h, 'property', 'og:image', img);
  h = meta(h, 'name', 'twitter:title', title);
  h = meta(h, 'name', 'twitter:description', desc);
  h = meta(h, 'name', 'twitter:image', img);
  const infos = [['Client', pr.client_name], ['Secteur', pr.industry], ['Année', pr.year], ['Réalisation', typeProjet(pr)]].filter(([, x]) => x);
  const texte = (v?.detail ? para(v.detail) : '') + (!v?.texte ? para(pr.long_description) : '') +
    (pr.case_study ? PARTIES.filter(([k]) => pr[k]).map(([k, t]) => `<h2>${t}</h2>${para(pr[k])}`).join('') : '');
  const service = SERVICE_LIE[pr.category.toLowerCase()];
  const rang = (q: Project) => (q.category === pr.category ? 0 : 1);
  const autres = tous.filter((q) => q.slug !== pr.slug).sort((a, b) => rang(a) - rang(b)).slice(0, 6);
  const body = `<div id="seo-static" style="min-height:100vh;background:#fff;color:#0B2B2E;font-family:Montserrat,system-ui,sans-serif;line-height:1.7;padding:96px 20px"><div style="max-width:760px;margin:0 auto">` +
    `<nav aria-label="Navigation principale">${menu(NAV_STATIQUE)}</nav>` +
    `<main><h1 style="font-size:34px;line-height:1.15">${esc(pr.title)}</h1>${para(intro)}` +
    `<ul>${infos.map(([k, x]) => `<li>${k} : ${esc(String(x))}</li>`).join('')}</ul>${texte}` +
    (service ? `<p>Service : <a href="/services/${service[0]}">${service[1]} à Dakar</a></p>` : '') +
    (autres.length ? `<h2>À voir aussi</h2><ul>${autres.map(lienProjet).join('')}</ul>` : '') +
    `<p><a href="/portfolio">Toutes les réalisations</a></p></main></div></div>`;
  return h.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
}

export const onRequest: PagesFunction<Env> = async ({ request, next, env }) => {
  try {
    if (request.method !== 'GET' && request.method !== 'HEAD') return next();
    const url = new URL(request.url);

    // une seule adresse pour le site : www -> sans www
    if (url.hostname.startsWith('www.')) {
      return Response.redirect(`https://${url.hostname.slice(4)}${url.pathname}${url.search}`, 301);
    }

    const p = url.pathname.replace(/\/+$/, '') || '/';

    // Fichiers (JS, CSS, images, polices…) : si le serveur répond par une page HTML (fichier pas encore propagé après
    // un déploiement, ou ancien nom disparu), on renvoie une vraie 404 non mise en cache. Sans ça le navigateur
    // et le cache Cloudflare garderaient cette page HTML un an à la place du fichier (Cache-Control immutable).
    if (!PASS_THROUGH.test(p) && !p.startsWith('/api/') && /\.[a-z0-9]{1,8}$/i.test(p) && !/\.html?$/i.test(p)) {
      const res = await next();
      if ((res.headers.get('content-type') || '').includes('text/html')) {
        return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store', 'Content-Type': 'text/plain; charset=utf-8' } });
      }
      return res;
    }

    // Les prix ne sont plus affichés : l'ancienne page Tarifs mène aux services
    if (p === '/tarifs') return Response.redirect(`${SITE}/services`, 301);

    // fichiers (assets, images, favicon, sitemap…) et API : on ne touche à rien
    if (PASS_THROUGH.test(p) || p.startsWith('/api/') || /\.[a-z0-9]{1,8}$/i.test(p)) return next();

    if (SEO_PATHS.has(p)) { // fichier pré-rendu
      if (p !== '/portfolio') return next();
      // La liste des projets vient de Supabase : on l'ajoute au texte de la page
      const [res, projets] = await Promise.all([next(), loadProjects(env)]);
      if (!projets || !(res.headers.get('content-type') || '').includes('text/html')) return res;
      const headers = new Headers(res.headers);
      headers.delete('content-length');
      headers.delete('etag');
      return new Response((await res.text()).replace('<!--projets-->', () => `<ul>${projets.map(lienProjet).join('')}</ul>`), { status: res.status, headers });
    }

    const shell = async () => env.ASSETS.fetch(new URL('/app-shell.html', url.origin).toString());
    const send = (html: string, status: number, base: Response, extra: Record<string, string> = {}) => {
      const headers = new Headers(base.headers);
      headers.delete('content-length');
      Object.entries(extra).forEach(([k, v]) => headers.set(k, v));
      return new Response(html, { status, headers });
    };

    if (REDIRECT_ONLY.has(p) || SLUGGED.test(p) || APP_ONLY.test(p)) {
      const r = await shell();
      if (!r.ok) return next();
      let html = await r.text();
      const canonical = `${SITE}${p}`;
      if (p.startsWith('/portfolio/')) {
        const slug = decodeURIComponent(p.slice('/portfolio/'.length));
        if (Object.hasOwn(REGROUPES, slug)) return Response.redirect(`${SITE}/portfolio/${REGROUPES[slug]}`, 301);
        const projets = (await loadProjects(env)) ?? (slug === GT_SUP.slug ? [GT_SUP as unknown as Project] : null);
        if (projets) {
          const pr = projets.find((x) => x.slug === slug);
          if (!pr) return send(html, 404, r, { 'X-Robots-Tag': 'noindex', 'Cache-Control': 'no-store' });
          html = projectHtml(html, pr, projets, canonical);
        } else html = withCanonical(html, canonical);
      } else if (p.startsWith('/boutique/')) {
        html = withCanonical(html, canonical);
      }
      return send(html, 200, r);
    }

    const r = await shell();
    if (!r.ok) return next();
    return send(await r.text(), 404, r, { 'X-Robots-Tag': 'noindex', 'Cache-Control': 'no-store' });
  } catch {
    return next();
  }
};
