import { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { Download, Share2, Check, Instagram } from 'lucide-react';
import { CONCOURS, getPhase, useNow } from '@/data/concours';

const AFFICHE = '/concours/affiche-jeu-concours.jpg';
const EASE = [0.22, 1, 0.36, 1] as const;

/* Confettis décoratifs autour de l'affiche (positions fixes, mouvement doux en boucle). */
const CONFETTIS = [
  { x: '-6%', y: '8%', c: '#00B2AA', s: 14, r: 20, d: 0 },
  { x: '104%', y: '14%', c: '#F5821F', s: 12, r: -30, d: 0.6 },
  { x: '-9%', y: '46%', c: '#FFD34D', s: 9, r: 45, d: 1.2 },
  { x: '107%', y: '52%', c: '#378ADD', s: 13, r: 10, d: 0.3 },
  { x: '-4%', y: '84%', c: '#F5821F', s: 11, r: -15, d: 0.9 },
  { x: '102%', y: '88%', c: '#00B2AA', s: 10, r: 60, d: 1.5 },
  { x: '30%', y: '-4%', c: '#FF5C8A', s: 8, r: 30, d: 0.4 },
  { x: '72%', y: '103%', c: '#14D1C6', s: 9, r: -40, d: 1.1 },
];

/** L'affiche officielle du jeu concours, en carte 3D animée, avec téléchargement et partage. */
export default function ConcoursAffiche() {
  const reduce = useReducedMotion();
  const phase = getPhase(useNow(60000));
  const ref = useRef<HTMLDivElement>(null);
  const [copie, setCopie] = useState(false);

  // Inclinaison 3D qui suit la souris
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 140, damping: 16 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 140, damping: 16 });
  const glareX = useTransform(mx, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(my, [-0.5, 0.5], ['0%', '100%']);
  const glare = useTransform([glareX, glareY], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(23,22,27,0.55), transparent 55%)`);

  function onMove(e: React.PointerEvent) {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return;
    const b = ref.current.getBoundingClientRect();
    mx.set((e.clientX - b.left) / b.width - 0.5);
    my.set((e.clientY - b.top) / b.height - 0.5);
  }
  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  async function partager() {
    const url = `https://graphiquemotion.com${CONCOURS.path}`;
    const data = { title: 'Jeu concours : gagnez votre site web', text: 'Graphique & Motion offre deux sites web à deux entrepreneurs.', url };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopie(true);
      window.setTimeout(() => setCopie(false), 2200);
    } catch {
      /* partage annulé */
    }
  }

  return (
    <section className="relative py-20 md:py-28 bg-white overflow-hidden">
      <div className="pointer-events-none absolute top-1/2 left-[62%] -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] rounded-full bg-brand-teal/[0.09] blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-[20%] w-[380px] h-[380px] rounded-full bg-brand-orange/[0.07] blur-[120px]" />

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-[1fr_1.05fr] gap-14 lg:gap-16 items-center max-w-6xl mx-auto">
          {/* Texte */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: EASE }}
            className="order-2 lg:order-1 text-center lg:text-left"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] mb-4 text-[#A9540A]">L’affiche officielle</p>
            <h2 className="font-syne text-3xl sm:text-4xl md:text-5xl font-black text-[#17161B] tracking-tight leading-[1.05]">
              Faites-la{' '}
              <span style={{ background: 'linear-gradient(90deg, #00B2AA, #378ADD)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                tourner.
              </span>
            </h2>
            <p className="mt-5 text-[#55545C] text-base sm:text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
              Vous connaissez un entrepreneur qui a besoin d’un site, ou dont le site mérite mieux ? Envoyez-lui l’affiche : tout ce qu’il faut savoir pour participer y est.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center lg:items-start xl:items-center justify-center lg:justify-start gap-3">
              <motion.a
                href={AFFICHE}
                download="jeu-concours-graphique-motion.jpg"
                className="group inline-flex items-center gap-2.5 whitespace-nowrap bg-brand-teal text-black font-bold py-3.5 px-7 rounded-full text-sm"
                whileHover={reduce ? undefined : { scale: 1.04, boxShadow: '0 0 32px rgba(0,178,170,0.45)' }}
                whileTap={{ scale: 0.97 }}
              >
                <Download size={16} className="group-hover:translate-y-0.5 transition-transform" />
                Télécharger l’affiche
              </motion.a>
              <button
                type="button"
                onClick={partager}
                className="inline-flex items-center gap-2 whitespace-nowrap bg-[#17161B]/5 border border-[#17161B]/15 text-[#17161B] font-semibold py-3.5 px-6 rounded-full text-sm hover:bg-[#17161B]/10 hover:border-[#17161B]/30 transition-all"
              >
                {copie ? <Check size={15} className="text-[#007A75]" /> : <Share2 size={15} />}
                {copie ? 'Lien copié' : 'Partager le concours'}
              </button>
            </div>

            {phase === 'ouvert' && (
              <a
                href={CONCOURS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block text-sm text-[#55545C] hover:text-[#17161B] transition-colors"
              >
                <Instagram size={15} className="inline -mt-0.5 mr-2" />Participer sur Instagram ou TikTok @graphiquemotion
              </a>
            )}
          </motion.div>

          {/* Affiche */}
          <div className="order-1 lg:order-2 flex justify-center" style={{ perspective: 1200 }}>
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 70, rotateX: 18, rotateZ: -6, scale: 0.88 }}
              whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0, rotateX: 0, rotateZ: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ type: 'spring', stiffness: 70, damping: 14, mass: 0.9 }}
              className="relative w-full max-w-[420px]"
            >
              {/* Flottement continu */}
              <motion.div
                animate={reduce ? undefined : { y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                {/* Confettis autour */}
                {!reduce &&
                  CONFETTIS.map((c, i) => (
                    <motion.span
                      key={i}
                      aria-hidden
                      className="absolute z-20 rounded-[3px]"
                      style={{ left: c.x, top: c.y, width: c.s, height: c.s * 0.6, background: c.c, rotate: c.r }}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      animate={{ y: [0, -10, 0], rotate: [c.r, c.r + 40, c.r] }}
                      transition={{
                        opacity: { delay: 0.5 + c.d * 0.3, duration: 0.4 },
                        scale: { delay: 0.5 + c.d * 0.3, type: 'spring', stiffness: 300, damping: 12 },
                        y: { duration: 3.2 + c.d, repeat: Infinity, ease: 'easeInOut', delay: c.d },
                        rotate: { duration: 4 + c.d, repeat: Infinity, ease: 'easeInOut', delay: c.d },
                      }}
                    />
                  ))}

                <motion.div
                  ref={ref}
                  onPointerMove={onMove}
                  onPointerLeave={onLeave}
                  style={reduce ? undefined : { rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }}
                  className="relative rounded-[26px] p-[2px] overflow-hidden shadow-[0_40px_120px_-30px_rgba(0,178,170,0.45)]"
                >
                  {/* Bordure lumineuse qui tourne */}
                  <div
                    aria-hidden
                    className={`absolute -inset-[60%] ${reduce ? '' : 'animate-[spin_7s_linear_infinite]'}`}
                    style={{ background: 'conic-gradient(from 0deg, #00B2AA, #378ADD, #F5821F, #FFD34D, #00B2AA)' }}
                  />
                  <div className="relative rounded-[24px] overflow-hidden bg-[#17161B]">
                    <img
                      src={AFFICHE}
                      alt="Affiche du jeu concours Graphique & Motion : gagnez votre site web. Lot 1 Création, lot 2 Refonte. Suivez @graphiquemotion, commentez CRÉATION ou REFONTE, identifiez 2 personnes. Jusqu’au 17 décembre 23h59, tirage le 19 décembre."
                      width={1080}
                      height={1350}
                      loading="lazy"
                      decoding="async"
                      className="block w-full h-auto select-none"
                      draggable={false}
                    />
                    {/* Reflet qui suit la souris */}
                    {!reduce && (
                      <motion.div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 mix-blend-soft-light"
                        style={{ background: glare }}
                      />
                    )}
                    {/* Éclat lumineux qui traverse l'affiche */}
                    {!reduce && (
                      <motion.div
                        aria-hidden
                        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2"
                        style={{ background: 'linear-gradient(100deg, transparent, rgba(23,22,27,0.45), transparent)' }}
                        initial={{ x: '0%' }}
                        animate={{ x: ['0%', '400%'] }}
                        transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 4.5, ease: 'easeInOut', delay: 1.2 }}
                      />
                    )}
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
