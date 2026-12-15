/* ── Les six pôles de l'agence ─────────────────────────────────────
   Source : plan stratégique de l'agence (déc. 2026).
   Aucun tarif affiché : tout est « sur devis » selon le besoin du client.
   Aucun chiffre, résultat ni client cité. */

export interface Pole {
  numero: string;
  slug: string;
  titre: string;
  /** libellé court (puces de l'accueil) */
  court: string;
  accroche: string;
  points: string[];
  couleur: string;
  /** page détaillée existante, le cas échéant */
  to?: string;
}

export const POLES: Pole[] = [
  {
    numero: '01',
    slug: 'branding',
    titre: 'Branding & Identité visuelle',
    court: 'Branding',
    accroche: 'Construire, clarifier et faire évoluer l’identité de votre marque.',
    points: ['Logos et identités visuelles', 'Chartes graphiques et guides d’usage', 'Rebranding et rafraîchissement'],
    couleur: '#00B2AA',
    to: '/services/branding-identite',
  },
  {
    numero: '02',
    slug: 'digital-community',
    titre: 'Digital & Community Management',
    court: 'Réseaux sociaux',
    accroche: 'Développer et animer votre présence sur les réseaux sociaux.',
    points: ['Stratégie éditoriale et calendrier', 'Création, publication et animation', 'Reporting et recommandations'],
    couleur: '#378ADD',
  },
  {
    numero: '03',
    slug: 'audiovisuel',
    titre: 'Production audiovisuelle',
    court: 'Audiovisuel',
    accroche: 'Des photos et des vidéos adaptées à votre marque et à chaque plateforme.',
    points: ['Shooting photo et vidéo', 'Reels, TikTok et formats courts', 'Montage et motion design'],
    couleur: '#F5821F',
  },
  {
    numero: '04',
    slug: 'evenementiel',
    titre: 'Communication événementielle',
    court: 'Événementiel',
    accroche: 'La communication avant, pendant et après votre événement.',
    points: ['Identité et supports de l’événement', 'Couverture photo et vidéo', 'Contenus en direct et après-événement'],
    couleur: '#7F77DD',
  },
  {
    numero: '05',
    slug: 'print',
    titre: 'Print & Supports',
    court: 'Print',
    accroche: 'Vos supports physiques conçus, produits et livrés.',
    points: ['Cartes, flyers, affiches, catalogues', 'Kakémonos, bâches et signalétique', 'Goodies et textiles personnalisés'],
    couleur: '#14D1C6',
  },
  {
    numero: '06',
    slug: 'digital-solutions',
    titre: 'Digital Solutions & Web',
    court: 'Sites & solutions',
    accroche: 'Des outils numériques qui améliorent votre visibilité et vos ventes.',
    points: ['Sites vitrines et e-commerce', 'Applications web et mobiles', 'Automatisation et maintenance'],
    couleur: '#FFB15C',
    to: '/services',
  },
];
