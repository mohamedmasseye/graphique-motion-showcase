/* Source unique des pages publiques pour le SEO :
   - scripts/prerender.mjs : génère un HTML par page (titre, description, h1, texte, liens)
   - functions/sitemap.xml.ts : sitemap complet
   Les titres suivent la même règle que le composant <Head> (nom du site ajouté s'il manque). */
import { SITE, SERVICES } from './content';
import { ARTICLES, type Block } from './blog';

export interface SeoRoute {
  path: string;
  title: string;
  description: string;
  h1: string;
  intro?: string;
  points?: string[];
  ogImage?: string;
  priority: number;
  changefreq: 'daily' | 'weekly' | 'monthly';
  type?: 'website' | 'article';
  blocks?: Block[];
  published?: string;
}

const full = (t: string) => (t.includes(SITE.name) ? t : `${t} | ${SITE.name}`);

export const OG_CONCOURS = `${SITE.url}/og-concours.png`;

const STATIC: SeoRoute[] = [
  {
    path: '/', priority: 1, changefreq: 'weekly',
    title: full('Agence de Communication & Création Site Web à Dakar'),
    description: 'Agence de communication à Dakar : identité visuelle, réseaux sociaux, vidéo, événements, print, sites web et applications. Un seul interlocuteur, devis gratuit. +221 77 564 44 78',
    h1: 'Agence de communication à Dakar',
    intro: 'Graphique & Motion est une agence de communication basée à Dakar : branding et identité visuelle, community management, production audiovisuelle, communication événementielle, supports imprimés, sites web, e-commerce et applications. Un seul interlocuteur pour toute votre communication.',
    points: ['Branding & identité visuelle', 'Digital & community management', 'Production audiovisuelle', 'Communication événementielle', 'Print & supports de communication', 'Digital solutions & web'],
  },
  {
    path: '/concours', priority: 0.7, changefreq: 'weekly', ogImage: OG_CONCOURS,
    title: full('Jeu concours terminé · Les gagnants'),
    description: 'Le jeu concours « Gagnez votre site web » de Graphique & Motion est terminé. Découvrez les gagnants des lots Création et Refonte.',
    h1: 'Félicitations aux gagnants',
    intro: 'Le tirage au sort a eu lieu en direct le 19 décembre 2026. Merci à toutes et à tous pour votre participation.',
    points: [
      'Lot Création : @nature_et_bienfait',
      'Lot Refonte : @prince_sakho',
      'D’autres concours arrivent : abonnez-vous à @graphiquemotion',
    ],
  },
  {
    path: '/concours/reglement', priority: 0.5, changefreq: 'monthly', ogImage: OG_CONCOURS,
    title: full('Règlement du jeu concours · Gagnez votre site web'),
    description: 'Règlement complet du jeu concours « Gagnez votre site web » organisé par Graphique & Motion, du 30 novembre au 17 décembre 2026.',
    h1: 'Règlement du jeu concours « Gagnez votre site web »',
    intro: 'Organisateur, durée, conditions de participation, lots, tirage au sort, remise des lots, données personnelles et litiges.',
  },
  {
    path: '/services', priority: 0.9, changefreq: 'monthly',
    title: full('Nos six pôles de communication'),
    description: 'Identité visuelle, réseaux sociaux, vidéo, événements, print, sites web et applications : les six pôles de Graphique & Motion, agence de communication à Dakar.',
    h1: 'Six pôles, une seule agence',
    intro: 'Prenez un seul pôle ou confiez-nous l’ensemble : votre image reste la même partout.',
  },
  {
    path: '/solutions', priority: 0.8, changefreq: 'monthly',
    title: full('Solutions prêtes pour restaurants et boutiques'),
    description: 'Des plateformes installées à votre nom : Dalal, le site de restaurant avec commande en ligne, Dellusil pour la fidélité, Global Market pour la vente. Graphique & Motion, Dakar.',
    h1: 'Des solutions déjà prêtes',
    intro: 'Pas besoin de partir de zéro : choisissez la plateforme, nous l’installons à votre nom.',
  },
  {
    path: '/portfolio', priority: 0.8, changefreq: 'weekly',
    title: full('Nos Réalisations'),
    description: 'Sites web, applications, identités visuelles, supports imprimés et événements : les projets réalisés par Graphique & Motion à Dakar, au Sénégal.',
    h1: 'Nos réalisations',
    intro: 'Sites web, e-commerce, applications et identités visuelles réalisés pour des entreprises au Sénégal.',
  },
  {
    path: '/a-propos', priority: 0.6, changefreq: 'monthly',
    title: full('À propos de Graphique & Motion, agence de communication à Dakar'),
    description: 'Graphique & Motion est une agence de communication basée à Dakar, fondée par Mohamed Masseye Diop : identité visuelle, réseaux sociaux, vidéo, événements, print et web.',
    h1: 'Une équipe à vos côtés',
    intro: 'Mohamed Masseye Diop, fondateur de Graphique & Motion, et son équipe.',
  },
  {
    path: '/a-propos/mohamed-diop', priority: 0.5, changefreq: 'monthly',
    title: full(`${SITE.founder}, fondateur de Graphique & Motion`),
    description: 'Mohamed Masseye Diop, fondateur de Graphique & Motion, agence de communication basée à Dakar : son parcours entre design, web, télécom et intelligence artificielle.',
    h1: SITE.founder,
    intro: 'Fondateur de Graphique & Motion, agence de communication basée à Dakar.',
  },
  {
    path: '/processus', priority: 0.6, changefreq: 'monthly',
    title: full('Notre méthode en 6 étapes'),
    description: 'Comprendre, cadrer, créer, réaliser, livrer, suivre : la méthode de travail de Graphique & Motion pour chaque projet de communication à Dakar.',
    h1: 'Notre méthode en 6 étapes',
    intro: 'Six étapes, les mêmes pour chaque projet. Vous validez avant chaque version finale.',
  },
  {
    path: '/blog', priority: 0.6, changefreq: 'weekly',
    title: full('Blog'),
    description: 'Conseils pratiques sur le site web, l’image de marque et la communication des entreprises au Sénégal.',
    h1: 'Le blog Graphique & Motion',
    intro: 'Site web, image de marque et communication : ce qu’il faut savoir avant de se lancer.',
  },
  {
    path: '/contact', priority: 0.7, changefreq: 'monthly',
    title: full('Contact'),
    description: 'Contactez Graphique & Motion à Dakar par WhatsApp, téléphone, email ou formulaire. Réponse sous 24 h, devis gratuit.',
    h1: 'Contactez Graphique & Motion',
    intro: `Écrivez-nous à ${SITE.email} ou appelez le ${SITE.phoneFormatted}. Réponse sous 24 h.`,
  },
  {
    path: '/boutique', priority: 0.7, changefreq: 'daily',
    title: full('Boutique'),
    description: 'La boutique en ligne de Graphique & Motion : produits et solutions digitales, paiement sécurisé.',
    h1: 'La boutique Graphique & Motion',
  },
];

const SERVICE_ROUTES: SeoRoute[] = SERVICES.map((s) => ({
  path: `/services/${s.slug}`, priority: 0.8, changefreq: 'monthly',
  title: full(s.seoTitle), description: s.seoDescription, h1: s.title,
  intro: s.longDescription,
  points: [...s.deliverables, ...s.benefits],
}));

const BLOG_ROUTES: SeoRoute[] = ARTICLES.map((a) => ({
  path: `/blog/${a.slug}`, priority: 0.6, changefreq: 'monthly', type: 'article',
  title: full(a.title), description: a.excerpt, h1: a.title, intro: a.excerpt, blocks: a.body, published: a.published,
}));

export const SEO_ROUTES: SeoRoute[] = [...STATIC, ...SERVICE_ROUTES, ...BLOG_ROUTES];
export const SERVICE_SLUGS: string[] = SERVICES.map((s) => s.slug);
export const ARTICLE_SLUGS: string[] = ARTICLES.map((a) => a.slug);
