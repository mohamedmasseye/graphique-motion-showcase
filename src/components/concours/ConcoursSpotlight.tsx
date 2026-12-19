import { Link } from 'react-router-dom';
import { ArrowRight, Trophy } from 'lucide-react';
import { CONCOURS, GAGNANTS, isConcoursVisible } from '@/data/concours';

/** Encart d'accueil : annonce des gagnants, juste sous le hero. */
export default function ConcoursSpotlight() {
  if (!isConcoursVisible()) return null;

  return (
    <section className="relative bg-white py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto rounded-[32px] bg-[#F6F7F9] text-[#17161B] p-8 sm:p-12 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#55545C]">Jeu concours terminé</p>
          <h2 className="mt-3 font-syne font-black tracking-tight text-3xl sm:text-5xl">Félicitations aux gagnants !</h2>
          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {GAGNANTS.map((g) => (
              <div key={g.lot} className="rounded-2xl border-2 p-5" style={{ borderColor: g.couleur }}>
                <Trophy size={22} className="mx-auto" style={{ color: g.couleur }} />
                <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#55545C]">Lot {g.lot}</p>
                <p className="mt-1 font-syne font-black text-lg break-all">@{g.compte}</p>
              </div>
            ))}
          </div>
          <p className="mt-7 text-[#55545C]">Merci pour votre participation. D’autres concours arrivent.</p>
          <Link to={CONCOURS.path} className="mt-6 inline-flex items-center gap-2 bg-brand-teal text-black font-bold py-3.5 px-7 rounded-full text-sm">
            Voir l’annonce <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
