/* Données de la nouvelle vitrine : pôles, projets, logos, besoins.
   Aucun prix affiché. Aucun chiffre ni résultat client. */
import type { IconName } from '@/components/site/Icon';

export const img = (n: string) => `/gm/${n}.webp`;
export const waUrl = (t = "Bonjour Graphique & Motion, j'ai un projet.") =>
  `https://wa.me/221775644478?text=${encodeURIComponent(t)}`;
export const WA_DEVIS = waUrl('Bonjour Graphique & Motion, je souhaite un devis.');

export interface PoleSite {
  id: string;
  icon: IconName;
  titre: string;
  court: string;
  bref: string;
  texte: string;
  points: string[];
  image: string;
  services: string[];
  /** page du pôle dans les menus */
  page: string;
}

export const POLES_SITE: PoleSite[] = [
  { id: 'branding', icon: 'pen', titre: 'Branding & identité visuelle', court: 'Branding', bref: 'Logo, charte, rebranding', texte: 'Construire, clarifier et faire évoluer l’identité de votre marque.', points: ['Logos et identités visuelles', 'Chartes graphiques', 'Rebranding'], image: 'globalmarket', services: ['branding-identite'], page: '/services/branding-identite' },
  { id: 'reseaux', icon: 'share', titre: 'Digital & community management', court: 'Réseaux', bref: 'Vos réseaux, animés et suivis', texte: 'Développer et animer votre présence sur les réseaux sociaux.', points: ['Stratégie et calendrier', 'Création et publication', 'Bilan et recommandations'], image: 'reseaux', services: ['community-management'], page: '/services/community-management' },
  { id: 'video', icon: 'video', titre: 'Production audiovisuelle', court: 'Vidéo', bref: 'Photo, vidéo, motion design', texte: 'Des photos et des vidéos adaptées à chaque plateforme.', points: ['Shooting photo et vidéo', 'Reels, TikTok, formats courts', 'Montage et motion design'], image: 'video', services: ['production-audiovisuelle'], page: '/services/production-audiovisuelle' },
  { id: 'evenements', icon: 'cal', titre: 'Communication événementielle', court: 'Événements', bref: 'Avant, pendant et après', texte: 'La communication avant, pendant et après votre événement.', points: ['Identité et supports', 'Couverture photo et vidéo', 'Contenus en direct'], image: 'manko_affiche', services: ['communication-evenementielle'], page: '/services/communication-evenementielle' },
  { id: 'print', icon: 'print', titre: 'Print & supports', court: 'Print', bref: 'Conçus, imprimés, livrés', texte: 'Vos supports physiques conçus, produits et livrés.', points: ['Cartes, flyers, catalogues', 'Bâches et signalétique', 'Goodies et textiles'], image: 'ag_carte', services: ['impression-supports', 'design-graphique'], page: '/services/impression-supports' },
  { id: 'web', icon: 'globe', titre: 'Digital solutions & web', court: 'Sites web', bref: 'Sites, boutiques, applications', texte: 'Des outils numériques qui améliorent votre visibilité et vos ventes.', points: ['Sites vitrines et e-commerce', 'Applications web et mobiles', 'Automatisation et maintenance'], image: 'dakar_pc', services: ['creation-site-web', 'ecommerce', 'developpement-web', 'solutions-digitales', 'ia-automatisation'], page: '/services#web' },
];

export interface ProjetSite {
  id: string;
  type: string;
  nom: string;
  texte: string;
  fond: string;
  encre?: string;
  alt: string;
  fiche?: string;
  lien?: string;
}

