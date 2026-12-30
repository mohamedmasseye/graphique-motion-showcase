/* Les animations de la page Solutions : une petite histoire par produit, posée sur la vraie capture d'écran.
   Sans animation (mouvement réduit, impression), chaque scène reste une image fixe et lisible. */
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { img } from '@/data/site';
import '@/styles/solutions.css';

/* Place un élément en pixels de la capture d'origine : il suit la taille affichée. */
const at = (x: number, y: number, w?: number, h?: number): CSSProperties => {
  const u = (n?: number) => (n === undefined ? undefined : `calc(var(--u)*${n})`);
  return { left: u(x), top: u(y), width: u(w), height: u(h) };
};

/* Les animations démarrent quand la scène est visible et s'arrêtent quand elle ne l'est plus. */
function Scene({ nom, children }: { nom: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.classList.add('pret');
      el.classList.toggle('on', e.isIntersecting);
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`scn ${nom}`}>{children}</div>;
}

function Ecran({ n, alt, large, className = '', tot, children }: { n: string; alt: string; large: number; className?: string; tot?: boolean; children?: ReactNode }) {
  return (
    <div className={`ecr ${className}`} style={{ '--u': `calc(100cqw/${large})` } as CSSProperties}>
      <img src={img(n)} alt={alt} loading={tot ? undefined : 'lazy'} />
      {children && <div aria-hidden="true">{children}</div>}
    </div>
  );
}

/* ── En-tête : les plats défilent, comme sur le vrai site ── */
const PLATS = [
  { nom: 'Brochettes', prix: '7 500 FCFA', photo: 'sol_plat_grillades' },
  { nom: 'Pizza Signature', prix: '6 000 FCFA', photo: 'sol_plat_pizza' },
];
const Plats = ({ x, y, r, ex, ey, ew, eh, t }: { x: number; y: number; r: number; ex: number; ey: number; ew: number; eh: number; t: number }) => (
  <>
    {PLATS.map((p, i) => (
      <div key={p.nom} className={`h-plat h-${i + 1}`}>
        <img src={img(p.photo)} alt="" style={at(x - r, y - r, 2 * r, 2 * r)} />
        <p style={{ ...at(ex, ey, ew, eh), fontSize: `calc(var(--u)*${t})` }}><b>{p.nom}</b>{p.prix}<i><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></i></p>
      </div>
    ))}
  </>
);
const ONGLETS = [[82, 134, 'Plats d’ici', 'g'], [227, 128, 'Grillades', '1'], [366, 112, 'Pizzas', '2']] as const;

export const SceneEntete = () => (
  <Scene nom="s-tete">
    <div className="win">
      <Ecran n="sol_dalal_pc" alt="Démonstration Dalal sur ordinateur et sur téléphone" large={1280} tot>
        <Plats x={917} y={331} r={258} ex={660} ey={524} ew={180} eh={49} t={13.6} />
        {ONGLETS.map(([x, w, t, c]) => <span key={t} className={`h-ong h-o${c}`} style={{ ...at(x - 1, 626, w + 2, 52), fontSize: 'calc(var(--u)*13)' }}>{t}</span>)}
      </Ecran>
    </div>
    <div className="mob">
      <Ecran n="sol_dalal_accueil" alt="" large={640} tot>
        <Plats x={320} y={1004} r={269} ex={155} ey={1163} ew={330} eh={94} t={24} />
      </Ecran>
    </div>
  </Scene>
);

/* ── Dalal : le client commande, la commande arrive, le restaurant la valide ── */
export const SceneDalal = () => (
  <Scene nom="s-dalal">
    <Ecran n="sol_dalal_carte" alt="La carte en photos de la démonstration Dalal, avec le bouton pour commander" large={640}>
      <span className="d-plus" style={at(525, 934, 72, 72)}>+</span>
      <p className="d-barre" style={at(26, 1262, 588, 92)}><span>1 plat · 5 000 FCFA</span><b>Commander</b></p>
      <i className="doigt d-doigt1" style={at(525, 934, 72, 72)} />
    </Ecran>
    <Ecran n="sol_dalal_attente" alt="Les commandes en ligne à valider dans l’espace du restaurant" large={640}>
      <span className="d-nb teal" style={at(151, 527, 39, 28)}>0</span><span className="d-nb teal d-un" style={at(151, 527, 39, 28)}>1</span>
      <span className="d-nb d-deux" style={at(331, 526, 41, 29)}>2</span>
      <span className="d-cache" style={at(214, 1266, 38, 40)} /><span className="d-nb teal rond d-un" style={at(216, 1268, 34, 34)}>1</span>
      <p className="d-vide" style={at(26, 710, 588, 190)}>Aucune commande à valider.</p>
      <div className="d-carte" style={at(26, 710, 588, 490)}>
        <p className="d-l1"><b>#127</b> · Awa Diallo<span className="d-etat">À valider<em>En cours</em></span></p>
        <p className="d-l2">À emporter</p>
        <p className="d-l3">1 × Thiéboudienne</p>
        <p className="d-l4">Total<b>5 000 FCFA</b></p>
        <p className="d-btn">Valider la commande<em>Commande validée</em></p>
      </div>
      <i className="doigt d-doigt2" style={at(284, 1062, 72, 72)} />
    </Ecran>
    <div className="d-vol" aria-hidden="true"><img src={img('sol_dalal_carte')} alt="" /></div>
  </Scene>
);

