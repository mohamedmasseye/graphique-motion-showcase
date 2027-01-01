/* Ouverture des pages intérieures : grand titre animé sur fond de couleur, image inclinée à droite. */
import { Fragment, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Film from './Film';
import Icon from './Icon';
import { PROJETS, img } from '@/data/site';

interface Props {
  lignes: string[];
  texte?: ReactNode;
  fond?: string;
  encre?: string;
  image?: string;
  alt?: string;
  tel?: string;
  /* Remplace l’image et le téléphone par une scène animée. */
  scene?: ReactNode;
  fenetre?: boolean;
  retour?: { to: string; nom: string };
  children?: ReactNode;
}

export default function PageTop({ lignes, texte, fond = '#0B2B2E', encre, image, alt = '', tel, scene, fenetre, retour, children }: Props) {
  // Si l'image est l'accueil d'un de nos sites, l'écran défile vers une seconde page.
  const site = PROJETS.find((p) => p.suite && image === img(`${p.id}_pc`));
  const vue = site ? <Film vite a={`${site.id}_pc`} b={site.suite!} alt={alt} /> : <img src={image} alt={alt} />;
  return (
    <section className={`top${image || scene ? ' img' : ''}`} style={{ '--c': fond, ...(encre && { '--t': encre }) } as CSSProperties}>
      <div className="tt">
        {retour && <Link className="ret" to={retour.to}><Icon n="prev" />{retour.nom}</Link>}
        <h1>{lignes.map((l, i) => <Fragment key={l}>{i > 0 && ' '}<span className="w"><span style={{ '--i': i } as CSSProperties}>{l}</span></span></Fragment>)}</h1>
        {texte && <p>{texte}</p>}
        {children}
      </div>
      {scene && <div className="vis vt">{scene}</div>}
      {image && tel && <div className="vis vt"><div className="win">{vue}</div><div className="mob"><img src={tel} alt="" /></div></div>}
      {image && !tel && <div className={fenetre ? 'vis win' : 'vis'}>{vue}</div>}
    </section>
  );
}
