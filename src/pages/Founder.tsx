import { useEffect, useState } from 'react';
import Head from '@/components/Head';
import PageTop from '@/components/site/PageTop';
import ContactBand from '@/components/site/ContactBand';
import { supabase } from '@/lib/supabase';
import { SITE, SOCIAL_LINKS } from '@/data/content';
import { img } from '@/data/site';
import type { SiteSettings } from '@/types/database';

const PARCOURS = [
  ['2014', 'Création de Graphique & Motion', 'Une agence à Dakar pour le design, l’image de marque et le web.'],
  ['Télécom', 'Ingénierie et facturation', 'Une expérience des systèmes de facturation et des données dans les télécoms, utile pour comprendre les besoins métier des entreprises.'],
  ['Web', 'Sites et applications', 'Sites web, boutiques en ligne, applications et outils sur mesure.'],
  ['IA', 'Automatisation', 'L’intelligence artificielle au service de tâches concrètes : assistants, contenus, processus.'],
];
const https = (u?: string | null) => (u && !/^https?:\/\//i.test(u) ? `https://${u}` : u);

export default function Founder() {
  const [s, setS] = useState<Partial<SiteSettings>>({});
  useEffect(() => { supabase.from('site_settings').select('*').single().then(({ data }) => { if (data) setS(data as SiteSettings); }); }, []);
  const nom = s.founder_name || SITE.founder;
  const lien = (n: string) => SOCIAL_LINKS.find((x) => x.name === n)?.url;
  return (
    <>
      <Head title={`${nom}, fondateur de Graphique & Motion`} description="Mohamed Masseye Diop, fondateur de Graphique & Motion, agence de communication basée à Dakar : son parcours entre design, web, télécom et intelligence artificielle." />
      <PageTop lignes={['Mohamed', 'Masseye Diop']} texte="Fondateur de Graphique & Motion" fond="#8E3A29" image={img('mohamed')} alt="Mohamed Masseye Diop" retour={{ to: '/a-propos', nom: "L'agence" }}>
        <div className="act"><a className="btn" href={https(s.linkedin) || lien('LinkedIn')} target="_blank" rel="noopener">LinkedIn</a><a className="lnk" href={https(s.instagram) || lien('Instagram')} target="_blank" rel="noopener">Instagram</a></div>
      </PageTop>
      <section className="sec duo">
        <h2 className="up">Du télécom à la communication.</h2>
        <div className="lire"><p className="pre">{s.founder_bio || 'Ingénieur de formation, Mohamed a travaillé sur les systèmes de facturation et les données avant de se consacrer à la création. Il dirige aujourd’hui l’équipe de Graphique & Motion et suit chaque projet, de l’identité visuelle aux outils numériques.'}</p></div>
      </section>
      <section className="sec ink"><h2 className="up">Son parcours</h2><ul className="val">{PARCOURS.map(([k, t, d]) => <li key={k}><small>{k}</small><h3>{t}</h3><p>{d}</p></li>)}</ul></section>
      <ContactBand titre="Écrivez-nous." />
    </>
  );
}
