/* ── Site-wide content data ──────────────────────────────────────
   Centralise tout le contenu éditable : navigation, services,
   processus, réseaux sociaux, defaults SEO, etc.
   Ne jamais inventer d'informations — utiliser uniquement les
   données réelles existantes.
   ──────────────────────────────────────────────────────────────── */

export const SITE = {
  name: 'Graphique & Motion',
  tagline: 'Agence de communication — We make brands matter.',
  description:
    "Agence de communication basée à Dakar : stratégie, identité visuelle, réseaux sociaux, production audiovisuelle, événementiel, supports imprimés, sites web et solutions digitales.",
  url: 'https://graphiquemotion.com',
  email: 'support@graphiquemotion.com',
  phone: '+221775644478',
  phoneFormatted: '+221 77 564 44 78',
  address: 'Dakar, Sénégal',
  founder: 'Mohamed Masseye DIOP',
} as const;

/** Titre d'onglet : le nom de l'agence est ajouté s'il manque et si l'ensemble tient dans les résultats Google (60 caractères). */
export function titrePage(t: string): string {
  const complet = `${t} | ${SITE.name}`;
  return t.includes(SITE.name) || complet.length > 60 ? t : complet;
}

/* ── Navigation ────────────────────────────────────────────────── */
export const NAV_LINKS = [
  { name: 'Réalisations', href: '/portfolio' },
  { name: 'Services', href: '/services' },
  { name: 'À propos', href: '/a-propos' },
  { name: 'Processus', href: '/processus' },
  { name: 'Boutique', href: '/boutique' },
  { name: 'Contact', href: '/contact' },
] as const;

/* ── Services ──────────────────────────────────────────────────── */
export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  icon: string;
  color: string;
  deliverables: string[];
  benefits: string[];
  problem: string;
  solution: string;
  seoTitle: string;
  seoDescription: string;
}

