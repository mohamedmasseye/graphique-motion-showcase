import { Link } from 'react-router-dom';
import Head from '@/components/Head';
import PageTop from '@/components/site/PageTop';
import { CONCOURS, GAGNANTS } from '@/data/concours';

/* Concours terminé : annonce des gagnants.
   La page d’inscription de la 1re édition reste dans l’historique Git. */
export default function Concours() {
  return (
    <>
      <Head title="Jeu concours terminé · Les gagnants" description="Le jeu concours « Gagnez votre site web » de Graphique & Motion est terminé. Découvrez les gagnants des lots Création et Refonte, tirés au sort en direct le 19 décembre 2026." />
      <PageTop lignes={['Félicitations', 'aux gagnants !']} texte="Le tirage au sort a eu lieu en direct le 19 décembre 2026. Merci à toutes et à tous pour votre participation." />
      <section className="gag" aria-label="Les gagnants">
        {GAGNANTS.map((g) => <article key={g.lot}><p>Lot {g.lot}</p><h2>@{g.compte}</h2><p>{g.detail}</p></article>)}
      </section>
      <section className="sec duo">
        <h2 className="up">D’autres concours arrivent.</h2>
        <div className="lire">
          <p>Abonnez-vous à @graphiquemotion pour être informé du prochain.</p>
          <div className="act"><a className="btn" href={CONCOURS.instagram} target="_blank" rel="noopener">Suivre sur Instagram</a><a className="lnk" href={CONCOURS.tiktok} target="_blank" rel="noopener">Suivre sur TikTok</a></div>
          <p><Link className="lnk" to={CONCOURS.reglementPath}>Règlement de la 1re édition</Link></p>
        </div>
      </section>
    </>
  );
}
