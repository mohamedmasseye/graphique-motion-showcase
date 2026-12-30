/* Solutions prêtes : nos plateformes installées au nom du client. Seul Dellusil affiche son prix (choix de Mohamed, 30/12/2026). */
import type { CSSProperties } from 'react';
import Head from '@/components/Head';
import Icon, { type IconName } from '@/components/site/Icon';
import PageTop from '@/components/site/PageTop';
import ContactBand from '@/components/site/ContactBand';
import { img, waUrl } from '@/data/site';

interface Solution {
  id: string;
  icon: IconName;
  nom: string;
  pour: string;
  titre: string;
  texte: string;
  points: string[];
  prix?: { montant: string; detail: string };
  fond: string;
  images: { n: string; alt: string }[];
  demo?: { url: string; nom: string };
}

const SOLUTIONS: Solution[] = [
  {
    id: 'dalal', icon: 'bag', nom: 'Dalal', pour: 'Restaurants', titre: 'Votre restaurant prend ses commandes en ligne',
    texte: 'Un site à votre nom, avec votre carte en photos. Vos clients commandent à emporter ou en livraison, et votre équipe suit chaque commande jusqu’à la cuisine.',
    points: [
      'Site internet à votre nom et à vos couleurs',
      'Carte en photos : vous changez un prix ou signalez un plat épuisé vous-même',
      'Commandes à emporter et en livraison, avec un lien de suivi pour le client',
      'Écrans pour la caisse, la salle et la cuisine',
      'Plaques QR sur vos tables pour voir la carte et appeler le serveur',
      'Carte de fidélité comprise',
    ],
    fond: '#0B2B2E',
    images: [
      { n: 'sol_dalal_carte', alt: 'La carte en photos de la démonstration Dalal, avec le bouton pour commander' },
      { n: 'sol_dalal_commandes', alt: 'Les commandes en ligne à valider dans l’espace du restaurant' },
    ],
    demo: { url: 'https://dalal-demo-six.vercel.app/fr', nom: 'Voir la démonstration' },
  },
  {
    id: 'dellusil', icon: 'gift', nom: 'Dellusil', pour: 'Restaurants, salons et boutiques', titre: 'Faites revenir vos clients',
    texte: 'Une plaque QR sur votre comptoir, une carte de fidélité dans le téléphone de vos clients. Ils n’ont aucune application à installer.',
    points: [
      'Plaque QR à votre nom sur le comptoir',
      'Carte de fidélité à tampons dans Apple Wallet et Google Wallet',
      'Messages aux clients qui ont la carte, et souhait d’anniversaire automatique',
      'Votre carte ou vos prestations sur une page',
      'Bouton « Laisser un avis Google » et message pour le gérant',
    ],
    prix: { montant: '25 000 F par mois', detail: 'Mise en place : 100 000 F. Offre de lancement à 50 000 F pour les 10 premiers commerces qui acceptent d’être cités et filmés.' },
    fond: '#35102F',
    images: [
      { n: 'sol_dellusil_restaurant', alt: 'Exemple Dellusil pour un restaurant' },
      { n: 'sol_dellusil_salon', alt: 'Exemple Dellusil pour un salon de coiffure' },
    ],
  },
  {
    id: 'globalmarket', icon: 'bag', nom: 'Global Market', pour: 'Boutiques et commerces', titre: 'La boutique en ligne et en magasin',
    texte: 'Une seule plateforme pour vendre sur internet et au comptoir, et suivre votre stock au même endroit.',
    points: [
      'Boutique en ligne avec panier et commandes',
      'Caisse pour les ventes en magasin',
      'Stock et achats fournisseurs',
      'Livraisons avec un espace pour vos livreurs',
      'Promotions, codes de réduction et rapports',
    ],
    fond: '#fff',
    images: [
      { n: 'sol_gm_pc', alt: 'Accueil de la boutique Global Market sur ordinateur' },
      { n: 'sol_gm_tel', alt: 'La boutique Global Market sur téléphone' },
    ],
    demo: { url: 'https://globalmarket.sn/', nom: 'Voir la boutique en ligne' },
  },
];

const ETAPES = [
  ['À votre nom', 'La plateforme porte votre nom, votre logo et vos couleurs.'],
  ['Installée et expliquée', 'Nous mettons la solution en place, faisons les réglages et formons votre équipe.'],
  ['Un abonnement', 'Des frais d’installation puis une mensualité pour l’hébergement et l’assistance. Le montant de Dalal et de Global Market figure sur votre devis.'],
];

export default function Solutions() {
  return (
    <>
      <Head title="Solutions prêtes pour restaurants et boutiques" description="Des plateformes installées à votre nom : Dalal, le site de restaurant avec commande en ligne, Dellusil pour la fidélité, Global Market pour la vente. Graphique & Motion, Dakar." />
      <PageTop lignes={['Des solutions', 'déjà prêtes.']} texte="Pas besoin de partir de zéro : choisissez la plateforme, nous l’installons à votre nom." image={img('sol_dalal_pc')} tel={img('sol_dalal_accueil')} alt="Démonstration Dalal sur ordinateur et sur téléphone">
        <ul className="som">{SOLUTIONS.map((s) => <li key={s.id}><a href={`#${s.id}`}><Icon n={s.icon} />{s.nom}</a></li>)}</ul>
      </PageTop>

      {SOLUTIONS.map((s, i) => (
        <section key={s.id} id={s.id} className={`pole${i % 2 ? ' inv' : ''}`} style={{ '--c': s.fond, '--t': s.fond === '#fff' ? '#0B2B2E' : '#fff' } as CSSProperties}>
          <div className="tx up">
            <Icon n={s.icon} />
            <p className="sol-nom"><strong>{s.nom}</strong> · {s.pour}</p>
            <h2>{s.titre}</h2>
            <p>{s.texte}</p>
            <ul className="pts">{s.points.map((x) => <li key={x}>{x}</li>)}</ul>
            {s.prix && <p className="sol-prix"><strong>{s.prix.montant}</strong>{s.prix.detail}</p>}
            <div className="sol-actions">
              <a className="btn" href={waUrl(`Bonjour Graphique & Motion, je souhaite ${s.prix ? 'une démonstration de' : 'un devis pour'} ${s.nom}.`)} target="_blank" rel="noopener">{s.prix ? 'Demander une démonstration' : 'Demander un devis'}</a>
              {s.demo && <a className="lnk" href={s.demo.url} target="_blank" rel="noopener">{s.demo.nom}</a>}
            </div>
          </div>
          <div className={`im tels${s.id === 'globalmarket' ? ' duo' : ''}`}>
            {s.images.map((m) => <img key={m.n} src={img(m.n)} alt={m.alt} loading="lazy" />)}
          </div>
        </section>
      ))}

      <section className="sec pale">
        <h2 className="up">Comment ça se passe</h2>
        <div className="sol-etapes">
          {ETAPES.map(([t, d]) => <div key={t} className="up"><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </section>

      <ContactBand titre="Quelle solution pour vous ?" message="Bonjour Graphique & Motion, je souhaite en savoir plus sur vos solutions prêtes." />
    </>
  );
}