export const SERVICES: Service[] = [
  {
    slug: 'branding-identite',
    title: 'Logo & identité visuelle',
    shortTitle: 'Branding',
    description:
      'Créez des identités visuelles mémorables qui donnent à votre marque une présence forte et cohérente sur tous vos supports.',
    longDescription:
      "Votre identité visuelle est le premier contact que vos clients ont avec votre marque. Nous créons des logos, chartes graphiques et systèmes visuels qui communiquent votre identité de manière cohérente et professionnelle — du logo au kit réseaux sociaux.",
    icon: 'Palette',
    color: '#00B2AA',
    deliverables: [
      'Logo et déclinaisons',
      'Charte graphique complète',
      'Couleurs et typographies',
      'Kit réseaux sociaux',
      'Supports imprimés',
    ],
    benefits: [
      'Marque reconnaissable immédiatement',
      'Cohérence sur tous les canaux',
      'Professionnalisme renforcé',
      'Différenciation concurrentielle',
    ],
    problem:
      "Sans identité visuelle cohérente, votre marque manque de crédibilité et se confond avec la concurrence.",
    solution:
      "Nous créons un système visuel complet qui reflète votre personnalité et communique vos valeurs.",
    seoTitle: 'Création de logo et identité visuelle à Dakar',
    seoDescription:
      'Création de logo, charte graphique et identité visuelle à Dakar. Deux propositions, deux révisions, fichiers prêts pour l’impression et les réseaux sociaux. Devis gratuit.',
  },
  {
    slug: 'design-graphique',
    title: 'Design graphique',
    shortTitle: 'Design',
    description:
      "Communication visuelle pour marques, campagnes, réseaux sociaux et marketing.",
    longDescription:
      "Du flyer à l’affiche, du kit réseaux sociaux à la charte éditoriale — nous concevons des supports visuels qui captent l'attention et renforcent votre image de marque.",
    icon: 'PenTool',
    color: '#F5821F',
    deliverables: [
      'Flyers et affiches',
      'Kit réseaux sociaux',
      'Catalogues et brochures',
      'Cartes de visite',
      'Supports marketing',
    ],
    benefits: [
      'Supports professionnels',
      'Communication cohérente',
      'Prêt à imprimer et diffusion',
      'Adaptés à chaque canal',
    ],
    problem:
      'Des visuels sans lien entre eux brouillent votre message et font moins professionnel.',
    solution:
      "Nous concevons chaque support avec soin pour qu'il serve votre stratégie de communication.",
    seoTitle: 'Graphiste à Dakar : flyers, affiches, brochures',
    seoDescription:
      'Design graphique à Dakar : flyers, affiches, brochures, cartes de visite et visuels pour les réseaux sociaux, fidèles à votre image. Devis gratuit.',
  },
  {
    slug: 'creation-site-web',
    title: 'Création de site web',
    shortTitle: 'Sites Web',
    description:
      'Sites web modernes, rapides et responsifs. Conçus pour convertir vos visiteurs en clients.',
    longDescription:
      'Un site web professionnel est la base de votre présence digitale. Nous créons des sites vitrines, corporate et institutionnels qui impressionnent vos visiteurs et les transforment en clients.',
    icon: 'Globe',
    color: '#378ADD',
    deliverables: [
      'Design sur mesure',
      'Responsive mobile + desktop',
      'Formulaire de contact',
      'SEO de base',
      'Hébergement 1 an inclus',
    ],
    benefits: [
      'Première impression professionnelle',
      'Accessible 24h/24, 7j/7',
      'Reçoit vos demandes de clients',
      'Optimisé pour Google',
    ],
    problem:
      "Sans site web, les clients qui vous cherchent en ligne ne vous trouvent pas et vont voir ailleurs.",
    solution:
      'Nous créons un site rapide, magnifique et optimisé pour transformer les visiteurs en clients.',
    seoTitle: 'Création de site web à Dakar, Sénégal',
    seoDescription:
      'Création de site web à Dakar : site vitrine pensé pour le téléphone, hébergement et nom de domaine inclus la première année. Un site de 5 pages livré en 10 jours. Devis gratuit.',
  },
  {
    slug: 'developpement-web',
    title: 'Développement web',
    shortTitle: 'Développement',
    description:
      "Applications web, plateformes et solutions digitales sur mesure pour votre entreprise.",
    longDescription:
      'Au-delà du site vitrine, nous développons des applications web complexes : plateformes SaaS, dashboards, systèmes de gestion, outils internes et APIs. La technologie au service de votre business.',
    icon: 'Code',
    color: '#7F77DD',
    deliverables: [
      'Application web sur mesure',
      'Dashboard et back-office',
      'APIs et intégrations',
      'Base de données',
      'Déploiement et maintenance',
    ],
    benefits: [
      'Automatisation des processus',
      'Outils adaptés à votre business',
      'Évolutivité et performance',
      'Maîtrise technique complète',
    ],
    problem:
      'Les outils génériques ne répondent pas à vos besoins spécifiques et limitent votre croissance.',
    solution:
      "Nous développons la solution exacte dont vous avez besoin, avec les technologies adaptées à votre projet.",
    seoTitle: 'Développement web sur mesure à Dakar',
    seoDescription:
      'Applications web, espaces clients, tableaux de bord et outils de gestion développés sur mesure à Dakar pour les entreprises du Sénégal. Devis gratuit.',
  },
  {
    slug: 'ecommerce',
    title: 'E-commerce',
    shortTitle: 'E-commerce',
    description:
      "Boutiques en ligne et expériences de commerce digital pensées pour vos clients et vos objectifs.",
    longDescription:
      'Lancez ou optimisez votre boutique en ligne. Nous créons des expériences e-commerce fluides, sécurisées et optimisées pour la conversion — de la sélection du produit au paiement.',
    icon: 'ShoppingBag',
    color: '#00B2AA',
    deliverables: [
      'Boutique en ligne complète',
      'Catalogue et gestion produits',
      'Paiement sécurisé',
      'Gestion des commandes',
      'Optimisation conversion',
    ],
    benefits: [
      'Vendez en ligne 24h/24',
      'Expérience d\'achat fluide',
      'Gestion simplifiée',
      'Croissance mesurable',
    ],
    problem:
      "Le commerce évolue vers le digital. Sans boutique en ligne, vous perdez une part croissante du marché.",
    solution:
      "Nous créons une boutique en ligne performante qui reflète votre marque et maximise les ventes.",
    seoTitle: 'Création de boutique en ligne au Sénégal',
    seoDescription:
      'Création de boutique en ligne au Sénégal : catalogue, panier, commandes et gestion des produits depuis un espace simple. Agence basée à Dakar, devis gratuit.',
  },
  {
    slug: 'solutions-digitales',
    title: 'Applications mobiles',
    shortTitle: 'Solutions',
    description:
      "Applications mobiles, PWA et plateformes digitales pour connecter votre business à vos utilisateurs.",
    longDescription:
      "Des applications mobiles natives aux PWA installables, nous créons des solutions digitales qui mettent votre business dans la poche de vos clients. Android, iOS ou les deux.",
    icon: 'Smartphone',
    color: '#F5821F',
    deliverables: [
      'Application Android / iOS',
      'PWA (installable)',
      'Notifications push',
      'Synchronisation données',
      'Publication sur les stores',
    ],
    benefits: [
      'Proximité avec vos clients',
      'Expérience native rapide',
      'Notifications et engagement',
      'Disponible partout',
    ],
    problem:
      "Vos clients sont sur mobile. Si votre business n'y est pas, ils vont ailleurs.",
    solution:
      "Nous développons une application mobile qui offre une expérience native à vos utilisateurs.",
    seoTitle: 'Création d’application mobile à Dakar',
    seoDescription:
      'Création d’application mobile à Dakar : Android, iPhone ou application installable, avec notifications et publication sur les stores. Devis gratuit.',
  },
  {
    slug: 'ia-automatisation',
    title: 'IA & automatisation',
    shortTitle: 'IA & Auto',
    description:
      "Outils pilotés par l'IA, automatisation de workflows et solutions digitales intelligentes pour votre entreprise.",
    longDescription:
      "L'intelligence artificielle n'est plus réservée aux grandes entreprises. Nous intégrons l'IA et l'automatisation dans vos processus métier pour gagner du temps, réduire les coûts et améliorer vos résultats.",
    icon: 'Brain',
    color: '#378ADD',
    deliverables: [
      'Analyse de vos processus',
      'Intégration IA existante',
      'Automatisation de workflows',
      'Chatbots intelligents',
      'Formation à l\'utilisation',
    ],
    benefits: [
      'Gain de temps significatif',
      'Réduction des erreurs',
      'Décisions basées sur les données',
      'Compétitivité accrue',
    ],
    problem:
      "Vos équipes perdent du temps sur des tâches répétitives. L'IA peut les libérer pour créer de la valeur.",
    solution:
      "Nous identifions les opportunités d'automatisation et déployons des solutions IA adaptées à votre business.",
    seoTitle: 'Automatisation et IA pour entreprises au Sénégal',
    seoDescription:
      'Automatisation et intelligence artificielle pour les entreprises au Sénégal : assistants, relances, tâches répétitives. Accompagnement et formation à Dakar.',
  },
  {
    slug: 'community-management',
    title: 'Community management',
    shortTitle: 'Réseaux sociaux',
    description:
      'Vos réseaux sociaux animés et vos messages suivis, pendant que vous vous occupez de votre activité.',
    longDescription:
      'Une page Instagram ou Facebook à l’abandon fait douter vos clients. Nous préparons vos contenus, les publions à un rythme régulier et répondons aux messages. Votre présence reste vivante et fidèle à votre image, sur Instagram, Facebook, TikTok et LinkedIn.',
    icon: 'Share2',
    color: '#378ADD',
    deliverables: [
      'Ligne éditoriale et calendrier',
      'Textes, visuels et vidéos courtes',
      'Publication sur vos réseaux',
      'Réponses aux commentaires et messages',
      'Bilan et recommandations',
    ],
    benefits: [
      'Une présence régulière',
      'La même image sur chaque réseau',
      'Des clients qui reçoivent une réponse',
      'Du temps pour votre métier',
    ],
    problem:
      'Publier de temps en temps, sans plan, fatigue tout le monde et laisse des clients sans réponse.',
    solution:
      'Une équipe qui planifie, crée, publie et répond pour vous.',
    seoTitle: 'Community management à Dakar, Sénégal',
    seoDescription:
      'Community management à Dakar : calendrier, visuels, vidéos courtes, publication et réponses sur Instagram, Facebook, TikTok et LinkedIn. Devis gratuit.',
  },
  {
    slug: 'production-audiovisuelle',
    title: 'Production audiovisuelle',
    shortTitle: 'Vidéo & photo',
    description:
      'Des photos et des vidéos qui montrent votre travail tel qu’il est, dans le bon format pour chaque plateforme.',
    longDescription:
      'Une vidéo courte explique souvent mieux qu’une longue page. Nous écrivons, filmons et montons des vidéos pour vos réseaux sociaux, votre site et vos événements, et nous réalisons vos photos de produits, d’équipe et de lieux.',
    icon: 'Video',
    color: '#F5821F',
    deliverables: [
      'Script et préparation du tournage',
      'Shooting photo et vidéo',
      'Reels, TikTok et formats courts',
      'Montage, sous-titres et musique',
      'Motion design et animation de logo',
    ],
    benefits: [
      'Votre activité comprise en quelques secondes',
      'Des images qui sont vraiment les vôtres',
      'Des formats prêts à publier',
      'Des contenus réutilisables sur votre site',
    ],
    problem:
      'Des images trouvées sur internet ne montrent ni votre équipe, ni vos produits, ni votre sérieux.',
    solution:
      'De l’idée au montage, une seule équipe pour vos photos et vos vidéos.',
    seoTitle: 'Production vidéo et photo à Dakar',
    seoDescription:
      'Production audiovisuelle à Dakar : vidéo d’entreprise, Reels et TikTok, photo de produits, montage et motion design. Du script au fichier prêt à publier.',
  },
  {
    slug: 'communication-evenementielle',
    title: 'Communication événementielle',
    shortTitle: 'Événements',
    description:
      'Affiche, signalétique, photo, vidéo et réseaux sociaux : votre événement est vu avant, pendant et après.',
    longDescription:
      'Un bel événement que personne n’a vu passer est une occasion manquée. Nous créons l’identité de votre événement, ses supports et ses annonces, puis nous couvrons le jour J en photo et en vidéo pour que le souvenir serve encore après.',
    icon: 'Calendar',
    color: '#7F77DD',
    deliverables: [
      'Identité et affiche de l’événement',
      'Invitations, badges et signalétique',
      'Annonces sur les réseaux sociaux',
      'Couverture photo et vidéo',
      'Contenus et bilan après l’événement',
    ],
    benefits: [
      'Un public informé à temps',
      'Une image cohérente sur place et en ligne',
      'Des souvenirs de qualité',
      'De la matière pour la prochaine édition',
    ],
    problem:
      'Une affiche faite à la dernière minute et des photos prises au hasard ne rendent pas justice à votre travail.',
    solution:
      'Une seule équipe pour toute la communication de votre événement.',
    seoTitle: 'Communication événementielle à Dakar',
    seoDescription:
      'Communication événementielle à Dakar : affiche, signalétique, annonces, couverture photo et vidéo, avant, pendant et après votre événement. Devis gratuit.',
  },
  {
    slug: 'impression-supports',
    title: 'Impression & supports',
    shortTitle: 'Print',
    description:
      'Cartes, flyers, bâches, catalogues et goodies : conçus, imprimés et livrés.',
    longDescription:
      'Vos supports imprimés passent de main en main et parlent pour vous quand vous n’êtes pas là. Nous les concevons, contrôlons les fichiers, suivons l’impression et vous les livrons, de la carte de visite à la grande bâche.',
    icon: 'Printer',
    color: '#14D1C6',
    deliverables: [
      'Cartes de visite et papeterie',
      'Flyers, affiches et dépliants',
      'Catalogues et brochures',
      'Kakémonos, bâches et signalétique',
      'Emballages, goodies et textiles',
    ],
    benefits: [
      'Un seul interlocuteur, du dessin à la livraison',
      'Des couleurs fidèles à votre charte',
      'Des fichiers contrôlés avant impression',
      'Des supports adaptés à leur usage',
    ],
    problem:
      'Un fichier mal préparé donne des couleurs ternes, des textes coupés et une impression à refaire.',
    solution:
      'Nous gérons la création et l’impression, vous validez avant le tirage.',
    seoTitle: 'Impression à Dakar : cartes, flyers, bâches',
    seoDescription:
      'Impression de supports à Dakar : cartes de visite, flyers, affiches, catalogues, bâches, kakémonos et goodies. Création, contrôle et livraison. Devis gratuit.',
  },
];

