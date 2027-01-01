/* Packs et tarifs 2027 : les services à la carte, les quatre packs et leur détail, puis l'accompagnement mensuel. */
import { useRef, useState } from 'react';
import Head from '@/components/Head';
import PageTop from '@/components/site/PageTop';
import ContactBand from '@/components/site/ContactBand';
import CartesPrix, { Pli, Prix } from '@/components/site/CartesPrix';
import { F, MOIS, PACKS, PWA, QUESTIONS, wa } from '@/data/tarifs';
import { faqLd, filAriane } from '@/data/schema';
import { img } from '@/data/site';

export default function Tarifs() {
  const [sel, setSel] = useState('');
  const [o, setO] = useState('');
  const plier = (id: string) => setO(o === id ? '' : id);
  const detail = useRef<HTMLDivElement>(null);
  const choisir = (id: string) => { setSel(id); requestAnimationFrame(() => detail.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })); };
  return (
    <>
      <Head title="Tarifs 2027 : création de site web, boutique et SEO à Dakar" description="Packs et tarifs 2027 de Graphique & Motion à Dakar : site web dès 650 000 F, boutique en ligne, application, SEO, réseaux sociaux. Prix fixé avant de commencer." jsonLd={[faqLd(QUESTIONS), filAriane(['Tarifs', '/tarifs'])]} />
      <PageTop lignes={['Un vrai résultat,', 'un prix clair.']} texte="Vous connaissez le prix avant de commencer, et vous payez en plusieurs fois." image={img('dakar_pc')} tel={img('dakar_tel')} alt="Boutique en ligne Dakar Store Express">
        <div className="tf-act"><a className="btn" href="#carte">Voir les prix</a><a className="lnk" href="#packs">Voir les packs complets</a></div>
      </PageTop>

      <section id="carte" className="sec">
        <h2 className="up">Un besoin précis&nbsp;?</h2>
        <CartesPrix />
        <div className="tf-pwa up"><div><h3>Option : site installable (PWA)</h3><p>Votre site s’ajoute à l’écran du téléphone, comme une application.</p></div><p className="tf-prix"><small>en plus du site</small><strong>+ {F(PWA)}</strong></p></div>
        <p className="tf-dev">Le prix final dépend du contenu à créer : il est fixé dans votre devis gratuit. Vidéo, événement, impression ou logiciel sur mesure : <a href={wa('un devis sur mesure')} target="_blank" rel="noopener">demandez un devis</a>.</p>
      </section>

      <section id="packs" className="sec pale">
        <h2 className="up">Quel est votre objectif&nbsp;?</h2>
        <p className="tf-intro">Un pack réunit votre image, votre site et votre visibilité, pour moins cher que les services pris un par un.</p>
        <div className="tf-g4 tf-liste">
          {PACKS.map((p) => (
            <article key={p.id} className={`tf-pack${p.fort ? ' fort' : ''}${o === p.id ? ' o' : ''}`}>
              <Pli nom={p.nom} note={p.fort ? 'Idéal pour commencer' : undefined} prix={F(p.prix)} ouvert={o === p.id} onClick={() => plier(p.id)} />
              {p.fort && <p className="tf-cs">Idéal pour commencer</p>}
              <img src={img(p.image)} alt={p.alt} loading="lazy" />
              <div>
                <h3>{p.nom}</h3>
                <p className="tf-pr">{p.promesse}</p>
                <Prix n={p.prix} />
                <ul>{p.essentiel.map((x) => <li key={x}>{x}</li>)}</ul>
                <a className="btn" href={wa(`le pack ${p.nom}`)} target="_blank" rel="noopener">Choisir {p.nom}</a>
                <button type="button" className="lnk" aria-pressed={sel === p.id} onClick={() => choisir(p.id)}>Voir tout le contenu</button>
              </div>
            </article>
          ))}
        </div>

        <div className="tf-det" ref={detail} hidden={!sel}>
          <div className="tf-ong" role="group" aria-label="Pack à détailler">{PACKS.map((p) => <button key={p.id} type="button" aria-pressed={sel === p.id} onClick={() => setSel(p.id)}>{p.nom}</button>)}</div>
          {PACKS.map((p) => (
            <div key={p.id} className="tf-pan" hidden={sel !== p.id}>
              <div className="tf-tete"><div><h3>Pack {p.nom}</h3><p>{p.pour}</p></div><Prix n={p.prix} /></div>
              <div className="tf-cont">{p.contenu.map(([t, l]) => <div key={t}><h4>{t}</h4><ul>{l.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
              <div className="tf-deux">
                <div><h4>Le calendrier</h4><dl>{p.etapes.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div>
                <div><h4>Le paiement, en {p.paiement.length} fois</h4><dl>{p.paiement.map(([a, b]) => <div key={b}><dt>{F(a)}</dt><dd>{b}</dd></div>)}</dl></div>
              </div>
              <p className="tf-nb"><strong>Vous préparez :</strong> {p.prepare}<br /><strong>Non compris :</strong> {p.exclu}</p>
              <button type="button" className="lnk" onClick={() => { setSel(''); document.getElementById('packs')?.scrollIntoView({ behavior: 'smooth' }); }}>Fermer le détail</button>
            </div>
          ))}
        </div>
      </section>

      <section id="mois" className="sec">
        <h2 className="up">Et chaque mois, on vous fait avancer.</h2>
        <div className="tf-mois tf-liste">
          {MOIS.map((m) => (
            <div key={m.nom} className={`up${o === m.nom ? ' o' : ''}`}>
              <Pli nom={m.nom} avant="dès" prix={`${F(m.niveaux[0][1])} / mois`} ouvert={o === m.nom} onClick={() => plier(m.nom)} />
              <h3>{m.nom}</h3><p className="tf-pr">{m.titre}</p><p>{m.texte}</p>
              <dl>{m.niveaux.map(([n, x, d]) => <div key={n}><dt>{n}<small>{d}</small></dt><dd>{F(x)}<small>par mois</small></dd></div>)}</dl>
            </div>
          ))}
        </div>
      </section>

      <section className="sec pale faq tf-faq">
        <h2 className="up">Vos questions</h2>
        <div>{QUESTIONS.map(([q, r]) => <details key={q}><summary>{q}</summary><p>{r}</p></details>)}</div>
      </section>

      <ContactBand titre="On parle de votre projet ?" message="Bonjour Graphique & Motion, j'ai vu vos tarifs et je souhaite un devis gratuit." />
    </>
  );
}
