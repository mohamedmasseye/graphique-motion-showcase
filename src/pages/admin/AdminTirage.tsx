/* Tirage au sort du jeu concours, conforme à l'article 6 du règlement :
   une liste par lot, tirage aléatoire (crypto), 1 gagnant + 2 suppléants,
   participation bonus = 2 chances. Aucun moyen de désigner un nom à l'avance.
   Les listes sont figées dès le premier tirage et tout est consigné au journal.
   Données conservées uniquement dans ce navigateur (localStorage). */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Copy, Maximize2, Minimize2, RotateCcw, Trophy, Lock, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

type LotId = 'creation' | 'refonte';
const LOTS: { id: LotId; nom: string; couleur: string }[] = [
  { id: 'creation', nom: 'Création', couleur: '#00B2AA' },
  { id: 'refonte', nom: 'Refonte', couleur: '#F5821F' },
];
const RANGS = ['Gagnant', '1er suppléant', '2e suppléant'];
const PALETTE = ['#00B2AA', '#F5821F', '#378ADD', '#7F77DD', '#14D1C6', '#FFB15C'];
const CLE = 'gm-tirage-2026';
const H = 76; // hauteur d'un nom dans le défilé (px)

interface Entree { nom: string; poids: number; cle: string }
interface Etat {
  listes: Record<LotId, string>;
  resultats: Record<LotId, string[]>;
  journal: string[];
}
const VIDE: Etat = { listes: { creation: '', refonte: '' }, resultats: { creation: [], refonte: [] }, journal: [] };

const normaliser = (s: string) => s.toLowerCase().replace(/\(.*?\)/g, '').replace(/[@\s]/g, '');

/** Une ligne = une personne ; « x2 » en fin de ligne = bonus story. Les doublons sont ignorés. */
function lire(texte: string) {
  const vus = new Map<string, Entree>();
  let doublons = 0;
  for (const ligne of texte.split('\n')) {
    const bonus = /\s[x×]\s?2\s*$/i.test(ligne);
    const nom = ligne.replace(/\s[x×]\s?2\s*$/i, '').trim();
    const cle = normaliser(nom);
    if (!cle) continue;
    const deja = vus.get(cle);
    if (deja) { doublons++; if (bonus) deja.poids = 2; continue; }
    vus.set(cle, { nom, poids: bonus ? 2 : 1, cle });
  }
  return { entrees: [...vus.values()], doublons };
}

/** Entier aléatoire uniforme dans [0, n[ (générateur cryptographique, sans biais). */
function aleatoire(n: number) {
  const limite = Math.floor(0x100000000 / n) * n;
  const t = new Uint32Array(1);
  do crypto.getRandomValues(t); while (t[0] >= limite);
  return t[0] % n;
}