/* ── Process steps ─────────────────────────────────────────────── */
export interface ProcessStep { number: string; title: string; description: string }

export const PROCESS_STEPS: ProcessStep[] = [
  { number: '01', title: 'Comprendre', description: 'Votre activité, vos clients et votre objectif, pour partir dans la bonne direction.' },
  { number: '02', title: 'Cadrer', description: 'Le contenu, les supports, le calendrier et le devis sont fixés avant de commencer.' },
  { number: '03', title: 'Créer', description: 'Les maquettes et les premières propositions. Vous donnez votre avis à cette étape.' },
  { number: '04', title: 'Réaliser', description: 'Développement, tournage, montage ou préparation à l’impression, selon votre projet.' },
  { number: '05', title: 'Livrer', description: 'Vérifications, mise en ligne ou impression, puis prise en main avec vous.' },
  { number: '06', title: 'Suivre', description: 'Corrections, mises à jour et nouvelles étapes quand votre activité évolue.' },
];

/* ── Social links ──────────────────────────────────────────────── */
export const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/mohamed-masseye-diop-715198116',
    label: 'Suivre sur LinkedIn',
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/graphiquemotion',
    label: 'Suivre sur Instagram',
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/share/18ZbMPjH39/?mibextid=wwXIfr',
    label: 'Suivre sur Facebook',
  },
  {
    name: 'WhatsApp',
    url: 'https://wa.me/221775644478?text=Bonjour%20Graphique%20%26%20Motion',
    label: 'Discuter sur WhatsApp',
  },
  {
    name: 'TikTok',
    url: 'https://www.tiktok.com/@graphiquemotion',
    label: 'Suivre sur TikTok',
  },
] as const;