export const PROJETS: ProjetSite[] = [
  { id: 'agriuni', fiche: 'siate-web-agriuni', type: 'Plateforme web et supports imprimés', nom: 'AgriUni', texte: 'Le marché agricole sénégalais en ligne : boutique, météo, guides de culture. Avec sa carte, son dépliant et ses autocollants.', fond: '#0E4A2C', alt: 'Accueil du site AgriUni' },
  { id: 'dakar', fiche: 'dakar-store-express', type: 'Boutique en ligne', nom: 'Dakar Store Express', texte: 'Une boutique high-tech : catalogue par catégories, panier et commande par WhatsApp.', fond: '#F6EDE8', encre: '#1A0E0A', alt: 'Accueil de Dakar Store Express' },
  { id: 'sup', fiche: 'gt-sup-academy', lien: 'https://www.sup-aca.com', type: 'Site institutionnel et administration', nom: 'GT Sup Academy', texte: 'Un institut supérieur à Dakar : catalogue des formations, inscriptions en ligne et actualités.', fond: '#E8EDF5', encre: '#071F45', alt: 'Accueil du site GT Sup Academy' },
  { id: 'nfp', fiche: 'nfp-sea-food', type: 'Site vitrine en deux langues', nom: 'NFP Sea Food', texte: 'Import et export de produits de la mer : un site en français et en anglais, avec catalogue et demande de devis.', fond: '#1C1B57', alt: 'Accueil du site NFP Sea Food' },
  { id: 'daara', fiche: 'daara-serigne-mor-diop-app', type: 'Site et application', nom: 'Daara Serigne Mor Diop', texte: 'Un site internet et une application pour le web, Android et iPhone : agenda, podcasts, livres, heures de prières et boutique.', fond: '#F3EDE2', encre: '#06302A', alt: 'Site et application Daara Serigne Mor Diop' },
  { id: 'blackie', fiche: 'blackiefit', type: 'Site, réservation et application', nom: 'BlackieFit', texte: 'Le coaching sportif féminin en ligne : programmes, réservation des séances et application installable.', fond: '#2B0B22', alt: 'Accueil du site BlackieFit' },
  { id: 'manko', fiche: 'platform-manko-gungue-gainde-yi', type: 'Logo, affiche et site web', nom: 'Manko Gungué Gaïndé Yi', texte: 'Une caravane de supporters vers la CAN 2025. La même image partout, du logo jusqu’au site.', fond: '#0B2B2E', alt: 'Site de la caravane Manko Gungué Gaïndé Yi' },
];

export const LOGOS = ['globalmarket', 'parisdakar', 'mcs', 'ecoleaf', 'expertise', 'mynadoo', 'diobass', 'manko_logo'];

export interface Besoin { nom: string; image: string; titre: string; points: string[]; delai: string; to: string; logo?: boolean }

export const BESOINS: Besoin[] = [
  { nom: 'Un site web', image: 'agriuni_pc', titre: 'Un site de 5 pages, prêt à recevoir vos clients', points: ['Lisible sur téléphone et ordinateur', 'Formulaire de contact', 'Hébergement et nom de domaine inclus 1 an'], delai: 'Livré en 10 jours', to: 'creation-site-web' },
  { nom: 'Un logo', image: 'globalmarket', titre: 'Un logo et les bases de votre image', points: ['2 propositions et 2 révisions', 'Couleurs et typographie', 'Formats prêts pour Instagram et Facebook'], delai: 'Livré en 5 jours', to: 'branding-identite', logo: true },
  { nom: 'Refaire mon site', image: 'nfp_pc', titre: 'Votre site actuel, remis à neuf', points: ['Design modernisé', 'Plus rapide et adapté au téléphone', 'Textes et images mis à jour'], delai: 'Délai précisé dans le devis', to: 'creation-site-web' },
  { nom: 'Vendre en ligne', image: 'dakar_pc', titre: 'Une boutique en ligne complète', points: ['Catalogue et gestion des produits', 'Paiement sécurisé', 'Suivi des commandes'], delai: 'Délai selon votre catalogue', to: 'ecommerce' },
  { nom: 'Application mobile', image: 'applis', titre: 'Une application sur Android et iPhone', points: ['Design sur mesure', 'Notifications', 'Publication sur les stores'], delai: '3 mois de support inclus', to: 'solutions-digitales' },
  { nom: 'Site et application', image: 'daara_pc', titre: 'Un site, une application installable et votre identité', points: ['Site jusqu’à 10 pages', 'Application installable sur Android et iPhone', 'Identité visuelle complète et référencement avancé'], delai: 'Livré en 21 jours, 1 mois de support', to: 'developpement-web' },
];

export const ETAPES = [
  ['On échange', 'Vous nous expliquez votre activité, vos clients et votre objectif.'],
  ['Vous recevez un devis', 'Gratuit, avec le contenu du projet et le délai.'],
  ['On crée, vous validez', 'Vous voyez les maquettes et donnez votre avis avant la version finale.'],
  ['On livre et on suit', 'Mise en ligne ou impression, puis accompagnement si vous en avez besoin.'],
] as const;
