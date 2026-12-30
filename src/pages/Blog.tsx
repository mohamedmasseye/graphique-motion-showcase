import { Link, useParams } from 'react-router-dom';
import Head from '@/components/Head';
import PageTop from '@/components/site/PageTop';
import ContactBand from '@/components/site/ContactBand';
import ArticleBody from '@/components/blog/ArticleBody';
import { ARTICLES, type Article } from '@/data/blog';
import { SITE } from '@/data/content';
import { filAriane } from '@/data/schema';

function Ligne({ a }: { a: Article }) {
  return <li><Link to={`/blog/${a.slug}`}><small>{a.category} · {a.date} · {a.readTime}</small><b>{a.title}</b><span>{a.excerpt}</span></Link></li>;
}

export default function Blog() {
  const { slug } = useParams();
  const a = slug ? ARTICLES.find((x) => x.slug === slug) : undefined;

  if (slug && !a) {
    return (
      <>
        <Head title="Article introuvable" description="Cet article n'existe pas ou plus." />
        <PageTop lignes={['Cet article', 'est introuvable.']}><Link className="btn" to="/blog">Voir le blog</Link></PageTop>
      </>
    );
  }
  if (a) {
    return (
      <>
        <Head title={a.title} description={a.excerpt} type="article" jsonLd={[{
          '@context': 'https://schema.org', '@type': 'BlogPosting', headline: a.title, description: a.excerpt,
          datePublished: a.published, dateModified: a.published, inLanguage: 'fr',
          author: { '@type': 'Person', name: SITE.founder, url: `${SITE.url}/a-propos/mohamed-diop` },
          publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url, logo: { '@type': 'ImageObject', url: `${SITE.url}/logo.png` } },
          mainEntityOfPage: `${SITE.url}/blog/${a.slug}`,
        }, filAriane(['Blog', '/blog'], [a.title, `/blog/${a.slug}`])]} />
        <div className="art"><PageTop lignes={[a.title]} texte={`${a.category} · ${a.date} · ${a.readTime} de lecture · ${SITE.founder}`} fond="#045F61" retour={{ to: '/blog', nom: 'Tous les articles' }} /></div>
        <article className="sec corps"><p className="chapo">{a.excerpt}</p><ArticleBody blocks={a.body} /></article>
        <section className="sec pale"><h2 className="up">À lire aussi</h2><ul className="arts">{[...ARTICLES].filter((x) => x !== a).sort((x, y) => Number(y.category === a.category) - Number(x.category === a.category)).slice(0, 3).map((x) => <Ligne key={x.slug} a={x} />)}</ul></section>
        <ContactBand />
      </>
    );
  }
  return (
    <>
      <Head title="Blog : site web et communication au Sénégal" description="Conseils pratiques sur le site web, l'image de marque et la communication des entreprises au Sénégal." />
      <PageTop lignes={['Des conseils', 'simples', 'et utiles.']} texte="Site web, image de marque et communication : ce qu’il faut savoir avant de se lancer." fond="#E6E1D5" encre="#0B2B2E" />
      <section className="sec"><ul className="arts">{ARTICLES.map((x) => <Ligne key={x.slug} a={x} />)}</ul></section>
      <ContactBand titre="Une question ?" />
    </>
  );
}
