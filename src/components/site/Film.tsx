import { img } from '@/data/site';

/** Écran d'un site qui défile d'une page à l'autre : --f va de 0 (première page) à 1 (seconde). */
export default function Film({ a, b, alt, vite }: { a: string; b: string; alt: string; vite?: boolean }) {
  return <div className="ecran"><div className="film"><img src={img(a)} alt={alt} loading={vite ? 'eager' : 'lazy'} /><img src={img(b)} alt="" loading="lazy" /></div></div>;
}
