/* Mise en avant du portfolio : captures des designs actuels et ordre d'affichage.
   Les textes viennent de Supabase ; ici on remplace seulement les anciennes images. */
import type { PortfolioProject } from '@/types/database';
import { PROJETS } from './site';

export interface Vitrine {
  id: string;            // préfixe des images : <id>_pc et <id>_tel
  type: string;
  fond: string;
  encre?: string;
  vues: string[];
  sansOutils?: boolean;  // outils notés dans Supabase dépassés
  texte?: string;        // remplace la présentation de Supabase quand elle est dépassée
  detail?: string;       // texte long qui va avec
  horsLigne?: boolean;   // site pas encore en ligne : pas de bouton « Voir en ligne »
}

const du = (id: string, vues: string[], plus: Partial<Vitrine> = {}): Vitrine => {
  const p = PROJETS.find((x) => x.id === id)!;
  return { id, type: p.type, fond: p.fond, encre: p.encre, vues, ...plus };
};

/** Nom affiché de chaque catégorie Supabase. */
export const TYPES: Record<string, string> = {
  logo: 'Identité visuelle', branding: 'Identité visuelle', web: 'Site web', pwa: 'Application', app: 'Application',
  digital_product: 'Produit digital', ecommerce: 'Boutique en ligne', print: 'Support imprimé', design: 'Design graphique',
  video: 'Vidéo', event: 'Événement',
};

/* L'ordre des lignes est l'ordre d'affichage. */
export const VITRINE: Record<string, Vitrine> = {
  'siate-web-agriuni': du('agriuni', ['agriuni_3', 'agriuni_2', 'ag_carte', 'ag_cartes']),
  'dakar-store-express': du('dakar', ['dakar_2', 'dakar_3'], { sansOutils: true }),
  'gt-sup-academy': du('sup', ['sup_2']),
  'nfp-sea-food': du('nfp', ['nfp_3', 'nfp_2'], { horsLigne: true, sansOutils: true }),
  'daara-serigne-mor-diop-app': du('daara', ['daara_4', 'daara_5', 'daara_2', 'daara_3'], { texte: 'Un site internet et une application pour suivre le Daara, où que l’on soit.', detail: 'Le site présente le Daara, son histoire, le village de Daya Diop et le Gamou.\n\nL’application, disponible sur le web, Android et iPhone, réunit l’agenda, les podcasts, les livres, les heures de prières et la boutique.' }),
  blackiefit: du('blackie', ['blackie_2']),
  'platform-bulk-sms': { id: 'sms', type: 'Plateforme web', fond: '#DDEBF3', encre: '#0B2233', vues: [] },
};

/* Trois fiches parlaient du même projet : une seule reste affichée. */
export const REGROUPES: Record<string, string> = {
  'daara-serigne-mor-diop-site': 'daara-serigne-mor-diop-app',
  'daara-serigne-mor-diop-webapp': 'daara-serigne-mor-diop-app',
};

/* Visuels corrigés : coordonnées des clients masquées, captures d'un autre projet retirées. */
const CORRIGES: Record<string, Partial<PortfolioProject>> = {
  'affiche-caravane': { image: '/gm/caravane.webp', images: [] },
  'platform-manko-gungue-gainde-yi': { images: ['/gm/manko_2.webp'], og_image: null },
};

const SUP = PROJETS.find((p) => p.id === 'sup')!;
export const GT_SUP = {
  id: 'gt-sup-academy', slug: 'gt-sup-academy', title: 'GT Sup Academy', category: 'web', image: '/gm/sup_pc.webp', link: SUP.lien ?? null,
  description: SUP.texte, short_description: SUP.texte,
  long_description: 'GT Sup Academy est un institut supérieur installé à Dakar. Le site présente l’école, ses formations supérieures et techniques, les admissions et les actualités.\n\nLes visiteurs cherchent une formation par domaine et envoient leur inscription en ligne. L’équipe de l’institut met à jour le contenu depuis son espace d’administration.',
  client_name: 'GT Sup Academy', industry: 'Enseignement supérieur', year: null, technologies: [], images: [], tags: [], case_study: false,
  seo_title: null, seo_description: null, og_image: null, published: true, sort_order: 0, created_at: '2026-12-24', updated_at: '2026-12-24',
} as unknown as PortfolioProject;

const RANGS = Object.keys(VITRINE);
const SOIGNES = ['sonab-store-packaging', 'simha-distribution'];
function rang(p: PortfolioProject): number {
  const v = RANGS.indexOf(p.slug);
  if (v >= 0) return v;
  if (/manko|affiche-caravane/.test(p.slug)) return 900;
  const s = SOIGNES.indexOf(p.slug);
  if (s >= 0) return 50 + s;
  const c = p.category.toLowerCase();
  return c === 'logo' || c === 'branding' ? 100 : c === 'event' ? 300 : 200;
}

/* Anciennes images du dépôt : version WebP légère, aux coordonnées masquées (public/gm/p). */
const legere = (u: string) => (u?.startsWith('/lovable-uploads/') ? u.replace('/lovable-uploads/', '/gm/p/').replace(/\.png$/, '.webp') : u);

/** Projets à afficher : les plus beaux sites d'abord, Manko Gungué Gaïndé Yi en dernier. */
export function ranger(liste: PortfolioProject[]): PortfolioProject[] {
  const base = liste.filter((p) => !REGROUPES[p.slug]).map((p) => ({ ...p, image: legere(p.image), ...CORRIGES[p.slug] }));
  if (base.length && !base.some((p) => p.slug === GT_SUP.slug)) base.push(GT_SUP);
  return base.sort((a, b) => rang(a) - rang(b) || a.sort_order - b.sort_order);
}
