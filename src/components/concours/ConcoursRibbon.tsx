import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Gift } from 'lucide-react';
import { CONCOURS, getPhase, isConcoursVisible } from '@/data/concours';
import { phaseLabel } from './ConcoursUI';

/** Bandeau fin au-dessus de la navigation, visible sur tout le site pendant le concours. */
export function useRibbonVisible() {
  const { pathname } = useLocation();
  return isConcoursVisible() && !pathname.startsWith(CONCOURS.path);
}

export default function ConcoursRibbon() {
  const phase = getPhase();
  const { court } = phaseLabel(phase);
  return (
    <Link
      to={CONCOURS.path}
      className="group relative block overflow-hidden border-b border-black/10 bg-brand-teal"
    >
      <div className="relative max-w-7xl mx-auto px-4 h-9 flex items-center justify-center gap-2.5 text-[11.5px] sm:text-xs">
        <Gift size={13} className="text-[#0A0A0F] shrink-0" />
        <span className="font-syne font-bold uppercase tracking-[0.14em] text-[#0A0A0F]">Jeu concours</span>
        <span className="hidden sm:inline text-[#0A0A0F]/60">·</span>
        <span className="hidden sm:inline font-semibold text-[#0A0A0F]">Félicitations aux gagnants</span>
        <span className="hidden md:inline text-[#0A0A0F]/60">·</span>
        <span className="hidden lg:inline text-[#0A0A0F]/80">{court}</span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#0A0A0F] underline underline-offset-2">
          Voir les gagnants
          <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>
    </Link>
  );
}
