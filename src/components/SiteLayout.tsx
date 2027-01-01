import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import { apparitions } from '@/lib/apparitions';

function useApparitions() {
  const { pathname } = useLocation();
  useEffect(() => {
    return apparitions(document.getElementById('page')!);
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
