/* Packs et tarifs 2027. Même contenu que la brochure PDF. */
import { waUrl } from '@/data/site';

export const wa = (x: string) => waUrl(`Bonjour Graphique & Motion, je suis intéressé par : ${x}. Voici mon activité :`);
export const F = (n: number) => `${n.toLocaleString('fr-FR').replace(/\s/g, '\u00a0')}\u00a0F`;

export interface Pack {
  id: string; nom: string; promesse: string; pour: string; prix: number; image: string; alt: string; fort?: boolean;
  essentiel: string[]; contenu: [string, string[]][]; etapes: [string, string][]; paiement: [number, string][]; prepare: string; exclu: string;
}

export const PACKS: Pack[] = [
  {
    id: 'demarrer', nom: 'Démarrer', promesse: 'Votre entreprise en ligne en 3 semaines', pour: 'Vous vous lancez, ou vous n’avez pas encore de site.', prix: 990000, image: 'sup_pc', alt: 'Site GT Sup Academy', fort: true,
    essentiel: ['Logo et couleurs', 'Site de 5 pages', 'SEO de base et fiche Google', '8 publications le premier mois', '3 mois de maintenance'],
    contenu: [
      ['Votre image', ['Logo : 2 propositions, 2 révisions', 'Couleurs et typographie', 'Carte de visite prête à imprimer', 'Formats Facebook et Instagram']],
      ['Votre site', ['5 pages adaptées au téléphone', 'Bouton WhatsApp et formulaire', 'Hébergement et domaine\u00a0: 1\u00a0an']],
      ['Votre visibilité', ['SEO de base', 'Fiche Google créée et remplie', '1 réseau social à vos couleurs', '8 publications le premier mois']],
      ['Votre suivi', ['3 mois de maintenance', '1 heure de prise en main']],
    ],
    etapes: [['Semaine 1', 'Logo et couleurs'], ['Semaine 2', 'Maquette et pages du site'], ['Semaine 3', 'Corrections et mise en ligne']],
    paiement: [[495000, 'à la commande'], [495000, 'à la mise en ligne']],
    prepare: 'Vos informations, vos photos et la liste de vos services.', exclu: 'Impression, séance photo, budget publicitaire.',
  },
  {
    id: 'vendre', nom: 'Vendre', promesse: 'Votre boutique ouverte jour et nuit', pour: 'Vous avez des produits et vous voulez des commandes en ligne.', prix: 1750000, image: 'dakar_pc', alt: 'Boutique Dakar Store Express',
    essentiel: ['Logo et couleurs', 'Boutique avec 50 produits en ligne', 'SEO pendant 3 mois', '2 réseaux sociaux pendant 3 mois', '3 mois de maintenance'],
    contenu: [
      ['Votre image', ['Logo : 2 propositions, 2 révisions', 'Couleurs et typographie', 'Carte de visite prête à imprimer', 'Formats Facebook et Instagram']],
      ['Votre boutique', ['50 produits mis en ligne par nous', 'Commandes, stock et promotions', 'Paiement à la livraison, et en ligne selon la solution disponible', 'Hébergement et domaine\u00a0: 1\u00a0an']],
      ['Votre visibilité pendant 3 mois', ['SEO : 2 pages améliorées par mois', '2 réseaux, 12 publications par mois', 'Fiche Google créée et remplie']],
      ['Votre suivi', ['3 mois de maintenance', '2 heures de formation', 'Guide de votre boutique en PDF']],
    ],
    etapes: [['Semaine 1', 'Logo et organisation du catalogue'], ['Semaines 2 et 3', 'Design et création de la boutique'], ['Semaine 4', 'Ajout des produits'], ['Semaine 5', 'Commandes de test et ouverture']],
    paiement: [[700000, 'à la commande'], [525000, 'à l’ouverture'], [525000, 'un mois après']],
    prepare: 'La liste de vos produits avec prix et photos, et vos zones de livraison.', exclu: 'Frais du service de paiement, séance photo, budget publicitaire, produits au-delà de 50.',
  },
  {
    id: 'grandir', nom: 'Grandir', promesse: 'Une image à la hauteur de votre travail', pour: 'Votre entreprise tourne déjà et veut passer un cap.', prix: 3200000, image: 'nfp_pc', alt: 'Site NFP Sea Food',
    essentiel: ['Charte graphique complète', 'Site sur mesure, installable (PWA)', 'SEO et articles pendant 3 mois', '3 réseaux, publicité et vidéo', '6 mois de maintenance'],
    contenu: [
      ['Votre image complète', ['Logo : 3 propositions, 3 révisions', 'Charte graphique en PDF', 'Carte, papier à en-tête, signature e-mail', 'Modèle de présentation']],
      ['Votre site sur mesure', ['Jusqu’à 10 pages, design unique et animé', 'Installable sur le téléphone (PWA)', 'Textes écrits par notre équipe', 'Hébergement et domaine\u00a0: 1\u00a0an']],
      ['Votre visibilité pendant 3 mois', ['SEO : 2 pages et 2 articles par mois', '3 réseaux, 16 publications par mois', 'Campagnes publicitaires gérées', '1 vidéo animée de 30 à 45 secondes']],
      ['Votre suivi', ['6 mois de maintenance', 'Un interlocuteur dédié', 'Un bilan clair chaque mois']],
    ],
    etapes: [['Semaines 1 et 2', 'Image et charte graphique'], ['Semaines 3 à 5', 'Textes, design et création du site'], ['Semaine 6', 'Corrections et mise en ligne'], ['3 mois suivants', 'SEO, réseaux, publicité et vidéo']],
    paiement: [[1280000, 'à la commande'], [960000, 'à la mise en ligne'], [960000, 'un mois après']],
    prepare: 'Un entretien d’une heure, vos documents actuels et une personne pour valider.', exclu: 'Budget publicitaire, impression, séance photo ou tournage.',
  },
  {
    id: 'application', nom: 'Application', promesse: 'Votre application sur Android et iPhone', pour: 'Vous avez un projet d’application et voulez bien la lancer.', prix: 4900000, image: 'applis', alt: 'Trois sites affichés sur téléphone',
    essentiel: ['Charte graphique et site', 'Application Android et iPhone', 'Publication sur les deux stores', '3 réseaux, publicité et vidéo', '12 mois de maintenance'],
    contenu: [
      ['Votre image et votre site', ['Toute l’identité du pack Grandir', 'Site jusqu’à 10 pages, sur mesure', 'SEO de base', 'Hébergement et domaine\u00a0: 1\u00a0an']],
      ['Votre application', ['Android et iPhone', 'Comptes clients et notifications', 'Espace de gestion pour votre équipe', 'Publication sur les deux stores']],
      ['Votre lancement pendant 3 mois', ['3 réseaux, 16 publications par mois', 'Campagnes publicitaires gérées', '1 vidéo animée de 30 à 45 secondes']],
      ['Votre suivi', ['12 mois de maintenance', 'Formation de votre équipe', 'Un interlocuteur dédié', 'Un bilan clair chaque mois']],
    ],
    etapes: [['Semaines 1 à 3', 'Image, parcours et maquettes'], ['Semaines 4 à 9', 'Création du site et de l’application'], ['Semaines 10 et 11', 'Essais avec votre équipe'], ['Semaine 12', 'Envoi aux stores et lancement']],
    paiement: [[1225000, 'à la commande'], [1225000, 'maquettes validées'], [1225000, 'version d’essai'], [1225000, 'à la publication']],
    prepare: 'Un cahier des besoins, préparé avec nous, et une personne pour valider.', exclu: 'Comptes développeur Apple et Google à votre nom, budget publicitaire, fonctions hors cahier des besoins.',
  },
];