/* ── SEO defaults ──────────────────────────────────────────────── */
export interface SeoMeta {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
}

export const SEO: Record<string, SeoMeta> = {
  home: {
    title: 'Agence de Communication & Création Site Web à Dakar | Graphique & Motion',
    description:
      'Agence de communication à Dakar : identité visuelle, réseaux sociaux, vidéo, événements, print, sites web et applications. Un seul interlocuteur, devis gratuit.',
    ogImage: `${SITE.url}/partage-graphique-motion.jpg`,
  },
  services: {
    title: 'Nos Services | Graphique & Motion — Dakar, Sénégal',
    description:
      'Branding, design graphique, création de sites web, développement d\'applications, e-commerce, solutions IA. Services digitaux complets à Dakar.',
  },
  about: {
    title: 'À propos — Mohamed Masseye DIOP | Graphique & Motion',
    description:
      'Fondateur de Graphique & Motion, studio créatif et technologique basé à Dakar. Branding, web, IA, automatisation.',
  },
  projects: {
    title: 'Nos Réalisations | Graphique & Motion',
    description:
      'Découvrez nos projets — branding, sites web, applications mobiles, e-commerce, solutions digitales. Portfolio Graphique & Motion.',
  },
  process: {
    title: 'Notre Processus | Graphique & Motion',
    description:
      "De l'idée au lancement — notre méthode de travail en 6 étapes pour transformer vos projets en réalités digitales.",
  },
  blog: {
    title: 'Blog — Insights Digitals | Graphique & Motion',
    description:
      'Articles, conseils et insights sur le digital, le web design, la technologie et l\'entrepreneuriat au Sénégal.',
  },
  contact: {
    title: 'Contact | Graphique & Motion — Dakar, Sénégal',
    description:
      'Contactez Graphique & Motion pour votre projet digital. Réponse sous 24h. WhatsApp, email ou formulaire.',
  },
};

/* ── WhatsApp URL helpers ──────────────────────────────────────── */
export function getWhatsAppUrl(text?: string): string {
  const msg = text
    ? encodeURIComponent(text)
    : encodeURIComponent('Bonjour Graphique & Motion, j\'ai un projet.');
  return `https://wa.me/221775644478?text=${msg}`;
}
