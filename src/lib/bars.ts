/* Rideau de la marque : les cinq barres inclinées du logo. */
const E = 'cubic-bezier(.76,0,.18,1)';
export const calm = () => window.matchMedia('(prefers-reduced-motion:reduce)').matches;

export function bars(el: Element, from: number, to: number, dur = 560, gap = 55) {
  const c = calm();
  return Promise.all(
    [...el.querySelectorAll('i')].map((b, i) =>
      b.animate([{ transform: `translateY(${from}%)` }, { transform: `translateY(${to}%)` }], {
        duration: c ? 0 : dur, delay: c ? 0 : i * gap, easing: E, fill: 'both',
      }).finished.catch(() => undefined)),
  );
}
export const clearBars = (el: Element) =>
  el.querySelectorAll('i').forEach((b) => b.getAnimations().forEach((a) => a.cancel()));
