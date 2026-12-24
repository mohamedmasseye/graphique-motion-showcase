import { Link } from 'react-router-dom';
import Head from '@/components/Head';
import PageTop from '@/components/site/PageTop';

export default function NotFound() {
  return (
    <>
      <Head title="Page introuvable" description="La page que vous recherchez n'existe pas ou a été déplacée." />
      <PageTop lignes={['Cette page', 'n’existe pas.']} texte="Le lien est peut-être ancien, ou l’adresse contient une erreur." fond="#045F61">
        <div className="act"><Link className="btn" to="/">Aller à l’accueil</Link><Link className="lnk" to="/portfolio">Voir les réalisations</Link></div>
      </PageTop>
    </>
  );
}
