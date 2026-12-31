/* Services à la carte avec leur prix : les trois premières sur l'accueil (accueil=true, une rangée à faire glisser sur téléphone), toutes sur la page Tarifs. */
import { Link } from 'react-router-dom';
import { CARTE, F, wa } from '@/data/tarifs';
import { img } from '@/data/site';
import '@/styles/tarifs.css';

export function Prix({ n }: { n: number }) {
  return <p className="tf-prix"><small>à partir de</small><strong>{F(n)}</strong></p>;
}

export default function CartesPrix({ accueil }: { accueil?: boolean }) {
  return (
    <div className={`tf-g3${accueil ? ' tf-gl' : ''}`}>
      {(accueil ? CARTE.slice(0, 3) : CARTE).map((c) => (
        <article key={c.nom} className={`tf-carte${c.conseil ? ' fort' : ''}`}>
          {c.conseil && <p className="tf-cs">{c.conseil}</p>}
          <img className={c.logo ? 'c' : undefined} src={img(c.image)} alt="" loading="lazy" />
          <div>
            <h3>{c.nom}</h3><p>{c.texte}</p>
            <ul>{c.points.map((x) => <li key={x}>{x}</li>)}</ul>
            <div className="tf-bas"><Prix n={c.prix} /><small>{c.delai}</small></div>
            <a className="btn" href={wa(c.nom)} target="_blank" rel="noopener">Demander mon devis</a>
            <Link className="lnk" to={c.page}>En savoir plus</Link>
          </div>
        </article>
      ))}
    </div>
  );
}
