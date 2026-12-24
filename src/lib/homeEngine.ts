/* Moteur d'animation de l'accueil : diaporama d'ouverture, panneaux de projets
   pilotés par le défilement, bandes de logos. Rend une fonction d'arrêt. */
import { bars, calm as reduit, clearBars } from './bars';

export interface Diapo { nom: string; lignes: string[]; texte: string; sombre?: boolean }
export const DIAPOS: Diapo[] = [
  { nom: 'Sites web', lignes: ['Un site web', 'qui inspire', 'confiance.'], texte: 'Vitrine, boutique en ligne ou application : vos clients vous trouvent, vous comprennent et vous contactent.' },
  { nom: 'Identité visuelle', lignes: ['Une marque', 'que l’on', 'reconnaît.'], texte: 'Logo, couleurs, charte graphique : une image claire et la même partout.', sombre: true },
  { nom: 'Supports imprimés', lignes: ['Des supports', 'à votre', 'niveau.'], texte: 'Brochures, cartes, affiches, signalétique : conçus, imprimés et livrés.', sombre: true },
  { nom: 'Campagnes et événements', lignes: ['Une même', 'image, sur tous', 'les supports.'], texte: 'Du logo au site, de l’affiche aux réseaux sociaux, avec un seul interlocuteur.' },
];
export const titreHtml = (d: Diapo) => d.lignes.map((l) => `<span class="w"><span>${l}</span></span>`).join(' ');

const E = 'cubic-bezier(.76,0,.18,1)';
const OUT = 'cubic-bezier(.16,1,.3,1)';
const DUREE = 6000;
const borne = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

export function demarrer(root: HTMLElement) {
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const $$ = (s: string) => [...root.querySelectorAll<HTMLElement>(s)];
  const calm = reduit();
  const hero = $('#hero'), hb = $('#hb'), mot = $('#word'), sous = $('#sub');
  const slides = $$('.slide'), tabs = $$('#tabs .t');
  const work = $('#work'), pans = $$('.pan'), compteur = $('#g');
  const logos = $('#logos'), r1 = $('#r1'), r2 = $('#r2'), moi = $('#moi'), ph = $('#ph');
  let cur = 0, t0 = performance.now(), occupe = false, arret = calm, vivant = true, raf = 0;

  async function go(n: number) {
    if (occupe || n === cur) return;
    occupe = true;
    hb.style.setProperty('--c', slides[n].style.getPropertyValue('--c'));
    if (!calm) {
      mot.querySelectorAll('.w span').forEach((x, i) => x.animate([{ transform: 'none' }, { transform: 'translateY(-115%)' }], { duration: 420, delay: i * 50, easing: E, fill: 'forwards' }));
      sous.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' });
    }
    setTimeout(() => hero.classList.toggle('dark', !!DIAPOS[n].sombre), calm ? 0 : 330);
    await bars(hb, 102, 0);
    if (!vivant) return;
    slides[cur].classList.remove('on');
    slides[n].classList.add('on');
    cur = n;
    clearBars(hb);
    sous.getAnimations().forEach((a) => a.cancel());
    mot.innerHTML = titreHtml(DIAPOS[n]);
    sous.textContent = DIAPOS[n].texte;
    if (!calm) {
      mot.querySelectorAll('.w span').forEach((x, i) => x.animate([{ transform: 'translateY(115%)' }, { transform: 'none' }], { duration: 950, delay: i * 90, easing: OUT, fill: 'backwards' }));
      sous.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, delay: 300, fill: 'backwards' });
    }
    t0 = performance.now(); occupe = false;
  }

  const stop = new AbortController();
  const ecoute = { signal: stop.signal };
  // Dès que le visiteur choisit lui-même (flèches, onglets, doigt, clavier), le défilement automatique s'arrête.
  const choisir = (n: number) => { arret = true; go((n + DIAPOS.length) % DIAPOS.length); };
  tabs.forEach((b, i) => b.addEventListener('click', () => choisir(i), ecoute));
  $$('#tabs [data-pas]').forEach((b) => b.addEventListener('click', () => choisir(cur + Number(b.dataset.pas)), ecoute));
  hero.addEventListener('focusin', (e) => { if ((e.target as Element).matches(':focus-visible')) arret = true; }, ecoute);
  let x0 = 0, y0 = 0;
  hero.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { ...ecoute, passive: true });
  hero.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) choisir(cur + (dx < 0 ? 1 : -1));
  }, { ...ecoute, passive: true });

  pans.forEach((p, i) => { p.style.zIndex = String(i); });
  function image(now: number) {
    if (!vivant) return;
    const h = innerHeight, p = arret ? 1 : (now - t0) / DUREE;
    tabs.forEach((b, i) => b.style.setProperty('--p', String(i < cur ? 1 : i === cur ? borne(occupe ? 1 : p) : 0)));
    if (!arret && !occupe && p >= 1 && !document.hidden) { if (scrollY < h * 0.8) go((cur + 1) % DIAPOS.length); else t0 = now; }

    const r = work.getBoundingClientRect();
    if (r.top < h && r.bottom > 0) {
      const q = borne(-r.top / (r.height - h)) * (pans.length - 1) * 1.08;
      pans.forEach((e, i) => {
        const a = i ? borne((q - (i - 1) - 0.25) / 0.75) : 1, z = borne((q - i - 0.25) / 0.75), y = (1 - a) * 125;
        e.style.clipPath = a >= 1 ? 'none' : `polygon(0 ${y}%,100% ${y - 25}%,100% 100%,0 100%)`;
        e.style.visibility = a <= 0 || z >= 1 ? 'hidden' : 'visible';
        if (!calm) {
          (e.lastElementChild as HTMLElement).style.transform = `translateY(${(1 - a) * 22 - z * 12}%)`;
          (e.firstElementChild as HTMLElement).style.transform = `translateY(${z * -60}px)`;
        }
      });
      compteur.textContent = `${Math.min(pans.length, Math.round(q) + 1)} / ${pans.length}`;
    }
    if (!calm) {
      const l = logos.getBoundingClientRect(), k = (h - l.top) / (h + l.height);
      if (k > -0.1 && k < 1.1) { r1.style.transform = `translateX(${-4 - k * 28}vw)`; r2.style.transform = `translateX(${-60 + k * 28}vw)`; }
      const m = moi.getBoundingClientRect();
      if (m.top < h && m.bottom > 0) ph.style.transform = `translateY(${-10 * borne((h - m.top) / (h + m.height))}%)`;
    }
    raf = requestAnimationFrame(image);
  }
  raf = requestAnimationFrame(image);

  return () => { vivant = false; cancelAnimationFrame(raf); stop.abort(); };
}
