import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Head from '@/components/Head';
import Bars from '@/components/site/Bars';
import Icon from '@/components/site/Icon';
import ContactBand from '@/components/site/ContactBand';
import CartesPrix from '@/components/site/CartesPrix';
import Film from '@/components/site/Film';
import SceneMotion from '@/components/site/SceneMotion';
import Methode from '@/components/site/Methode';
import { SITE } from '@/data/content';
import { LOGOS, POLES_SITE, PROJETS, WA_DEVIS, img } from '@/data/site';
import { DIAPOS, demarrer, titreHtml } from '@/lib/homeEngine';

const v = (o: Record<string, string | number>) => o as React.CSSProperties;
const tourne = (k: number) => [...LOGOS.slice(k), ...LOGOS.slice(0, k)];

const JSONLD = [
  { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: SITE.url, inLanguage: 'fr', publisher: { '@id': `${SITE.url}/#agence` } },
];

function Hero() {
  return (
    <section id="hero" aria-label="Ce que nous créons">
      <div className="slide s1 on" style={v({ '--c': '#0B2B2E' })}>
        <div className="m a in" style={v({ '--d': '.1s' })}><div className="win float"><Film vite a="dakar_pc" b="dakar_3" alt="Boutique en ligne Dakar Store Express" /></div></div>
        <div className="m b2 in" style={v({ '--d': '.28s', '--r0': '-8deg' })}><div className="win float b"><img src={img('nfp_pc')} alt="Site NFP Sea Food" /></div></div>
      </div>
      <div className="slide s3" style={v({ '--c': '#14A9AB' })}><SceneMotion /></div>
      <div className="slide s2" style={v({ '--c': '#EDF3F3' })}>
        <div className="m cols" aria-hidden="true">
          {[0, 3, 5].map((k) => <div key={k}>{[...tourne(k), ...tourne(k)].map((l, i) => <img key={i} src={img(l)} alt="" />)}</div>)}
        </div>
      </div>
      <div className="slide s5" style={v({ '--c': '#E6E1D5' })}>
        <div className="m dp in" style={v({ '--d': '.05s', '--r0': '12deg' })}><img className="float" src={img('ag_depliant')} alt="Dépliant AgriUni" /></div>
        <div className="m ca in" style={v({ '--d': '.2s', '--r0': '-12deg' })}><span className="float pli"><img src={img('ag_ouvert')} alt="Dépliant AgriUni ouvert, trois volets intérieurs" /></span></div>
        <div className="m vi in" style={v({ '--d': '.32s', '--r0': '10deg' })}><img className="float" src={img('ag_visite')} alt="Carte de visite AgriUni" /></div>
        <div className="m sk in" style={v({ '--d': '.45s', '--r0': '-60deg' })}><img className="float b" src={img('ag_sticker')} alt="Autocollant AgriUni" /></div>
      </div>
      <div className="slide s6" style={v({ '--c': '#045F61' })}>
        <div className="m a in" style={v({ '--d': '.1s' })}><div className="win float"><img src={img('manko_web')} alt="Site de la caravane Manko Gungué Gaïndé Yi" /></div></div>
        <div className="m x in" style={v({ '--d': '.28s', '--r0': '-14deg' })}><img className="float b" src={img('manko_affiche')} alt="Affiche de la caravane" /></div>
      </div>
      <Bars id="hb" />
      <div className="say">
        <span className="slg" lang="en">We make brands matter.</span>
        <h1>Agence de communication à Dakar</h1>
        <p id="word" className="mot" dangerouslySetInnerHTML={{ __html: titreHtml(DIAPOS[0]) }} />
        <p id="sub" dangerouslySetInnerHTML={{ __html: DIAPOS[0].texte }} />
        <div className="go"><a className="btn" href={WA_DEVIS} target="_blank" rel="noopener">Demander un devis</a><Link className="lnk" to="/portfolio">Voir les réalisations</Link></div>
      </div>
      <div id="tabs">
        {DIAPOS.map((d) => <button key={d.nom} type="button" className="t" aria-label={d.nom}>{d.nom}</button>)}
        <a className="btn tdv" href={WA_DEVIS} target="_blank" rel="noopener">Demander un devis</a>
        <div className="fl">
          <button type="button" data-pas="-1" aria-label="Image précédente"><Icon n="prev" /></button>
          <button type="button" data-pas="1" aria-label="Image suivante"><Icon n="next" /></button>
        </div>
      </div>
    </section>
  );
}

