/* Liste des pages publiques pour le SEO :
   - scripts/prerender.mjs : génère un HTML par page (titre, description, données structurées et texte tirés de la page elle-même)
   - functions/sitemap.xml.ts : sitemap complet
   - functions/_middleware.ts : pages existantes (le reste répond 404)
   Titre et description se règlent dans le composant <Head> de chaque page. */
import { SITE, SERVICES } from './content';
import { ARTICLES } from './blog';

export interface SeoRoute {
  path: string;
  priority: number;
  changefreq: 'daily' | 'weekly' | 'monthly';
  ogImage?: string;
  /** date de publication (articles) */
  published?: string;
}

export const OG_CONCOURS = `${SITE.url}/og-concours.png`;

const STATIC: SeoRoute[] = [
  { path: '/', priority: 1, changefreq: 'weekly' },
  { path: '/services', priority: 0.9, changefreq: 'monthly' },
  { path: '/solutions', priority: 0.8, changefreq: 'monthly' },
  { path: '/tarifs', priority: 0.9, changefreq: 'monthly' },
  { path: '/portfolio', priority: 0.8, changefreq: 'weekly' },
  { path: '/contact', priority: 0.7, changefreq: 'monthly' },
  { path: '/a-propos', priority: 0.6, changefreq: 'monthly' },
  { path: '/a-propos/mohamed-diop', priority: 0.5, changefreq: 'monthly' },
  { path: '/processus', priority: 0.6, changefreq: 'monthly' },
  { path: '/blog', priority: 0.6, changefreq: 'weekly' },
  { path: '/boutique', priority: 0.5, changefreq: 'weekly' },
  { path: '/concours', priority: 0.4, changefreq: 'monthly', ogImage: OG_CONCOURS },
  { path: '/concours/reglement', priority: 0.3, changefreq: 'monthly', ogImage: OG_CONCOURS },
];

export const SEO_ROUTES: SeoRoute[] = [
  ...STATIC,
  ...SERVICES.map((s): SeoRoute => ({ path: `/services/${s.slug}`, priority: 0.8, changefreq: 'monthly' })),
  ...ARTICLES.map((a): SeoRoute => ({ path: `/blog/${a.slug}`, priority: 0.6, changefreq: 'monthly', published: a.published })),
];
export const SEO_PATHS = new Set(SEO_ROUTES.map((r) => r.path));

/** Liens présents dans le HTML statique de chaque page (menu, puis pied de page). */
export const NAV_STATIQUE: [string, string][] = [
  ['/', 'Accueil'], ['/services', 'Nos pôles'], ['/solutions', 'Solutions'], ['/tarifs', 'Tarifs'], ['/portfolio', 'Réalisations'],
  ['/a-propos', 'L’agence'], ['/blog', 'Blog'], ['/contact', 'Contact'],
];
export const PIED_STATIQUE: [string, string][] = [
  ...SERVICES.map((s): [string, string] => [`/services/${s.slug}`, s.title]),
  ['/processus', 'Notre méthode'], ['/boutique', 'Boutique'], ['/concours', 'Jeu concours'],
];
