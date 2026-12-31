/* Compléments des pages /services/:slug : déroulé, questions propres au service, projets et articles liés.
   Pas de prix ici (voir tarifs.ts), aucun chiffre ni résultat client. Les délais cités sont ceux déjà annoncés sur l'accueil. */
export interface Plus {
  etapes: [string, string][];
  faq: [string, string][];
  /** slug et nom de fiches publiées du portfolio */
  projets?: [string, string][];
  /** slugs d'articles du blog */
  lire?: string[];
}

export const PLUS: Record<string, Plus> = {
  'branding-identite': {
    etapes: [
      ['On part de votre activité', 'Ce que vous vendez, à qui, face à quels concurrents. Un salon de coiffure, une entreprise de BTP et une école n’ont pas besoin de la même image.'],
      ['On dessine, vous choisissez', 'Vous recevez deux propositions de logo, puis deux révisions sur celle que vous retenez. Le logo est testé en petit, en noir et blanc et sur fond sombre.'],
      ['On fixe les règles', 'Couleurs, typographies, espaces à respecter : la charte graphique permet à un imprimeur ou à un community manager de rester fidèle à votre marque.'],
    ],
    faq: [
      ['Combien de temps faut-il pour créer un logo ?', 'Le logo et les bases de votre image sont livrés en 5 jours. Une charte graphique complète demande plus de temps : le délai est écrit dans le devis.'],
      ['Quels fichiers vais-je recevoir ?', 'Des fichiers pour l’impression et pour l’écran, avec les formats prêts pour Instagram et Facebook.'],
      ['Pouvez-vous moderniser un logo existant ?', 'Oui. Nous pouvons garder ce que vos clients reconnaissent déjà et rafraîchir le reste, sans repartir de zéro.'],
    ],
    projets: [['paris-dakar-parfumerie', 'Paris Dakar Parfumerie'], ['diobass-construction', 'Diobass Construction'], ['expertise-360', 'Expertise 360'], ['mynadoo-boutique', 'Mynadoo Boutique']],
    lire: ['identite-visuelle-professionnelle', 'choisir-agence-communication-dakar'],
  },
  'design-graphique': {
    etapes: [
      ['Un message par support', 'Une affiche se lit de loin et un catalogue se feuillette. On décide d’abord de ce que le lecteur doit retenir, puis on met en page.'],
      ['La même image partout', 'Vos couleurs, votre logo et vos polices sont repris sur chaque document, pour que l’on vous reconnaisse d’un support à l’autre.'],
      ['Des fichiers prêts à l’emploi', 'Version pour l’imprimeur avec les marges nécessaires, version légère pour WhatsApp et les réseaux sociaux.'],
    ],
    faq: [
      ['Vous occupez-vous aussi de l’impression ?', 'Oui, si vous le souhaitez. Voyez notre page sur l’impression et les supports. Vous pouvez aussi garder votre imprimeur : nous lui fournissons les bons fichiers.'],
      ['Je n’ai pas de textes, est-ce un problème ?', 'Non. Donnez-nous les informations importantes, nous vous aidons à les formuler simplement.'],
      ['Puis-je commander un seul flyer ?', 'Oui. Chaque demande fait l’objet d’un devis gratuit, même pour un seul support.'],
    ],
    projets: [['simha-distribution', 'Simha Distribution'], ['proxi-plus', 'Proxi Plus'], ['sonab-store-packaging', 'Sonab Store']],
    lire: ['identite-visuelle-professionnelle'],
  },
  'creation-site-web': {
    etapes: [
      ['Le plan du site', 'On choisit les pages utiles et ce que le visiteur doit faire sur chacune : appeler, écrire sur WhatsApp, demander un devis ou réserver.'],
      ['Le design, puis le développement', 'Vous validez les maquettes avant que le site ne soit construit. Il est pensé pour le téléphone en premier, car c’est là que vos clients vous cherchent.'],
      ['La mise en ligne', 'Nom de domaine, hébergement, certificat de sécurité, titres et descriptions pour Google : tout est en place le jour de la livraison.'],
    ],
    faq: [
      ['Combien de temps faut-il pour créer un site web ?', 'Un site de 5 pages est livré en 10 jours, une fois vos textes et photos reçus. Pour un projet plus grand, le délai est écrit dans le devis avant de commencer.'],
      ['L’hébergement et le nom de domaine sont-ils compris ?', 'Oui, la première année pour un site neuf. Leur renouvellement fait ensuite l’objet d’un accord séparé.'],
      ['Mon site apparaîtra-t-il sur Google ?', 'Chaque page est préparée pour être comprise par Google. La position dépend ensuite de vos concurrents, de vos contenus et du temps : personne ne peut honnêtement garantir la première place.'],
      ['Refaites-vous des sites existants ?', 'Oui. Nous modernisons le design, la vitesse et l’affichage sur téléphone, en reprenant vos contenus utiles.'],
    ],
    projets: [['siate-web-agriuni', 'AgriUni'], ['gt-sup-academy', 'GT Sup Academy'], ['nfp-sea-food', 'NFP Sea Food']],
    lire: ['creer-site-web-professionnel-senegal', 'cout-creation-site-web-senegal', '7-erreurs-site-web-inefficace'],
  },
  'developpement-web': {
    etapes: [
      ['Décrire le travail réel', 'Qui fait quoi, avec quelles informations, et où l’on perd du temps aujourd’hui. L’outil doit suivre votre organisation, pas l’inverse.'],
      ['Livrer par étapes', 'Une première version utile, que votre équipe essaie, puis les fonctions suivantes. Vous voyez l’outil avancer.'],
      ['Accompagner', 'Prise en main avec votre équipe, corrections et évolutions quand votre activité change.'],
    ],
    faq: [
      ['Quelle différence avec un site web classique ?', 'Un site présente votre activité. Une application web fait travailler : espace client, réservations, stock, tableau de bord, gestion des inscriptions.'],
      ['L’application marche-t-elle sur téléphone ?', 'Oui. Elle s’ouvre dans le navigateur et peut être rendue installable sur Android et iPhone.'],
      ['Peut-elle communiquer avec nos outils actuels ?', 'Souvent oui, si ces outils le permettent. Nous le vérifions avant de rédiger le devis.'],
    ],
    projets: [['blackiefit', 'BlackieFit'], ['platform-bulk-sms', 'Smart SMS'], ['gt-sup-academy', 'GT Sup Academy']],
    lire: ['automatiser-entreprise', 'pme-intelligence-artificielle'],
  },
  ecommerce: {
    etapes: [
      ['Préparer le catalogue', 'Catégories, photos, prix, descriptions : c’est ce qui décide un client à acheter. Nous vous aidons à l’organiser.'],
      ['Construire la boutique', 'Fiches produits claires, panier simple, commande en peu d’étapes depuis un téléphone, avec WhatsApp si vos clients l’utilisent.'],
      ['Apprendre à la gérer', 'Vous ajoutez vos produits, changez vos prix et suivez vos commandes vous-même. Nous vous montrons comment faire.'],
    ],
    faq: [
      ['Quels moyens de paiement peut-on proposer ?', 'Cela dépend des solutions disponibles pour votre activité. Le paiement à la livraison et la commande par WhatsApp restent possibles.'],
      ['Puis-je gérer la boutique sans être informaticien ?', 'Oui. L’espace de gestion est fait pour cela, et la prise en main est prévue avec vous.'],
      ['Avez-vous une solution déjà prête pour une boutique ?', 'Oui, Global Market réunit la boutique en ligne et la caisse du magasin. Elle est présentée sur notre page Solutions.'],
    ],
    projets: [['dakar-store-express', 'Dakar Store Express'], ['siate-web-agriuni', 'AgriUni']],
    lire: ['cout-creation-site-web-senegal', '7-erreurs-site-web-inefficace'],
  },
  'solutions-digitales': {
    etapes: [
      ['Choisir le bon format', 'Une application installable depuis le navigateur suffit parfois. Une application publiée sur les stores se justifie quand vos clients l’ouvrent souvent.'],
      ['Concevoir pour le pouce', 'Des écrans simples, des boutons faciles à toucher et un affichage qui reste fluide avec une connexion moyenne.'],
      ['Publier et suivre', 'Nous préparons la publication sur Google Play et l’App Store. Trois mois de support sont inclus après la livraison d’une application mobile.'],
    ],
    faq: [
      ['Android, iPhone ou les deux ?', 'Les deux sont possibles. Le choix dépend des téléphones de vos clients et de votre budget.'],
      ['Qu’est-ce qu’une application installable (PWA) ?', 'C’est un site qui s’ajoute à l’écran d’accueil du téléphone et s’ouvre comme une application, sans passer par un store.'],
      ['Peut-on envoyer des notifications ?', 'Oui, aux personnes qui les ont acceptées.'],
    ],
    projets: [['daara-serigne-mor-diop-app', 'Daara Serigne Mor Diop'], ['blackiefit', 'BlackieFit']],
    lire: ['automatiser-entreprise'],
  },
  'ia-automatisation': {
    etapes: [
      ['Repérer la tâche répétitive', 'Recopier des commandes, relancer un client, répondre dix fois à la même question : on commence par ce qui vous coûte le plus de temps.'],
      ['Tester en petit', 'Une seule automatisation, sur un cas réel, avec une personne de votre équipe qui vérifie le résultat.'],
      ['Garder la main', 'L’outil prépare, vous décidez. Nous formons les personnes concernées et ajustons les réglages.'],
    ],
    faq: [
      ['Est-ce utile pour une petite entreprise ?', 'Oui, si une tâche revient chaque jour. Si ce n’est pas le cas, nous vous le dirons.'],
      ['L’IA peut-elle répondre à mes clients ?', 'Elle peut traiter les questions simples et passer la main à une personne pour le reste.'],
      ['Faut-il changer tous nos outils ?', 'Non. Nous partons de ce que vous utilisez déjà.'],
    ],
    projets: [['platform-bulk-sms', 'Smart SMS']],
    lire: ['pme-intelligence-artificielle', 'automatiser-entreprise'],
  },
  'community-management': {
    etapes: [
      ['Une ligne claire', 'À qui vous parlez, sur quel ton, avec quels sujets. Nous choisissons avec vous les réseaux utiles : il n’est pas nécessaire d’être partout.'],
      ['Un calendrier validé', 'Textes, visuels et vidéos vous sont présentés avant publication. Vous savez ce qui sort et quand.'],
      ['Des échanges suivis', 'Les commentaires et les messages reçoivent une réponse, et un bilan régulier montre ce qui a intéressé votre public.'],
    ],
    faq: [
      ['Sur quels réseaux travaillez-vous ?', 'Instagram, Facebook, TikTok et LinkedIn. Le choix dépend de l’endroit où se trouvent vos clients.'],
      ['Qui crée les visuels et les vidéos ?', 'Notre équipe. Vos photos prises sur le terrain sont aussi les bienvenues : elles montrent votre vrai quotidien.'],
      ['Garantissez-vous un nombre d’abonnés ?', 'Non. Nous nous engageons sur la qualité et la régularité du travail, pas sur un chiffre que personne ne maîtrise.'],
      ['Gérez-vous aussi la publicité ?', 'Oui, nous pouvons préparer et suivre vos campagnes. Le budget publicitaire reste à votre charge et vous le fixez.'],
    ],
    lire: ['choisir-agence-communication-dakar', 'identite-visuelle-professionnelle'],
  },
  'production-audiovisuelle': {
    etapes: [
      ['Le message et le script', 'Une vidéo réussie se prépare. On fixe l’idée, la durée et la plateforme avant de sortir la caméra.'],
      ['Le tournage', 'Dans vos locaux, sur votre chantier, dans votre restaurant ou en extérieur, avec les personnes et les produits réels.'],
      ['Le montage', 'Sous-titres, musique, animations et formats adaptés à chaque plateforme : vertical pour TikTok et les Reels, horizontal pour votre site.'],
    ],
    faq: [
      ['Quels types de vidéos réalisez-vous ?', 'Présentation d’entreprise, vidéo de produit, témoignage, Reel, TikTok, couverture d’événement et motion design.'],
      ['Faut-il parler devant la caméra ?', 'Non. Une vidéo peut reposer sur des images, une voix, du texte animé ou les trois.'],
      ['Faites-vous aussi des photos ?', 'Oui : produits, équipe, locaux et événements.'],
    ],
    lire: ['choisir-agence-communication-dakar'],
  },
  'communication-evenementielle': {
    etapes: [
      ['Avant : faire venir', 'Nom, logo de l’événement, affiche, invitations, page d’inscription et annonces sur les réseaux sociaux.'],
      ['Pendant : montrer', 'Bâches, badges, signalétique, photo, vidéo et contenus publiés en direct.'],
      ['Après : faire durer', 'Album photo, film de l’événement, remerciements et contenus pour préparer l’édition suivante.'],
    ],
    faq: [
      ['Quels événements accompagnez-vous ?', 'Lancement, conférence, concert, caravane, cérémonie, journée portes ouvertes ou événement interne.'],
      ['Organisez-vous aussi la logistique ?', 'Notre métier est la communication de l’événement. Pour la salle, le son ou le traiteur, nous travaillons avec votre organisateur.'],
      ['Quand faut-il vous contacter ?', 'Le plus tôt possible : l’affiche et les annonces doivent sortir assez tôt pour que le public s’organise.'],
    ],
    projets: [['platform-manko-gungue-gainde-yi', 'Manko Gungué Gaïndé Yi'], ['pape-cheikh-concert', 'Pape & Cheikh'], ['boubacar-ndiaye-soiree', 'Boubacar Ndiaye']],
    lire: ['choisir-agence-communication-dakar'],
  },
  'impression-supports': {
    etapes: [
      ['Choisir le support', 'Format, papier, finition, quantité : on part de l’usage. Une carte de visite se garde, un flyer se distribue, une bâche se voit de loin.'],
      ['Valider avant d’imprimer', 'Vous recevez un aperçu du document. Rien n’est imprimé sans votre accord sur les textes, les couleurs et les coordonnées.'],
      ['Produire et livrer', 'Nous suivons la fabrication et vérifions le rendu avant de vous remettre vos supports.'],
    ],
    faq: [
      ['Que pouvez-vous imprimer ?', 'Cartes de visite, flyers, affiches, dépliants, catalogues, kakémonos, bâches, signalétique, emballages, goodies et textiles.'],
      ['Puis-je venir avec mon propre fichier ?', 'Oui. Nous le contrôlons et vous signalons ce qui doit être corrigé avant l’impression.'],
      ['Y a-t-il une quantité minimale ?', 'Cela dépend du support et de la technique. Dites-nous ce qu’il vous faut, nous vous proposons la solution adaptée.'],
    ],
    projets: [['loulou-deco-design', 'Loulou Deco & Design'], ['simha-distribution', 'Simha Distribution'], ['sonab-store-packaging', 'Sonab Store'], ['metre-carre-btp', 'Mètre Carré BTP']],
    lire: ['identite-visuelle-professionnelle'],
  },
};
