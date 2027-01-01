/* Transition entre les pages (rideau de barres) et sortie de l'écran de chargement.
   Un seul écouteur : tous les liens internes du site public en profitent. */
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Bars from './Bars';
import { bars, calm, clearBars } from '@/lib/bars';

const HORS = /^\/(admin|checkout|paiement|gm-studio|oauth)/;
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Attend que la page demandée soit vraiment affichée (3 s au plus). */
async function pagePrete() {
  await pause(30);
  for (let i = 0; i < 60 && document.querySelector('[data-chargement]'); i++) await pause(50);
}

export function allerA(hash: string) {
  const cible = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
  window.scrollTo(0, cible ? cible.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(cible).scrollMarginTop) || 0) : 0);
}

export default function Transitions() {
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Écran de chargement (index.html) : il s'efface quand la première page est prête.
  useEffect(() => {
    const s = document.getElementById('gm-splash');
    if (!s) return;
    if (HORS.test(location.pathname)) { s.remove(); return; }
    (async () => {
      await pagePrete();
      if (location.hash) allerA(location.hash);
      s.classList.add('fin');
      await bars(s, 0, -102, 620, 45);
      s.remove();
    })();
  }, []);

  useEffect(() => {
    let occupe = false;
    const clic = async (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.('a');
      if (!a || a.target === '_blank' || a.hasAttribute('download') || a.origin !== location.origin) return;
      if (HORS.test(a.pathname) || HORS.test(location.pathname) || /\.\w{2,5}$/.test(a.pathname)) return;
      e.preventDefault();
      if (occupe) return;
      if (a.pathname === location.pathname && a.hash && a.closest('#page')) {
        history.replaceState(history.state, '', a.hash);
        document.getElementById(decodeURIComponent(a.hash.slice(1)))?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' });
        return;
      }
      const vers = a.pathname + a.search + a.hash;
      const meme = a.pathname === location.pathname;
      const menu = a.closest('#mm');
      occupe = true;
      try {
        if (!menu) await bars(ref.current!, 102, 0, 480, 40);
        if (!meme || a.hash !== location.hash) navigate(vers);
        await pagePrete();
        allerA(a.hash);
        window.dispatchEvent(new CustomEvent('gm:arrivee', { detail: a.hash }));
        if (!menu) { await bars(ref.current!, 0, -102, 580, 40); clearBars(ref.current!); }
      } finally { occupe = false; }
    };
    document.addEventListener('click', clic, true);
    return () => document.removeEventListener('click', clic, true);
  }, [navigate]);

  return <div className="gm"><Bars ref={ref} id="wipe" color="#06A0A2" /></div>;
}