function Projets() {
  return (
    <section id="work" aria-label="Réalisations">
      <div className="stage">
        {PROJETS.map((p) => (
          <article key={p.id} className="pan" style={v({ '--c': p.fond, ...(p.encre && { '--t': p.encre }) })}>
            <div><p className="k">{p.type}</p><h2>{p.nom}</h2><p>{p.texte}</p></div>
            {p.id === 'manko' ? (
              <div className="v">
                <div className="win" style={{ top: '20%', left: '14%', width: '100%' }}><img src={img('manko_web')} alt={p.alt} loading="lazy" /></div>
                <img className="aff" src={img('manko_affiche')} alt="Affiche de la caravane" loading="lazy" />
              </div>
            ) : (
              <div className="v">
                <div className="win"><Film a={`${p.id}_pc`} b={p.suite!} alt={p.alt} /></div>
                <div className="mob"><img src={img(`${p.id}_tel`)} alt={`${p.nom} sur téléphone`} loading="lazy" /></div>
              </div>
            )}
          </article>
        ))}
        <div id="g" aria-hidden="true" dangerouslySetInnerHTML={{ __html: `1 / ${PROJETS.length}` }} />
      </div>
    </section>
  );
}

function Poles() {
  const [on, setOn] = useState(0);
  return (
    <section id="poles">
      <div className="hd"><h2 className="up">Six pôles, une seule agence.</h2><p>On pilote toute votre communication, de la stratégie à la réalisation.</p></div>
      <ul className="pl">
        {POLES_SITE.map((p, i) => (
          <li key={p.id} className={on === i ? 'on' : ''} onPointerEnter={(e) => { if (e.pointerType === 'mouse' && innerWidth > 860) setOn(i); }}>
            <img src={img(p.image)} alt="" loading="lazy" />
            <button type="button" aria-expanded={on === i} onClick={() => setOn(i)}><Icon n={p.icon} /><b>{p.titre}</b></button>
            <div className="d"><div>
              <p>{p.texte}</p>
              <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <Link className="lnk" to={p.page}>Découvrir ce pôle</Link>
            </div></div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Besoins() {
  return (
    <section id="besoin">
      <h2 className="up">De quoi avez-vous besoin&nbsp;?</h2>
      <CartesPrix accueil />
      <div className="tf-suite"><p>Application, refonte, SEO, packs complets&nbsp;:</p><Link className="btn" to="/tarifs">Voir tous les tarifs</Link></div>
    </section>
  );
}

export default function Home() {
  const racine = useRef<HTMLDivElement>(null);
  useEffect(() => demarrer(racine.current!), []);
  return (
    <div ref={racine}>
      <Head title="Agence de communication et web à Dakar" description="Agence de communication à Dakar : identité visuelle, réseaux sociaux, vidéo, événements, print, sites web et applications. Un seul interlocuteur, devis gratuit. +221 77 564 44 78" jsonLd={JSONLD} />
      <Hero />
      <Projets />
      <Poles />
      <Besoins />
      <Methode />
      <section id="logos">
        <h2 className="up">Ils nous ont confié leur image.</h2>
        <div className="row" id="r1">{[...LOGOS, ...LOGOS, ...LOGOS].map((l, i) => <img key={i} src={img(l)} alt="" loading="lazy" />)}</div>
        <div className="row" id="r2">{[...tourne(4), ...tourne(4), ...tourne(4)].map((l, i) => <img key={i} src={img(l)} alt="" loading="lazy" />)}</div>
      </section>
      <section id="moi">
        <div className="tx"><h2 className="up">Une équipe à vos côtés.</h2><p>Mohamed Masseye Diop, fondateur de Graphique &amp; Motion, et son équipe.</p><Link className="lnk" to="/a-propos">Découvrir l'agence</Link></div>
        <div className="im"><img id="ph" src={img('mohamed')} alt="Mohamed Masseye Diop, fondateur" loading="lazy" /></div>
      </section>
      <ContactBand />
    </div>
  );
}