export interface Carte { nom: string; texte: string; prix: number; delai?: string; points: string[]; image: string; logo?: boolean; page: string; conseil?: string }
export const CARTE: Carte[] = [
  { nom: 'Logo et identité', texte: 'Une image que vos clients reconnaissent.', prix: 250000, delai: 'Livré en 5 jours', points: ['2 propositions, 2 révisions', 'Couleurs et typographie', 'Formats Facebook et Instagram'], image: 'globalmarket', logo: true, page: '/services/branding-identite' },
  { nom: 'Site vitrine', texte: 'Présentez votre activité et recevez des demandes.', prix: 650000, delai: 'Livré en 10 jours', points: ['5 pages adaptées au téléphone', 'WhatsApp et formulaire', 'SEO de base', 'Hébergement et domaine\u00a0: 1\u00a0an'], image: 'agriuni_pc', page: '/services/creation-site-web', conseil: 'Notre conseil' },
  { nom: 'Boutique en ligne', texte: 'Vendez vos produits à toute heure.', prix: 850000, delai: 'Délai selon le catalogue', points: ['Catalogue, panier et promotions', 'Commandes et stock', 'Paiement à la livraison ou en ligne', 'SEO de base'], image: 'dakar_3', page: '/services/ecommerce' },
  { nom: 'Refaire mon site', texte: 'Un site vieilli ou trop lent, remis à neuf.', prix: 350000, delai: 'Refonte complète : 600\u00a0000\u00a0F', points: ['Design modernisé', 'Plus rapide, adapté au téléphone', 'Textes et images mis à jour'], image: 'nfp_2', page: '/services/creation-site-web' },
  { nom: 'Application mobile', texte: 'Soyez présent sur le téléphone de vos clients.', prix: 2000000, delai: '3 mois de support', points: ['Android et iPhone', 'Design sur mesure', 'Notifications', 'Publication sur les stores'], image: 'daara_3', page: '/services/solutions-digitales' },
  { nom: 'Plateforme de vente', texte: 'Plusieurs vendeurs réunis sur un même site.', prix: 2000000, delai: 'Délai précisé dans le devis', points: ['Un espace par vendeur', 'Commissions', 'Gestion centrale des commandes'], image: 'sol_gm_pc', page: '/services/developpement-web' },
];
export const PWA = 250000;

