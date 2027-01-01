/* Services à la carte avec leur prix : les trois premières sur l'accueil (accueil=true, une rangée à faire glisser sur téléphone), toutes sur la page Tarifs (sur téléphone : une ligne par service, à ouvrir). */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CARTE, F, wa } from '@/data/tarifs';
import { img } from '@/data/site';
import '@/styles/tarifs.css';

export function Prix({ n }: { n: number }) {
  return <p className="tf-prix"><small>à partir de</small><strong>{F(n)}</strong></p>;
}

/** Ligne visible sur téléphone seulement : nom et prix, puis le détail au toucher. */
export function Pli({ nom, note, avant = 'à partir de', prix, ouvert, onClick }: { nom: string; note?: string; avant?: string; prix: string; ouvert: boolean; onClick: () => void }) {
  return <button type="button" className="tf-pli" aria-expanded={ouvert} onClick={onClick}><b>{nom}{note && <small>{note}</small>}</b><span><small>{avant}</small>{prix}</span></button>;
}

export default function CartesPrix({ accueil }: { accueil?: boolean }) {
  const [o, setO] = useState('');
  return (
    <div className={`tf-g3 ${accueil ? 'tf-gl' : 'tf-liste'}`}>
      {(accueil ? CARTE.slice(0, 3) : CARTE).map((c) => (
        <article key={c.nom} className={`tf-carte${c.conseil ? ' fort' : ''}${o === c.nom ? ' o' : ''}`}>
          {!accueil && <Pli nom={c.nom} note={c.conseil} prix={F(c.prix)} ouvert={o === c.nom} onClick={() => setO(o === c.nom ? '' : c.nom)} />}
          {c.conseil && <p className="tf-cs">{c.conseil}</p>}
          <img className={c.logo ? 'c' : undefined} src={img(c.image)} alt="" loading="lazy" />
          <div>
            <h3>{c.nom}</h3><p>{c.texte}</p>
            <ul>{(accueil ? c.points.slice(0, 3) : c.points).map((x) => <li key={x}>{x}</li>)}</ul>
            <div className="tf-bas"><Prix n={c.prix} /><small>{c.delai}</small></div>
            <a className="btn" href={wa(c.nom)} target="_blank" rel="noopener">Demander mon devis</a>
            <Link className="lnk" to={c.page}>En savoir plus</Link>
          </div>
        </article>
      ))}
    </div>
  );
}