function charger(): Etat {
  try { return { ...VIDE, ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch { return VIDE; }
}

export default function AdminTirage() {
  const [etat, setEtat] = useState<Etat>(charger);
  const [lot, setLot] = useState<LotId>('creation');
  const [tourne, setTourne] = useState(false);
  const [annonce, setAnnonce] = useState<{ nom: string; rang: number } | null>(null);
  const [direct, setDirect] = useState(false);
  const confettis = useRef<HTMLCanvasElement>(null);
  const ruban = useRef<HTMLDivElement>(null);
  const position = useRef(0); // index (décimal) du nom au centre
  const [bande, setBande] = useState<string[]>([]);
  const [boom, setBoom] = useState(false);
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => { localStorage.setItem(CLE, JSON.stringify(etat)); }, [etat]);

  const infoLot = LOTS.find((l) => l.id === lot)!;
  const { entrees, doublons } = useMemo(() => lire(etat.listes[lot]), [etat.listes, lot]);
  const resultats = etat.resultats[lot];
  const restants = useMemo(() => entrees.filter((e) => !resultats.includes(e.nom)), [entrees, resultats]);
  const fige = resultats.length > 0;
  const chances = restants.reduce((s, e) => s + e.poids, 0);

  const autre: LotId = lot === 'creation' ? 'refonte' : 'creation';
  const doubleGain = !!resultats[0] && !!etat.resultats[autre][0]
    && normaliser(resultats[0]) === normaliser(etat.resultats[autre][0]);

  const decalage = (p: number) => `translateY(${(2 - p) * H}px)`;
  const placer = (p: number) => { position.current = p; if (ruban.current) ruban.current.style.transform = decalage(p); };

  // au repos, les noms en jeu sont affichés ; après un tirage, le défilé reste sur le nom tiré
  useEffect(() => {
    if (tourne || annonce) return;
    const noms = restants.map((e) => e.nom);
    position.current = noms.length > 2 ? 2 : 0;
    setBande(noms);
  }, [restants, tourne, annonce]);

  function son(freq: number, duree: number, volume = 0.08) {
    const a = audio.current; if (!a) return;
    const o = a.createOscillator(), v = a.createGain();
    o.frequency.value = freq; o.connect(v); v.connect(a.destination);
    v.gain.setValueAtTime(volume, a.currentTime);
    v.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + duree);
    o.start(); o.stop(a.currentTime + duree);
  }

  function feter() {
    [523, 659, 784, 1047].forEach((f, i) => window.setTimeout(() => son(f, 0.5, 0.1), i * 110));
    son(70, 0.8, 0.35); // le « boom »
    const c = confettis.current; if (!c || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    c.width = window.innerWidth; c.height = window.innerHeight;
    const g = c.getContext('2d')!;
    const ps = Array.from({ length: 220 }, () => ({
      x: c.width / 2 + (Math.random() - 0.5) * 120, y: c.height * 0.55,
      vx: (Math.random() - 0.5) * 17, vy: -Math.random() * 19 - 5, r: Math.random() * 6.3,
      s: 8 + Math.random() * 9, col: PALETTE[Math.floor(Math.random() * PALETTE.length)],
    }));
    const t0 = performance.now();
    const pas = (t: number) => {
      g.clearRect(0, 0, c.width, c.height);
      if (t - t0 > 4000) return;
      for (const p of ps) {
        p.vy += 0.34; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.r += 0.18;
        g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.col; g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); g.restore();
      }
      requestAnimationFrame(pas);
    };
    requestAnimationFrame(pas);
  }

  function lancer() {
    if (tourne || restants.length === 0 || resultats.length >= RANGS.length) return;
    audio.current ??= new AudioContext();
    setAnnonce(null);
    setBoom(false);
    setTourne(true);
    const liste = restants;
    const total = liste.reduce((s, e) => s + e.poids, 0);

    // le sort désigne un ticket : le résultat est fixé par ce seul tirage
    let ticket = aleatoire(total), index = 0;
    while (ticket >= liste[index].poids) { ticket -= liste[index].poids; index++; }

    // défilé : des noms en désordre, puis le nom tiré à l'arrivée
    const fin = 90;
    const suite: string[] = [];
    for (let i = 0; i < fin + 3; i++) {
      let n = liste[aleatoire(liste.length)].nom;
      for (let k = 0; k < 8 && n === suite[i - 1]; k++) n = liste[aleatoire(liste.length)].nom;
      suite.push(n);
    }
    suite[fin] = liste[index].nom;
    setBande(suite);
    placer(2);

    const t0 = performance.now(), duree = 11000;
    let dernier = 2;
    const pas = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - t0) / duree));
      placer(2 + (fin - 2) * (1 - Math.pow(1 - k, 4)));
      const cran = Math.round(position.current);
      if (cran !== dernier) { dernier = cran; son(500 + 500 * k, 0.05, 0.05 + 0.05 * k); }
      if (k < 1) { requestAnimationFrame(pas); return; }
      // un temps de silence avant l'annonce
      window.setTimeout(() => {
        const nom = liste[index].nom, rang = resultats.length;
        const heure = new Date().toLocaleString('fr-FR');
        setEtat((e) => ({
          ...e,
          resultats: { ...e.resultats, [lot]: [...e.resultats[lot], nom] },
          journal: [...e.journal, `${heure} · ${infoLot.nom} · ${RANGS[rang]} : ${nom} (${liste.length} participants, ${total} chances)`],
        }));
        setAnnonce({ nom, rang });
        setBoom(true);
        setTourne(false);
        feter();
      }, 1200);
    };
    requestAnimationFrame(pas);
  }

  function reinitialiser() {
    if (!window.confirm(`Effacer les tirages du lot ${infoLot.nom} ? Cette action est consignée au journal.`)) return;
    setEtat((e) => ({
      ...e,
      resultats: { ...e.resultats, [lot]: [] },
      journal: [...e.journal, `${new Date().toLocaleString('fr-FR')} · ${infoLot.nom} · tirages effacés (${e.resultats[lot].join(', ') || 'aucun'})`],
    }));
    setAnnonce(null);
  }

  // article 6 : même personne tirée pour les deux lots → elle choisit, on retire pour l'autre
  function cederCeLot() {
    const nom = resultats[0];
    if (!window.confirm(`${nom} a choisi l'autre lot ? Ce lot sera retiré au sort à nouveau, sans cette personne.`)) return;
    const cle = normaliser(nom);
    setEtat((e) => ({
      listes: { ...e.listes, [lot]: e.listes[lot].split('\n').filter((l) => normaliser(l.replace(/\s[x×]\s?2\s*$/i, '')) !== cle).join('\n') },
      resultats: { ...e.resultats, [lot]: [] },
      journal: [...e.journal, `${new Date().toLocaleString('fr-FR')} · ${infoLot.nom} · ${nom} a choisi l'autre lot, nouveau tirage (article 6)`],
    }));
    setAnnonce(null);
  }

  function copier() {
    const texte = [
      'Résultats du jeu concours « Gagnez votre site web »',
      ...LOTS.flatMap((l) => ['', `Lot ${l.nom}`, ...(etat.resultats[l.id].length ? etat.resultats[l.id].map((n, i) => `${RANGS[i]} : ${n}`) : ['pas encore tiré'])]),
      '', 'Journal', ...etat.journal,
    ].join('\n');
    navigator.clipboard.writeText(texte).then(() => toast.success('Résultats copiés'));
  }

  const onglets = (
    <div className="flex justify-center gap-2">
      {LOTS.map((l) => (
        <button key={l.id} disabled={tourne} onClick={() => { setLot(l.id); setAnnonce(null); setBoom(false); }}
          className="px-5 py-2 rounded-full text-sm font-bold border transition-all disabled:opacity-50"
          style={lot === l.id ? { background: l.couleur, borderColor: l.couleur, color: '#0A0A0F' } : { borderColor: 'rgba(128,128,140,0.35)', color: '#6B6B76' }}>
          Lot {l.nom}
        </button>
      ))}
    </div>
  );

  const defile = (
    <div className="relative mx-auto w-full max-w-xl overflow-hidden rounded-3xl bg-white border border-black/10 shadow-[0_20px_60px_-25px_rgba(0,0,0,0.35)]"
      style={{ height: H * 5 }} aria-label={`Défilé des noms, lot ${infoLot.nom}, ${restants.length} participants`}>
      <div className="absolute inset-x-3 rounded-2xl border-[3px]" style={{ top: H * 2, height: H, borderColor: infoLot.couleur, background: infoLot.couleur + '14' }} />
      <div ref={ruban} className="relative" style={{ transform: decalage(position.current) }}>
        {bande.map((n, i) => (
          <div key={i} className="flex items-center justify-center px-6 text-2xl sm:text-3xl font-black text-[#16161B]" style={{ height: H }}>
            <span className="truncate">{n}</span>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-white to-transparent" style={{ height: H * 1.6 }} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-white to-transparent" style={{ height: H * 1.6 }} />
      {restants.length === 0 && <p className="absolute inset-0 flex items-center justify-center bg-white text-sm text-black/50">Ajoute les participants</p>}
    </div>
  );

  const explosion = boom && annonce && (
    <button type="button" onClick={() => setBoom(false)} className="fixed inset-0 z-[110] flex items-center justify-center bg-white/95 p-6 animate-in fade-in zoom-in-50 duration-500">
      <span className="block max-w-full text-center">
        <span className="block text-6xl">🎉</span>
        <span className="mt-3 block text-sm font-black uppercase tracking-[0.25em]" style={{ color: infoLot.couleur }}>{RANGS[annonce.rang]} · Lot {infoLot.nom}</span>
        <span className="mt-4 block break-words text-4xl sm:text-7xl font-black text-[#16161B]">{annonce.nom}</span>
        <span className="mt-8 block text-xs text-black/40">Touche l'écran pour continuer</span>
      </span>
    </button>
  );

  const bouton = (
    <div className="text-center">
      <button onClick={lancer} disabled={tourne || restants.length === 0 || resultats.length >= RANGS.length}
        className="px-10 py-4 rounded-full font-black text-base bg-brand-teal text-[#0A0A0F] hover:scale-105 active:scale-95 transition-transform disabled:opacity-40 disabled:hover:scale-100">
        {tourne ? 'Tirage en cours…' : resultats.length >= RANGS.length ? 'Tirage terminé' : `Tirer le ${RANGS[resultats.length].toLowerCase()}`}
      </button>
      <p className="mt-2 text-xs text-gray-500">{restants.length} participants · {chances} chances en jeu</p>
    </div>
  );

  const podium = (
    <div aria-live="polite" className="space-y-2">
      {annonce && (
        <div className="rounded-2xl p-5 text-center border" style={{ borderColor: infoLot.couleur, background: infoLot.couleur + '1A' }}>
          <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: infoLot.couleur }}>{RANGS[annonce.rang]} · Lot {infoLot.nom}</p>
          <p className="mt-1 text-3xl sm:text-4xl font-black text-brand-teal break-words">{annonce.nom}</p>
        </div>
      )}
      {resultats.map((n, i) => (
        <div key={n} className="flex items-center gap-3 rounded-xl border border-black/10 bg-white px-4 py-2.5">
          <Trophy size={15} style={{ color: i === 0 ? '#FFD34D' : '#B8B8C2' }} />
          <span className="text-xs text-gray-500 w-24 shrink-0">{RANGS[i]}</span>
          <span className="text-[#16161B] font-semibold truncate">{n}</span>
        </div>
      ))}
      {doubleGain && (
        <div className="rounded-xl border border-brand-orange/40 bg-brand-orange/10 p-4 text-sm text-gray-500">
          <p className="flex gap-2"><AlertTriangle size={16} className="text-brand-orange shrink-0 mt-0.5" />
            Cette personne a gagné les deux lots. Elle en choisit un (article 6).</p>
          <button onClick={cederCeLot} className="mt-3 px-4 py-2 rounded-full bg-brand-orange text-black text-xs font-bold">
            Elle garde l'autre : retirer au sort ce lot
          </button>
        </div>
      )}
    </div>
  );

  const toile = <canvas ref={confettis} className="pointer-events-none fixed inset-0 z-[120]" aria-hidden />;

  if (direct) {
    return (
      <div className="fixed inset-0 z-[100] overflow-y-auto bg-[#FAFAFC]">
        {toile}
        {explosion}
        <div className="min-h-full flex flex-col justify-center gap-5 p-4 max-w-2xl mx-auto">
          <button onClick={() => setDirect(false)} disabled={tourne} className="absolute top-3 right-3 p-2 text-black/30 hover:text-black" aria-label="Quitter le mode direct">
            <Minimize2 size={20} />
          </button>
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-teal">Graphique & Motion</p>
            <h1 className="text-2xl sm:text-3xl font-black text-[#16161B]">Tirage au sort : gagnez votre site web</h1>
          </div>
          {onglets}
          {defile}
          {bouton}
          {podium}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      {toile}
      {explosion}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-black text-white">Tirage au sort</h1>
        <div className="flex gap-2">
          <button onClick={copier} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 text-white/80 text-sm font-semibold hover:bg-white/5"><Copy size={14} /> Copier les résultats</button>
          <button onClick={() => setDirect(true)} disabled={tourne} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-teal text-black text-sm font-bold"><Maximize2 size={14} /> Mode direct</button>
        </div>
      </div>
      {onglets}
      <div className="grid lg:grid-cols-[360px_1fr] gap-6">
        <div className="space-y-3">
          <label htmlFor="liste" className="flex items-center gap-2 text-sm font-bold text-white">
            Participants du lot {infoLot.nom} {fige && <Lock size={13} className="text-brand-orange" />}
          </label>
          <textarea id="liste" rows={16} readOnly={fige || tourne} value={etat.listes[lot]}
            onChange={(e) => setEtat((s) => ({ ...s, listes: { ...s.listes, [lot]: e.target.value } }))}
            placeholder={'Un participant par ligne\n@awa_boutique (Instagram)\n@moussa (TikTok)\n@fatou x2   ← a partagé en story'}
            className="w-full rounded-2xl bg-white/[0.03] border border-white/10 p-4 text-sm text-white font-mono focus:outline-none focus:border-brand-teal read-only:opacity-60" />
          <p className="text-xs text-white/50">
            {entrees.length} participants{doublons > 0 && ` · ${doublons} doublon(s) ignoré(s)`}
            {fige && ' · liste figée depuis le premier tirage'}
          </p>
          {fige && (
            <button onClick={reinitialiser} disabled={tourne} className="inline-flex items-center gap-2 text-xs text-white/40 hover:text-red-400"><RotateCcw size={12} /> Recommencer ce lot</button>
          )}
        </div>
        <div className="space-y-5">
          {defile}
          {bouton}
          {podium}
        </div>
      </div>
      {etat.journal.length > 0 && (
        <details className="rounded-2xl border border-white/10 p-4 text-xs text-white/60">
          <summary className="cursor-pointer font-bold text-white/80">Journal ({etat.journal.length})</summary>
          <ul className="mt-3 space-y-1 font-mono">{etat.journal.map((l, i) => <li key={i}>{l}</li>)}</ul>
        </details>
      )}
    </div>
  );
}
