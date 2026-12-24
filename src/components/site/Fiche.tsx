/* Carte d'un projet du portfolio (données Supabase). */
import { Link } from 'react-router-dom';
import { optimizeImage } from '@/lib/img';
import type { PortfolioProject } from '@/types/database';

const TYPES: Record<string, string> = {
  logo: 'Identité visuelle', branding: 'Identité visuelle', web: 'Site web', pwa: 'Application', app: 'Application',
  digital_product: 'Produit digital', ecommerce: 'Boutique en ligne', print: 'Support imprimé', design: 'Design graphique',
  video: 'Vidéo', event: 'Événement',
};
export const typeProjet = (p: PortfolioProject) => TYPES[p.category.toLowerCase()] ?? p.category;
export const nomProjet = (p: PortfolioProject) => p.title.split(' – ')[0];

export default function Fiche({ p }: { p: PortfolioProject }) {
  const logo = ['logo', 'branding'].includes(p.category.toLowerCase());
  return (
    <Link className="fi" to={`/portfolio/${p.slug}`}>
      <span className="ph"><img className={logo ? 'c' : undefined} src={optimizeImage(p.image, 760)} alt="" loading="lazy" /></span>
      <b>{nomProjet(p)}</b>
      <small>{p.title.split(' – ')[1] ?? typeProjet(p)}</small>
    </Link>
  );
}
