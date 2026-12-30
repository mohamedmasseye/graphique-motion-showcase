import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import Head from '@/components/Head';
import Icon from '@/components/site/Icon';
import PageTop from '@/components/site/PageTop';
import ContactBand from '@/components/site/ContactBand';
import { SERVICES } from '@/data/content';
import { POLES_SITE, img, waUrl } from '@/data/site';

const FONDS = ['#fff', '#0B2B2E', '#fff', '#045F61', '#fff', '#0B2B2E'];

export default function Services() {
  return (
    <>
      <Head title="Services de communication, design et web à Dakar" description="Identité visuelle, réseaux sociaux, vidéo, événements, print, sites web et applications : les six pôles de Graphique & Motion, agence de communication à Dakar." />
      <PageTop lignes={['Six pôles,', 'une seule', 'agence.']} texte="Prenez un seul pôle ou confiez-nous l’ensemble : votre image reste la même partout." image={img('sup_pc')} alt="Accueil du site GT Sup Academy" fenetre>
        <ul className="som">{POLES_SITE.map((p) => <li key={p.id}><a href={`#${p.id}`}><Icon n={p.icon} />{p.court}</a></li>)}</ul>
      </PageTop>
      {POLES_SITE.map((p, i) => (
        <section key={p.id} id={p.id} className={`pole${i % 2 ? ' inv' : ''}`} style={{ '--c': FONDS[i], '--t': FONDS[i] === '#fff' ? '#0B2B2E' : '#fff' } as CSSProperties}>
          <div className="tx up">
            <Icon n={p.icon} />
            <h2>{p.titre}</h2>
            <p>{p.texte}</p>
            <ul className="pts">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
            {p.services.length > 0 && (
              <p className="det">En détail : {p.services.map((s, k) => {
                const sv = SERVICES.find((x) => x.slug === s)!;
                return <span key={s}>{k > 0 && ', '}<Link to={`/services/${s}`}>{sv.title}</Link></span>;
              })}</p>
            )}
            <a className="btn" href={waUrl(`Bonjour Graphique & Motion, je souhaite un devis pour : ${p.titre}.`)} target="_blank" rel="noopener">Demander un devis</a>
          </div>
          <div className="im"><img className={p.id === 'branding' ? 'c' : undefined} src={img(p.image)} alt="" loading="lazy" /></div>
        </section>
      ))}
      <ContactBand titre="Par quoi commence-t-on ?" />
    </>
  );
}
