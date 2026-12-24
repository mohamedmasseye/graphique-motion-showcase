import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Head from '@/components/Head';
import Bars from '@/components/site/Bars';
import Icon from '@/components/site/Icon';
import ContactBand from '@/components/site/ContactBand';
import Methode from '@/components/site/Methode';
import { SITE } from '@/data/content';
import { BESOINS, LOGOS, POLES_SITE, PROJETS, WA_DEVIS, img, waUrl } from '@/data/site';
import { DIAPOS, demarrer, titreHtml } from '@/lib/homeEngine';
import { bars, clearBars } from '@/lib/bars';

const v = (o: Record<string, string | number>) => o as React.CSSProperties;
const tourne = (k: number) => [...LOGOS.slice(k), ...LOGOS.slice(0, k)];

const JSONLD = [
  { '@context': 'https://schema.org', '@type': 'Organization', name: SITE.name, url: SITE.url, logo: `${SITE.url}/logo.png`, slogan: 'We make brands matter.', email: SITE.email, telephone: SITE.phone, founder: { '@type': 'Person', name: SITE.founder }, address: { '@type': 'PostalAddress', addressLocality: 'Dakar', addressCountry: 'SN' } },
  { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: SITE.url, inLanguage: 'fr' },
];

function Hero() {
  return (
    <section id="hero" aria-label="Ce que nous créons">
      <div className="slide s1 on" style={v({ '--c': '#0B2B2E' })}>
        <div className="m a in" style={v({ '--d': '.1s' })}><div className="win float"><img src={img('dakar_pc')} alt="Boutique en ligne Dakar Store Express" /></div></div>
        <div className="m b2 in" style={v({ '--d': '.28s', '--r0': '-8deg' })}><div className="win float b"><img src={img('nfp_pc')} alt="Site NFP Sea Food" /></div></div>
      </div>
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
        <h1 id="word" dangerouslySetInnerHTML={{ __html: titreHtml(DIAPOS[0]) }} />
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
                <div className="win"><img src={img(`${p.id}_pc`)} alt={p.alt} loading="lazy" /></div>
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
      <div className="hd"><h2 className="up">Six pôles, une seule agence.</h2><p>De la stratégie à la réalisation, on pilote toute votre communication. Chaque projet est chiffré sur devis.</p></div>
      <ul className="pl">
        {POLES_SITE.map((p, i) => (
          <li key={p.id} className={on === i ? 'on' : ''} onPointerEnter={(e) => { if (e.pointerType === 'mouse' && innerWidth > 860) setOn(i); }}>
            <img src={img(p.image)} alt="" loading="lazy" />
            <button type="button" aria-expanded={on === i} onClick={() => setOn(i)}><Icon n={p.icon} /><b>{p.titre}</b></button>
            <div className="d"><div>
              <p>{p.texte}</p>
              <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <Link className="lnk" to={`/services#${p.id}`}>Découvrir ce pôle</Link>
            </div></div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Besoins() {
  const [choix, setChoix] = useState(0);
  const [vu, setVu] = useState(0);
  const rideau = useRef<HTMLDivElement>(null);
  const jeton = useRef(0);
  const [tel, setTel] = useState(() => window.matchMedia('(max-width:860px)').matches);
  useEffect(() => {
    const m = window.matchMedia('(max-width:860px)');
    const f = () => setTel(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);

  async function choisir(i: number) {
    const id = ++jeton.current;
    setChoix(i);
    if (tel) { setVu(i); return; }
    await bars(rideau.current!, 102, 0, 380, 35);
    if (id !== jeton.current) return;
    setVu(i);
    await bars(rideau.current!, 0, -102, 420, 35);
    if (id === jeton.current) clearBars(rideau.current!);
  }

  const b = BESOINS[vu];
  const reponse = (
    <div id="rep" aria-live="polite">
      <div className="ph"><img className={b.logo ? 'c' : ''} src={img(b.image)} alt={`Exemple : ${b.nom.toLowerCase()}`} loading="lazy" /><Bars ref={rideau} color="#06A0A2" /></div>
      <h3>{b.titre}</h3>
      <ul className="pts">{b.points.map((x) => <li key={x}>{x}</li>)}</ul>
      <div className="bas"><p className="dl">{b.delai}</p><a className="btn" href={waUrl(`Bonjour Graphique & Motion, j'ai besoin de : ${b.nom.toLowerCase()}.`)} target="_blank" rel="noopener">Demander un devis</a></div>
    </div>
  );
  return (
    <section id="besoin">
      <h2 className="up">De quoi avez-vous besoin&nbsp;?</h2>
      <div className="ch">
        <ul id="list">
          {BESOINS.map((x, i) => (
            <li key={x.nom}><button type="button" aria-pressed={choix === i} onClick={() => choisir(i)}>{x.nom}</button>{tel && choix === i && reponse}</li>
          ))}
        </ul>
        {!tel && reponse}
      </div>
    </section>
  );
}

export default function Home() {
  const racine = useRef<HTMLDivElement>(null);
  useEffect(() => demarrer(racine.current!), []);
  return (
    <div ref={racine}>
      <Head title="Agence de Communication & Création Site Web à Dakar" description="Agence de communication à Dakar : identité visuelle, réseaux sociaux, vidéo, événements, print, sites web et applications. Un seul interlocuteur, devis gratuit. +221 77 564 44 78" jsonLd={JSONLD} />
      <Hero />
      <Projets />
      <Poles />
      <Besoins />
      <Methode />
      <section id="logos">
        <h2 className="up">Ils nous ont confié leur image.</h2>
        <div className="row" id="r1">{[...LOGOS, ...LOGOS].map((l, i) => <img key={i} src={img(l)} alt="" loading="lazy" />)}</div>
        <div className="row" id="r2">{[...tourne(4), ...LOGOS].map((l, i) => <img key={i} src={img(l)} alt="" loading="lazy" />)}</div>
      </section>
      <section id="moi">
        <div className="tx"><h2 className="up">Une équipe à vos côtés, du premier message à la livraison.</h2><p>Mohamed Masseye Diop, fondateur de Graphique &amp; Motion, et son équipe.</p><Link className="lnk" to="/a-propos">Découvrir l'agence</Link></div>
        <div className="im"><img id="ph" src={img('mohamed')} alt="Mohamed Masseye Diop, fondateur" loading="lazy" /></div>
      </section>
      <ContactBand />
    </div>
  );
}
