import { useEffect, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import Head from '@/components/Head';
import PageTop from '@/components/site/PageTop';
import ContactBand from '@/components/site/ContactBand';
import Fiche from '@/components/site/Fiche';
import { PROJETS, img } from '@/data/site';
import { ranger } from '@/data/vitrine';
import type { PortfolioProject } from '@/types/database';

const FILTRES: { id: string; nom: string; cat: string[] }[] = [
  { id: 'tous', nom: 'Tout voir', cat: [] },
  { id: 'web', nom: 'Sites et applications', cat: ['web', 'pwa', 'app', 'ecommerce', 'digital_product'] },
  { id: 'marque', nom: 'Identité visuelle', cat: ['logo', 'branding'] },
  { id: 'print', nom: 'Supports imprimés', cat: ['print', 'design'] },
  { id: 'evenement', nom: 'Événements', cat: ['event'] },
  { id: 'video', nom: 'Vidéo', cat: ['video'] },
];

export default function Projects() {
  const [liste, setListe] = useState<PortfolioProject[]>([]);
  const [etat, setEtat] = useState<'charge' | 'ok' | 'erreur'>('charge');
  const [choix, setChoix] = useState('tous');
  const [tout, setTout] = useState(false);

  useEffect(() => {
    supabase.from('portfolio').select('*').eq('published', true).order('sort_order').then(({ data, error }) => {
      if (data) setListe(ranger(data as PortfolioProject[]));
      setEtat(error ? 'erreur' : 'ok');
    });
  }, []);

  const dans = (id: string) => {
    const f = FILTRES.find((x) => x.id === id)!;
    return f.cat.length ? liste.filter((p) => f.cat.includes(p.category.toLowerCase())) : liste;
  };

  return (
    <>
      <Head title="Réalisations : sites web, logos et affiches à Dakar" description="Sites web, applications, identités visuelles, supports imprimés et événements : les projets réalisés par Graphique & Motion à Dakar, au Sénégal." />
      <PageTop lignes={['Ce que', 'nous avons', 'créé.']} texte="Sites et applications conçus et développés de A à Z, logos, supports imprimés et événements." fond="#045F61" image={img('dakar_pc')} tel={img('dakar_tel')} alt="Boutique Dakar Store Express" />

      <section className="une" aria-label="Projets à la une">
        {PROJETS.map((p) => (
          <article key={p.id} id={p.id} style={{ '--c': p.fond, ...(p.encre && { '--t': p.encre }) } as CSSProperties}>
            <div className="tx up">
              <p className="k">{p.type}</p>
              <h2>{p.nom}</h2>
              <p>{p.texte}</p>
              {p.fiche ? <Link className="lnk" to={`/portfolio/${p.fiche}`}>Voir le projet</Link>
                : p.lien && <a className="lnk" href={p.lien} target="_blank" rel="noopener">Visiter le site</a>}
            </div>
            <div className="vu">
              <div className="win"><img src={img(p.id === 'manko' ? 'manko_web' : `${p.id}_pc`)} alt={p.alt} loading="lazy" /></div>
              {p.id === 'manko' ? <img className="aff" src={img('manko_affiche')} alt="Affiche de la caravane" loading="lazy" />
                : <div className="mob"><img src={img(`${p.id}_tel`)} alt="" loading="lazy" /></div>}
            </div>
          </article>
        ))}
      </section>

      <section className="sec">
        <h2 className="up">Tous nos projets</h2>
        {etat === 'erreur' ? <p>Les projets ne se chargent pas pour le moment. Actualisez la page ou écrivez-nous sur WhatsApp.</p> : (
          <>
            <div className="fil" role="group" aria-label="Filtrer les projets">
              {FILTRES.filter((f) => f.id === 'tous' || dans(f.id).length > 0).map((f) => (
                <button key={f.id} type="button" aria-pressed={choix === f.id} onClick={() => setChoix(f.id)}>{f.nom}</button>
              ))}
            </div>
            <div className={`gal${tout ? '' : ' court'}`} aria-busy={etat === 'charge'}>
              {etat === 'charge' ? Array.from({ length: 6 }, (_, i) => <span key={i} className="fi vide"><span className="ph" /></span>)
                : dans(choix).map((p) => <Fiche key={p.id} p={p} />)}
            </div>
            {!tout && dans(choix).length > 9 && <button type="button" className="btn plus" onClick={() => setTout(true)}>Voir tous les projets</button>}
          </>
        )}
      </section>
      <ContactBand titre="Le prochain, c’est le vôtre ?" />
    </>
  );
}
