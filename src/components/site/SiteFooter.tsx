import { Link } from 'react-router-dom';
import { SITE, SOCIAL_LINKS } from '@/data/content';
import { POLES_SITE, img, waUrl } from '@/data/site';

export default function SiteFooter() {
  return (
    <footer className="ft" data-page>
      <p className="big" lang="en"><span>We make</span> <span>brands matter.</span></p>
      <div className="fg">
        <div><img src={img('logo-blanc')} alt="Graphique & Motion" width={170} height={170} loading="lazy" /><p>Agence de communication à Dakar, Sénégal.</p></div>
        <div><h3>Nos pôles</h3>{POLES_SITE.map((p) => <Link key={p.id} to={p.page}>{p.titre}</Link>)}</div>
        <div>
          <h3>L'agence</h3>
          <Link to="/portfolio">Réalisations</Link><Link to="/solutions">Solutions prêtes</Link><Link to="/tarifs">Tarifs</Link><Link to="/a-propos">Qui sommes-nous</Link><Link to="/processus">Notre méthode</Link>
          <Link to="/boutique">Boutique</Link><Link to="/blog">Blog</Link><Link to="/concours">Jeu concours</Link>
        </div>
        <div>
          <h3>Nous contacter</h3>
          <a href={waUrl()} target="_blank" rel="noopener">WhatsApp</a>
          <a href={`tel:${SITE.phone}`}>{SITE.phoneFormatted}</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <div className="so">
            {SOCIAL_LINKS.filter((s) => s.name !== 'WhatsApp').map((s) => <a key={s.name} href={s.url} target="_blank" rel="noopener">{s.name}</a>)}
          </div>
        </div>
      </div>
      <div className="cp"><span lang="en">© {Math.max(2026, new Date().getFullYear())} Graphique &amp; Motion. All rights reserved.</span><a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Revenir en haut</a></div>
    </footer>
  );
}
