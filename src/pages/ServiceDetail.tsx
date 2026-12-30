import { Link, useParams } from 'react-router-dom';
import Head from '@/components/Head';
import PageTop from '@/components/site/PageTop';
import ContactBand from '@/components/site/ContactBand';
import { SERVICES } from '@/data/content';
import { POLES_SITE, img, waUrl } from '@/data/site';
import { PLUS } from '@/data/servicesPlus';
import { ARTICLES } from '@/data/blog';
import { faqLd, filAriane, serviceLd } from '@/data/schema';

const IMAGES: Record<string, [string, boolean]> = {
  'branding-identite': ['globalmarket', false], 'design-graphique': ['ag_carte', false], 'creation-site-web': ['agriuni_pc', true],
  'developpement-web': ['blackie_pc', true], ecommerce: ['dakar_pc', true], 'solutions-digitales': ['applis', false], 'ia-automatisation': ['sup_pc', true],
  'community-management': ['reseaux', false], 'production-audiovisuelle': ['video', false], 'communication-evenementielle': ['manko_affiche', false], 'impression-supports': ['ag_cartes', false],
};
/** Questions communes à tous les services, après celles du service lui-même. */
const FAQ = [
  ['Puis-je payer en plusieurs fois ?', 'Oui. Les étapes de paiement sont fixées avec vous dans le devis.'],
  ['Travaillez-vous avec des clients hors du Sénégal ?', 'Oui. Nous sommes basés à Dakar et nous échangeons à distance, en français et en anglais.'],
  ['Et après la livraison ?', 'Nous restons disponibles pour vous accompagner. La maintenance régulière fait l’objet d’une offre à part.'],
];

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) {
    return (
      <>
        <Head title="Service introuvable" description="Ce service n'existe pas ou a été déplacé." />
        <PageTop lignes={['Ce service', 'est introuvable.']}><Link className="btn" to="/services">Voir nos six pôles</Link></PageTop>
      </>
    );
  }
  const [image, fenetre] = IMAGES[s.slug] ?? ['applis', false];
  const pole = POLES_SITE.find((p) => p.services.includes(s.slug));
  const voisins = SERVICES.filter((x) => x.slug !== s.slug);
  const plus = PLUS[s.slug];
  const faq = [...plus.faq, ...FAQ];
  const articles = ARTICLES.filter((a) => plus.lire?.includes(a.slug));
  return (
    <>
      <Head title={s.seoTitle} description={s.seoDescription} jsonLd={[serviceLd(s), faqLd(faq), filAriane(['Services', '/services'], [s.title, `/services/${s.slug}`])]} />
      <PageTop lignes={[s.title, 'à Dakar']} texte={s.description} fond="#045F61" image={img(image)} fenetre={fenetre} retour={{ to: pole ? `/services#${pole.id}` : '/services', nom: pole ? pole.titre : 'Nos six pôles' }}>
        <a className="btn" href={waUrl(`Bonjour Graphique & Motion, je souhaite un devis pour : ${s.title}.`)} target="_blank" rel="noopener">Demander un devis</a>
      </PageTop>
      <section className="sec duo">
        <h2 className="up">{s.solution}</h2>
        <div className="lire"><p>{s.longDescription}</p><p>{s.problem}</p></div>
      </section>
      <section className="sec ink duo">
        <div><h2 className="up">Ce que vous recevez</h2><ul className="pts gr">{s.deliverables.map((x) => <li key={x}>{x.trim()}</li>)}</ul></div>
        <div><h2 className="up">Ce que ça change</h2><ul className="pts gr">{s.benefits.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </section>
      <section className="sec">
        <h2 className="up">Comment nous travaillons</h2>
        <div className="sol-etapes">{plus.etapes.map(([t, d]) => <div key={t} className="up"><h3>{t}</h3><p>{d}</p></div>)}</div>
        <p className="suite"><Link className="lnk" to="/processus">Voir notre méthode complète</Link></p>
      </section>
      {plus.projets && (
        <section className="sec pale">
          <h2 className="up">Des projets réalisés</h2>
          <ul className="lst">{plus.projets.map(([id, nom]) => <li key={id}><Link to={`/portfolio/${id}`}>{nom}</Link></li>)}</ul>
        </section>
      )}
      <section className="sec duo">
        <h2 className="up">Vos questions</h2>
        <div className="faq">{faq.map(([q, r]) => <details key={q}><summary>{q}</summary><p>{r}</p></details>)}</div>
      </section>
      {articles.length > 0 && (
        <section className="sec sans">
          <h2 className="up">À lire avant de vous lancer</h2>
          <ul className="arts">{articles.map((a) => <li key={a.slug}><Link to={`/blog/${a.slug}`}><small>{a.category} · {a.readTime}</small><b>{a.title}</b><span>{a.excerpt}</span></Link></li>)}</ul>
        </section>
      )}
      <section className="sec pale">
        <h2 className="up">Nos autres services</h2>
        <ul className="lst">{voisins.map((x) => <li key={x.slug}><Link to={`/services/${x.slug}`}>{x.title}</Link></li>)}</ul>
      </section>
      <ContactBand />
    </>
  );
}