export interface Mois { nom: string; titre: string; texte: string; niveaux: [string, number, string][] }
export const MOIS: Mois[] = [
  { nom: 'SEO', titre: 'Être trouvé sur Google', texte: 'Suivi de vos positions, corrections du site et fiche Google.', niveaux: [['Essentiel', 80000, '2 pages améliorées'], ['Régulier', 160000, '2 pages et 2 articles'], ['Complet', 280000, '2 pages et 4 articles']] },
  { nom: 'Réseaux sociaux', titre: 'Rester présent toute l’année', texte: 'Calendrier validé avec vous, visuels à vos couleurs, publication.', niveaux: [['Essentiel', 80000, '1 réseau, 8 publications'], ['Régulier', 160000, '2 réseaux, 12 publications'], ['Complet', 280000, '3 réseaux, 16 publications']] },
  { nom: 'Publicité', titre: 'Toucher de nouveaux clients', texte: 'Création, réglage et suivi de vos campagnes Facebook, Instagram et Google.', niveaux: [['Gestion', 120000, 'Budget publicitaire en plus']] },
  { nom: 'Maintenance', titre: 'Garder un site qui marche', texte: 'Mises à jour, sauvegardes, surveillance et petites modifications.', niveaux: [['À partir de', 50000, 'Selon la taille du site']] },
];

export const QUESTIONS: [string, string][] = [
  ['Puis-je payer en plusieurs fois\u00a0?', 'Oui. Les packs se règlent en 2, 3 ou 4 fois, au fil des étapes. À la carte : la moitié à la commande, la moitié à la livraison.'],
  ['Pourquoi prendre un pack\u00a0?', 'Tout est prévu ensemble, du logo au suivi, et le total revient moins cher que les mêmes services pris un par un.'],
  ['C’est quoi, un site installable (PWA)\u00a0?', 'Un site que vos clients ajoutent à l’écran de leur téléphone, comme une application, sans passer par un store. Il est compris dans le pack Grandir et en option sur les autres sites.'],
  ['Le SEO donne des résultats en combien de temps\u00a0?', 'Il faut en général plusieurs mois. Personne ne peut garantir une première place : nous vous montrons chaque mois ce qui a été fait et vos positions.'],
  ['La maintenance est-elle obligatoire\u00a0?', 'Non. Elle est comprise les premiers mois dans les packs. Ensuite, vous choisissez de continuer ou non.'],
  ['Le site est-il vraiment à moi\u00a0?', 'Oui. Après le dernier paiement, le site, le logo et les fichiers sont à vous.'],
];
