/* Entrées en mouvement, communes à toutes les pages : titres mot par mot, cartes l'une après l'autre,
   images dévoilées en biais comme les barres du logo. Sans JavaScript ou en mouvement réduit, tout reste visible. */
import { calm } from './bars';

const OUT = 'cubic-bezier(.16,1,.3,1)';
const CARTES = '.tf-g3>article,.tf-g4>article,.pl>li,.gal>*,.val>li,.pol6>li,.arts>li,.sol-etapes>div,.tf-mois>div,.gag>article,.som>li';
/** Textes, listes et formulaires : une montée à peine visible. */
const TEXTES = '.lire>*,.corps>*,.pts.gr>li,.inf>div,.frm>div,.faq details,.lst>li,.tf-pwa,.tf-dev,.tf-intro,.pile li>*,.mur>*,.act,.reg section';
const IMAGES = '.pole .im,#moi .im,.vu';

function mots(h: HTMLElement) {
  if (h.childElementCount || !h.textContent) return;
  const liste = h.textContent.split(' ');
  h.textContent = '';
  liste.forEach((m, i) => {
    const a = document.createElement('span'), b = document.createElement('span');
    a.className = 'mt'; b.textContent = m; b.style.setProperty('--i', String(i));
    a.append(b); h.append(a, i < liste.length - 1 ? ' ' : '');
  });
}

export function apparitions(page: HTMLElement) {
  const doux = calm(), vus = new WeakSet<Element>();
  const blocs = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    if (!doux && e.target.tagName === 'H2') mots(e.target as HTMLElement);
    e.target.classList.add('seen'); blocs.unobserve(e.target);
  }), { threshold: 0.12 });
  const cartes = new IntersectionObserver((es) => es.filter((e) => e.isIntersecting).forEach((e, k) => {
    cartes.unobserve(e.target);
    if (e.target.matches(IMAGES)) {
      e.target.animate([{ clipPath: 'polygon(0 100%,100% 112%,100% 112%,0 100%)' }, {}], { duration: 1100, easing: 'cubic-bezier(.76,0,.18,1)' });
      e.target.querySelector(':scope>img')?.animate([{ scale: '1.12' }, { scale: '1' }], { duration: 1700, easing: OUT });
    } else e.target.animate([{ opacity: 0, translate: `0 ${e.target.matches(TEXTES) ? 16 : 34}px` }, { opacity: 1, translate: '0 0' }], { duration: 900, delay: Math.min(k, 6) * 70, easing: OUT, fill: 'backwards' });
  }));
  const voir = () => {
    document.querySelectorAll('.gm .up:not(.seen), .gm .st:not(.seen), .gm .big:not(.seen)').forEach((e) => blocs.observe(e));
    if (!doux) page.querySelectorAll(`${CARTES},${TEXTES},${IMAGES}`).forEach((e) => { if (!vus.has(e)) { vus.add(e); cartes.observe(e); } });
  };
  voir();
  const mo = new MutationObserver(voir); // pages chargées à la demande
  mo.observe(page, { childList: true, subtree: true });
  return () => { blocs.disconnect(); cartes.disconnect(); mo.disconnect(); };
}
