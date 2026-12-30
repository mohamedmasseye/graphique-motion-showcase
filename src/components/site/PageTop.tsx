/* Ouverture des pages intérieures : grand titre animé sur fond de couleur, image inclinée à droite. */
import { Fragment, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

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
  return (
    <section className={`top${image || scene ? ' img' : ''}`} style={{ '--c': fond, ...(encre && { '--t': encre }) } as CSSProperties}>
      <div className="tt">
        {retour && <Link className="ret" to={retour.to}><Icon n="prev" />{retour.nom}</Link>}
        <h1>{lignes.map((l, i) => <Fragment key={l}>{i > 0 && ' '}<span className="w"><span style={{ '--i': i } as CSSProperties}>{l}</span></span></Fragment>)}</h1>
        {texte && <p>{texte}</p>}
        {children}
      </div>
      {scene && <div className="vis vt">{scene}</div>}
      {image && tel && <div className="vis vt"><div className="win"><img src={image} alt={alt} /></div><div className="mob"><img src={tel} alt="" /></div></div>}
      {image && !tel && <div className={fenetre ? 'vis win' : 'vis'}><img src={image} alt={alt} /></div>}
    </section>
  );
}
