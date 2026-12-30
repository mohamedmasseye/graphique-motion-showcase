import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon, { type IconName } from './Icon';
import { POLES_SITE, WA_DEVIS, img } from '@/data/site';

const LIENS = [
  { nom: 'Réalisations', to: '/portfolio' },
  { nom: 'Nos pôles', to: '/services' },
  { nom: 'Solutions', to: '/solutions' },
  { nom: 'Vos besoins', to: '/#besoin' },
  { nom: "L'agence", to: '/a-propos' },
  { nom: 'Contact', to: '/contact' },
];
const TUILES: [string, string, IconName][] = [
  ['Réalisations', '/portfolio', 'grid'], ['Besoins', '/#besoin', 'compass'],
  ['Solutions', '/solutions', 'bag'], ['Contact', '/contact', 'phone'],
  ["L'agence", '/a-propos', 'user'], ['Accueil', '/', 'home'],
];
const PETITES: [string, string, IconName][] = [
  ['Boutique', '/boutique', 'bag'], ['Blog', '/blog', 'news'], ['Concours', '/concours', 'gift'],
];
const actif = (to: string, p: string) => (to === '/' ? p === '/' : !to.includes('#') && (p === to || p.startsWith(to + '/')));
const n = (i: number) => ({ '--n': i } as React.CSSProperties);

export default function SiteHeader() {
  const { pathname } = useLocation();
  const [ouvert, setOuvert] = useState(false);
  const [petit, setPetit] = useState(false);
  const [survol, setSurvol] = useState<number | null>(null);
  const [repere, setRepere] = useState({ x: 0, w: 0 });
  const nav = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  const courant = LIENS.findIndex((l) => actif(l.to, pathname));
  const cible = survol ?? courant;

  const mesurer = useCallback(() => {
    const a = nav.current?.querySelectorAll<HTMLElement>('[data-lien]')[cible];
    if (!a || !nav.current) return;
    const r = a.getBoundingClientRect();
    setRepere({ x: r.left - nav.current.getBoundingClientRect().left, w: r.width });
  }, [cible]);
  useLayoutEffect(mesurer, [mesurer]);
  useEffect(() => {
    document.fonts?.ready.then(mesurer);
    window.addEventListener('resize', mesurer);
    return () => window.removeEventListener('resize', mesurer);
  }, [mesurer]);

  useEffect(() => {
    const f = () => setPetit(window.scrollY > 80);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  const basculer = useCallback((o: boolean) => {
    const c = burger.current?.getBoundingClientRect();
    if (c?.width) {
      menu.current!.style.setProperty('--cx', `${c.left + c.width / 2}px`);
      menu.current!.style.setProperty('--cy', `${c.top + c.height / 2}px`);
    }
    if (o) menu.current!.scrollTop = 0;
    setOuvert(o);
  }, []);

  // Menu ouvert : page figée, Échap pour fermer ; il se referme quand la page demandée est prête.
  useEffect(() => {
    const reste = document.querySelectorAll<HTMLElement>('[data-page]');
    reste.forEach((e) => { e.inert = ouvert; });
    document.body.style.overflow = ouvert ? 'hidden' : '';
    if (!ouvert) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { basculer(false); burger.current?.focus(); } };
    const fin = () => basculer(false);
    const large = window.matchMedia('(min-width:1181px)');
    window.addEventListener('keydown', esc);
    window.addEventListener('gm:arrivee', fin);
    large.addEventListener('change', fin);
    return () => {
      window.removeEventListener('keydown', esc);
      window.removeEventListener('gm:arrivee', fin);
      large.removeEventListener('change', fin);
      document.body.style.overflow = '';
      reste.forEach((e) => { e.inert = false; });
    };
  }, [ouvert, basculer]);

  const pointe = (i: number) => ({ onPointerEnter: () => setSurvol(i), onFocus: () => setSurvol(i) });

  return (
    <>
      <header className={`hd0${petit ? ' min' : ''}`}>
        <Link className="logo" to="/" aria-label="Graphique & Motion, accueil">
          <span><img src={img('logo')} alt="Graphique & Motion" width={121} height={62} /></span>
        </Link>
        <div className="cap">
          <nav ref={nav} aria-label="Menu principal" onPointerLeave={() => setSurvol(null)} onBlur={() => setSurvol(null)}>
            <span className="ind" style={{ width: repere.w, transform: `translateX(${repere.x}px)`, opacity: cible < 0 ? 0 : 1 }} />
            {LIENS.map((l, i) => {
              const props = { 'data-lien': '', className: cible === i ? 'hot' : undefined, 'aria-current': courant === i ? ('page' as const) : undefined };
              if (l.to !== '/services') return <Link key={l.to} to={l.to} {...props} {...pointe(i)}>{l.nom}</Link>;
              return (
                <div key={l.to} className="sub" {...pointe(i)}>
                  <Link to={l.to} {...props}>{l.nom}<Icon n="down" /></Link>
                  <div className="meg"><div>
                    {POLES_SITE.map((p) => (
                      <Link key={p.id} to={`/services#${p.id}`}><i><Icon n={p.icon} /></i><span>{p.titre}<small>{p.bref}</small></span></Link>
                    ))}
                  </div></div>
                </div>
              );
            })}
          </nav>
          <a className="btn" href={WA_DEVIS} target="_blank" rel="noopener">Demander un devis</a>
          <button ref={burger} id="burger" type="button" aria-expanded={ouvert} aria-controls="mm"
            aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => basculer(!ouvert)}><i /><i /><i /></button>
        </div>
      </header>

      <div id="mm" ref={menu} className={ouvert ? 'o' : ''} aria-label="Menu" role="navigation">
        <Link className="tu neuf" to="/portfolio#sup" style={n(0)}>
          <img src={img('sup_tel')} alt="" /><em><small>Nouveau projet</small>GT Sup Academy</em><Icon n="go" />
        </Link>
        <p style={n(1)}>Nos pôles</p>
        <div className="g3">
          {POLES_SITE.map((p, i) => (
            <Link key={p.id} className="tu v" to={`/services#${p.id}`} style={n(2 + i)}><span><Icon n={p.icon} /></span>{p.court}</Link>
          ))}
        </div>
        <p style={n(8)}>L'agence</p>
        <div className="g2">
          {TUILES.map(([t, to, ic], i) => (
            <Link key={to} className={`tu${actif(to, pathname) ? ' on' : ''}`} to={to} style={n(9 + i)}><span><Icon n={ic} /></span>{t}</Link>
          ))}
        </div>
        <div className="g4">
          {PETITES.map(([t, to, ic], i) => (
            <Link key={to} className={`tu v${actif(to, pathname) ? ' on' : ''}`} to={to} style={n(15 + i)}><span><Icon n={ic} /></span>{t}</Link>
          ))}
        </div>
        <a className="tu une" href={WA_DEVIS} target="_blank" rel="noopener" style={n(18)}>Demander un devis</a>
      </div>
    </>
  );
}
