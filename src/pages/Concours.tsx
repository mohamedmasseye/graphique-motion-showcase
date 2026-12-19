import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, Trophy } from 'lucide-react';
import Head from '@/components/Head';
import { CONCOURS, GAGNANTS } from '@/data/concours';

/* Concours terminé : annonce des gagnants.
   La page d’inscription de la 1re édition reste dans l’historique Git. */
export default function Concours() {
  return (
    <>
      <Head
        title="Jeu concours terminé · Les gagnants"
        description="Le jeu concours « Gagnez votre site web » de Graphique & Motion est terminé. Découvrez les gagnants des lots Création et Refonte, tirés au sort en direct le 19 décembre 2026."
      />
      <section className="relative overflow-hidden bg-white text-[#17161B]">
        <div className="pointer-events-none absolute -top-40 -left-32 w-[520px] h-[420px] rounded-full bg-brand-teal/15 blur-[120px]" />
        <div className="pointer-events-none absolute top-60 -right-32 w-[480px] h-[380px] rounded-full bg-brand-orange/15 blur-[120px]" />

        <div className="relative container mx-auto px-4 py-20 md:py-28">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#17161B] text-white text-xs font-bold uppercase tracking-[0.18em]">
              Jeu concours terminé
            </span>
            <h1 className="mt-7 font-syne font-black tracking-tight leading-[0.95] text-[clamp(2.6rem,7vw,5.5rem)]">
              Félicitations aux <span className="text-brand-teal">gagnants !</span>
            </h1>
            <p className="mt-6 text-lg text-[#55545C] leading-relaxed">
              Le tirage au sort a eu lieu en direct le 19 décembre 2026. Merci à toutes et à tous pour votre participation.
            </p>
          </motion.div>

          <div className="mt-14 grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {GAGNANTS.map((g, i) => (
              <motion.article
                key={g.lot}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
                className="rounded-[28px] bg-white border-2 p-8 text-center shadow-[0_24px_60px_-24px_rgba(23,22,27,0.25)]"
                style={{ borderColor: g.couleur }}
              >
                <Trophy size={34} className="mx-auto" style={{ color: g.couleur }} />
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[#55545C]">Lot {g.lot}</p>
                <p className="mt-2 font-syne font-black text-xl sm:text-2xl break-all">@{g.compte}</p>
                <p className="mt-2 text-sm text-[#55545C]">{g.detail}</p>
              </motion.article>
            ))}
          </div>

          <div className="mt-16 max-w-3xl mx-auto rounded-[28px] bg-[#F5F6F8] px-6 py-10 sm:px-12 text-center">
            <h2 className="font-syne font-black text-2xl sm:text-3xl tracking-tight">D’autres concours arrivent.</h2>
            <p className="mt-3 text-[#55545C]">Abonnez-vous à @graphiquemotion pour être informé du prochain.</p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={CONCOURS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-teal text-black font-bold py-3.5 px-7 rounded-full text-sm"
              >
                <Instagram size={17} /> Suivre sur Instagram <ArrowRight size={15} />
              </a>
              <a
                href={CONCOURS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#17161B]/20 font-semibold py-3.5 px-7 rounded-full text-sm hover:bg-white"
              >
                Suivre sur TikTok
              </a>
            </div>
          </div>

          <p className="mt-10 text-center text-sm text-[#55545C]">
            <Link to={CONCOURS.reglementPath} className="underline underline-offset-4">Règlement de la 1re édition</Link>
          </p>
        </div>
      </section>
    </>
  );
}
