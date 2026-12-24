import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { optimizeImage } from '@/lib/img';
import { SITE } from '@/data/content';
import { img, waUrl } from '@/data/site';
import { REGROUPES, VITRINE, ranger } from '@/data/vitrine';
import Head from '@/components/Head';
import PageTop from '@/components/site/PageTop';
import ContactBand from '@/components/site/ContactBand';
import Fiche, { nomProjet, typeProjet } from '@/components/site/Fiche';
import type { PortfolioProject } from '@/types/database';

const PARTIES = [
  ['challenge', 'Le défi'], ['strategy', 'Notre stratégie'], ['solution', 'La solution'],
  ['development', 'La réalisation'], ['outcome', 'Le résultat'],
] as const;

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [p, setP] = useState<PortfolioProject | null>(null);
  const [autres, setAutres] = useState<PortfolioProject[]>([]);
  const [charge, setCharge] = useState(true);

  useEffect(() => {
    let vivant = true;
    setCharge(true);
    supabase.from('portfolio').select('*').eq('published', true).order('sort_order').then(({ data }) => {
      if (!vivant) return;
      const tous = ranger((data ?? []) as PortfolioProject[]);
      const x = tous.find((q) => q.slug === slug) ?? null;
      setP(x);
      if (x) {
        const rang = (q: PortfolioProject) => (q.category === x.category ? 0 : 1);
        setAutres(tous.filter((q) => q.id !== x.id && nomProjet(q) !== nomProjet(x)).sort((a, b) => rang(a) - rang(b)).slice(0, 3));
      }
      setCharge(false);
    });
    return () => { vivant = false; };
  }, [slug]);

  if (slug && REGROUPES[slug]) return <Navigate to={`/portfolio/${REGROUPES[slug]}`} replace />;
  if (charge) return <div data-chargement className="top" />;
  if (!p) {
    return (
      <>
        <Head title="Projet introuvable" description="Ce projet n'existe pas ou n'est plus en ligne." />
        <PageTop lignes={['Ce projet', 'est introuvable.']} texte="Il a peut-être été retiré ou déplacé."><Link className="btn" to="/portfolio">Voir les réalisations</Link></PageTop>
      </>
    );
  }

  const v = VITRINE[p.slug];
  const vues = v ? v.vues.map(img) : (p.images ?? []);
  const lien = v?.horsLigne ? null : p.link;
  const nom = nomProjet(p);
  const url = `${SITE.url}/portfolio/${p.slug}`;
  const intro = v?.texte || p.short_description || p.description;
  const infos = [['Client', p.client_name], ['Secteur', p.industry], ['Année', p.year], ['Réalisation', typeProjet(p)], ['Outils', v?.sansOutils ? null : p.technologies?.join(', ')]].filter(([, v]) => v);
  const parties = p.case_study ? PARTIES.filter(([k]) => p[k]) : [];

  return (
    <>
      <Head
        title={p.seo_title || p.title}
        description={p.seo_description || intro || `${p.title} — Graphique & Motion`}
        image={v ? SITE.url + img(`${v.id}_pc`) : p.og_image || p.image}
        jsonLd={[
          { '@context': 'https://schema.org', '@type': 'CreativeWork', name: p.title, description: intro, url, image: p.image, author: { '@type': 'Organization', name: SITE.name }, dateCreated: p.created_at, dateModified: p.updated_at },
          { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE.url },
            { '@type': 'ListItem', position: 2, name: 'Réalisations', item: `${SITE.url}/portfolio` },
            { '@type': 'ListItem', position: 3, name: p.title, item: url },
          ] },
        ]}
      />
      <PageTop lignes={[nom]} texte={intro} fond={v?.fond} encre={v?.encre} image={v ? img(`${v.id}_pc`) : optimizeImage(p.image, 1200)} tel={v && img(`${v.id}_tel`)} alt={p.title} retour={{ to: '/portfolio', nom: 'Toutes les réalisations' }}>
        <div className="act">
          {lien && <a className="btn" href={lien} target="_blank" rel="noopener">Voir en ligne</a>}
          <a className="lnk" href={waUrl(`Bonjour Graphique & Motion, je souhaite un projet similaire à « ${p.title} ».`)} target="_blank" rel="noopener">Je veux un projet similaire</a>
        </div>
      </PageTop>

      <section className="sec duo">
        <dl className="inf">{infos.map(([k, v]) => <div key={String(k)}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <div className="lire">
          {v?.detail && <p className="pre">{v.detail}</p>}
          {!v?.texte && p.long_description && <p className="pre">{p.long_description}</p>}
          {parties.map(([k, t]) => <div key={k}><h2>{t}</h2><p className="pre">{p[k]}</p></div>)}
          {!v?.texte && !p.long_description && !parties.length && intro && <p>{p.description || intro}</p>}
        </div>
      </section>

      {vues.length > 0 && (
        <section className="sec sans" aria-label="Galerie">
          <div className="mur">{vues.map((x, i) => <img key={x} src={optimizeImage(x, 1000)} alt={`${nom}, vue ${i + 1}`} loading="lazy" />)}</div>
        </section>
      )}

      {autres.length > 0 && (
        <section className="sec pale"><h2 className="up">À voir aussi</h2><div className="gal">{autres.map((x) => <Fiche key={x.id} p={x} />)}</div></section>
      )}
      <ContactBand titre="Un projet comme celui-ci ?" />
    </>
  );
}
