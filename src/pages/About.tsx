import { Link } from 'react-router-dom';
import Head from '@/components/Head';
import Icon from '@/components/site/Icon';
import PageTop from '@/components/site/PageTop';
import Methode from '@/components/site/Methode';
import ContactBand from '@/components/site/ContactBand';
import { POLES_SITE, img } from '@/data/site';

const VALEURS = [
  ['Exigence', 'Chaque détail compte. Nous livrons ce que nous serions fiers de signer.'],
  ['Proximité', 'Vous échangez directement avec l’équipe, avec des mots simples.'],
  ['Curiosité', 'Nous testons les nouveaux outils et gardons ceux qui vous sont utiles.'],
  ['Utilité', 'Un beau visuel ne suffit pas : il doit servir votre objectif.'],
];

export default function About() {
  return (
    <>
      <Head title="À propos de Graphique & Motion, agence de communication à Dakar" description="Graphique & Motion est une agence de communication basée à Dakar, fondée par Mohamed Masseye Diop : identité visuelle, réseaux sociaux, vidéo, événements, print et web." />
      <PageTop lignes={['Une équipe', 'à vos côtés.']} texte="Mohamed Masseye Diop, fondateur de Graphique & Motion, et son équipe." fond="#8E3A29" image={img('mohamed')} alt="Mohamed Masseye Diop, fondateur">
        <Link className="lnk" to="/a-propos/mohamed-diop">Découvrir le fondateur</Link>
      </PageTop>
      <section className="sec duo">
        <h2 className="up" lang="en">We make brands matter.</h2>
        <div className="lire">
          <p>Graphique &amp; Motion est une agence de communication basée à Dakar. Nous aidons les entreprises, les commerces et les institutions à être visibles, reconnus et compris.</p>
          <p>Logo, site web, réseaux sociaux, vidéo, impression, événement : au lieu de multiplier les prestataires, vous gardez un seul interlocuteur et une seule image.</p>
        </div>
      </section>
      <section className="sec ink">
        <h2 className="up">Ce qui guide notre travail</h2>
        <ul className="val">{VALEURS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
      </section>
      <section className="sec">
        <h2 className="up">Ce que nous faisons</h2>
        <ul className="pol6">{POLES_SITE.map((p) => <li key={p.id}><Link to={`/services#${p.id}`}><Icon n={p.icon} /><b>{p.titre}</b><span>{p.bref}</span></Link></li>)}</ul>
      </section>
      <Methode />
      <ContactBand titre="Faisons connaissance." />
    </>
  );
}
