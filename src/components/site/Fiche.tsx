/* Carte d'un projet du portfolio (données Supabase). */
import { Link } from 'react-router-dom';
import { optimizeImage } from '@/lib/img';
import { VITRINE } from '@/data/vitrine';
import { img } from '@/data/site';
import type { CSSProperties } from 'react';
import type { PortfolioProject } from '@/types/database';

const TYPES: Record<string, string> = {
  logo: 'Identité visuelle', branding: 'Identité visuelle', web: 'Site web', pwa: 'Application', app: 'Application',
  digital_product: 'Produit digital', ecommerce: 'Boutique en ligne', print: 'Support imprimé', design: 'Design graphique',
  video: 'Vidéo', event: 'Événement',
};
export const typeProjet = (p: PortfolioProject) => VITRINE[p.slug]?.type ?? TYPES[p.category.toLowerCase()] ?? p.category;
export const nomProjet = (p: PortfolioProject) => p.title.split(' – ')[0];

export default function Fiche({ p }: { p: PortfolioProject }) {
  const v = VITRINE[p.slug];
  if (v) {
    return (
      <Link className="fi" to={`/portfolio/${p.slug}`}>
        <span className="ph vt" style={{ '--c': v.fond } as CSSProperties}>
          <span className="win"><img src={img(`${v.id}_pc`)} alt="" loading="lazy" /></span>
          <span className="mob"><img src={img(`${v.id}_tel`)} alt="" loading="lazy" /></span>
        </span>
        <b>{nomProjet(p)}</b>
        <small>{v.type}</small>
      </Link>
    );
  }
  const logo = ['logo', 'branding'].includes(p.category.toLowerCase());
  return (
    <Link className="fi" to={`/portfolio/${p.slug}`}>
      <span className="ph"><img className={logo ? 'c' : undefined} src={optimizeImage(p.image, 760)} alt="" loading="lazy" /></span>
      <b>{nomProjet(p)}</b>
      <small>{p.title.split(' – ')[1] ?? typeProjet(p)}</small>
    </Link>
  );
}
