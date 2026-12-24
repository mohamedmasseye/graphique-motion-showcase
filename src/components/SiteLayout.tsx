import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';

/** Fait apparaître les éléments .up et .st quand ils entrent à l'écran. */
function useApparitions() {
  const { pathname } = useLocation();
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    const voir = () => document.querySelectorAll('.gm .up:not(.seen), .gm .st:not(.seen)').forEach((e) => io.observe(e));
    voir();
    const mo = new MutationObserver(voir); // pages chargées à la demande
    mo.observe(document.getElementById('page')!, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [pathname]);
}

export default function SiteLayout() {
  useApparitions();
  return (
    <div className="gm gm-site">
      <SiteHeader />
      <main id="page" data-page><Outlet /></main>
      <SiteFooter />
    </div>
  );
}