/* ── Dellusil : les tampons se remplissent, le cadeau tombe, l'anniversaire arrive ── */
const R = 47;
const pt = (deg: number, r = R) => {
  const a = (deg * Math.PI) / 180;
  return `${(60 + r * Math.cos(a)).toFixed(2)} ${(60 + r * Math.sin(a)).toFixed(2)}`;
};
const arcs = (total: number) => {
  const pas = 300 / total, vide = Math.min(17, pas * 0.7);
  return Array.from({ length: total }, (_, i) => `M${pt(-48 + i * pas + vide / 2)}A${R} ${R} 0 0 1 ${pt(-48 + (i + 1) * pas - vide / 2)}`);
};
const FLECHE = `M${pt(253, R - 13)}L${pt(278)}L${pt(253, R + 13)}Z`;
/* Une apparition nette entre deux instants (en % de la boucle). */
const plage = (nom: string, de: number, a: number) => `@keyframes ${nom}{0%,${de}%{opacity:0}${de + 0.8}%,${a}%{opacity:1}${a + 0.8}%,100%{opacity:0}}`;
const DEBUT = 5, PAS = 3.6, FIN = 90;
const REMPLI = Array.from({ length: 10 }, (_, i) => plage(`l-a${i}`, DEBUT + i * PAS, FIN) + (i < 9 ? plage(`l-n${i + 1}`, DEBUT + i * PAS, DEBUT + (i + 1) * PAS) : '')).join('');
const joue = (nom: string) => ({ '--k': nom }) as CSSProperties;

/* Le « d » de Dellusil. */
const DMark = () => (
  <svg viewBox="12 12 156 190"><path d="M140 128 A50 50 0 1 1 77.1 79.7" fill="none" stroke="currentColor" strokeWidth={28} /><rect x={126} y={22} width={28} height={170} rx={14} fill="currentColor" /><path d="M70.1 53.6 L112 70.5 L84.1 105.8 Z" fill="#F5A75B" /></svg>
);

export const SceneDellusil = () => (
  <Scene nom="s-dell">
    <style>{REMPLI}</style>
    <Ecran n="sol_dellusil_restaurant" alt="Exemple Dellusil pour un restaurant" large={640}>
      <div className="l-jauge" style={at(400, 488, 184, 184)}>
        <svg viewBox="0 0 120 120">{arcs(10).map((d, i) => <path key={d} className="l-k" style={joue(`l-a${i}`)} d={d} />)}<path className="l-fl l-gagne" d={FLECHE} /></svg>
        <span className="l-coeur"><b className="l-zero">0</b>{Array.from({ length: 9 }, (_, i) => <b key={i} className="l-k" style={joue(`l-n${i + 1}`)}>{i + 1}</b>)}<b className="l-gagne">10</b><small>sur 10</small></span>
      </div>
      <p className="l-cta l-gagne" style={at(26, 699, 588, 85)}>Votre plat est offert !</p>
    </Ecran>
    <Ecran n="sol_dellusil_salon" alt="Exemple Dellusil pour un salon de coiffure" large={640}>
      <div className="l-jauge salon" style={at(400, 360, 184, 184)}>
        <svg viewBox="0 0 120 120">{arcs(6).slice(0, 4).map((d, i) => <path key={d} className={i === 3 ? 'l-quatre' : 'l-plein'} d={d} />)}</svg>
        <span className="l-coeur"><b className="l-trois">3</b><b className="l-quatre">4</b><small>sur 6</small></span>
      </div>
      <div className="l-notif l-n-tampon" style={at(18, 20, 604, 150)}><DMark /><p><b>Salon Jamm</b>Nouveau tampon : 4/6. Plus que 2 pour votre cadeau.</p></div>
      <div className="l-notif l-n-anniv" style={at(18, 20, 604, 150)}><DMark /><p><b>Joyeux anniversaire Awa !</b>Un soin vous est offert aujourd’hui.</p></div>
    </Ecran>
  </Scene>
);

/* ── Global Market : en ligne ou au comptoir, le même stock ── */
export const SceneMarche = () => (
  <Scene nom="s-gm">
    <Ecran n="sol_gm_pc" alt="Accueil de la boutique Global Market sur ordinateur" large={963} />
    <Ecran n="sol_gm_tel" alt="La boutique Global Market sur téléphone" large={469} className="tel2">
      <span className="g-nb" style={at(404, 87, 27, 27)}>1</span><span className="g-nb" style={at(245, 897, 28, 28)}>1</span>
      <i className="doigt g-doigt" style={at(94, 548, 70, 70)} />
    </Ecran>
    <div className="g-stock" aria-hidden="true">
      <img src={img('sol_gm_sac')} alt="" />
      <p><b>Sac à dos</b>Stock de la boutique</p>
      <span className="g-barre"><i /></span>
    </div>
    <p className="g-vente g-ligne" aria-hidden="true"><i>−1</i>Vente en ligne</p>
    <p className="g-vente g-caisse" aria-hidden="true"><i>−1</i>Vente en magasin</p>
    <p className="g-vente g-achat" aria-hidden="true"><i>+</i>Livraison du fournisseur</p>
  </Scene>
);
