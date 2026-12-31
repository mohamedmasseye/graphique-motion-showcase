import { lazy, Suspense, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import SiteLayout from '@/components/SiteLayout';
import Transitions from '@/components/site/Transitions';

/* ── Lazy-loaded page imports ──────────────────────────────────── */
const Home = lazy(() => import('./pages/Home'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Services = lazy(() => import('./pages/Services'));
const Solutions = lazy(() => import('./pages/Solutions'));
const Tarifs = lazy(() => import('./pages/Tarifs'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const About = lazy(() => import('./pages/About'));
const Founder = lazy(() => import('./pages/Founder'));
const Process = lazy(() => import('./pages/Process'));
const Blog = lazy(() => import('./pages/Blog'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Concours = lazy(() => import('./pages/Concours'));
const Reglement = lazy(() => import('./pages/Reglement'));

// Boutique (preserve existing)
const Boutique = lazy(() => import('./pages/Boutique'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Checkout = lazy(() => import('./pages/Checkout'));
const PaymentReturn = lazy(() => import('./pages/PaymentReturn'));

// Admin (preserve existing)
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const AdminProducts = lazy(() => import('./pages/admin/AdminProducts'));
const AdminOrders = lazy(() => import('./pages/admin/AdminOrders'));
const AdminPortfolio = lazy(() => import('./pages/admin/AdminPortfolio'));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'));
const AdminSecurity = lazy(() => import('./pages/admin/AdminSecurity'));
const AdminTirage = lazy(() => import('./pages/admin/AdminTirage'));
const MarketingPlanning = lazy(() => import('./pages/admin/marketing/MarketingPlanning'));
const MarketingAnalytics = lazy(() => import('./pages/admin/marketing/MarketingAnalytics'));
const MarketingRoutine = lazy(() => import('./pages/admin/marketing/MarketingRoutine'));

const queryClient = new QueryClient();

/* ── Le site public est clair ; l'admin reste sombre ───────────── */
function ThemeAdmin() {
  const admin = useLocation().pathname.startsWith('/admin');
  useEffect(() => {
    document.documentElement.classList.toggle('theme-admin', admin);
  }, [admin]);
  return null;
}

/* ── Loading fallback ──────────────────────────────────────────── */
function PageLoader() {
  return (
    <div data-chargement className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-brand-teal border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function AdminLoader() {
  return (
    <div className="min-h-screen bg-[#08080C] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-brand-teal border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

/* ── Auth guard for admin routes ───────────────────────────────── */
function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const [needsCode, setNeedsCode] = useState<boolean | null>(null);

  // Si la double authentification est activée, la session doit être de niveau aal2.
  useEffect(() => {
    if (!user) { setNeedsCode(null); return; }
    supabase.auth.mfa.getAuthenticatorAssuranceLevel().then(({ data }) =>
      setNeedsCode(!!data && data.nextLevel === 'aal2' && data.currentLevel !== 'aal2'));
  }, [user?.id]);

  if (loading || (user && needsCode === null)) return <AdminLoader />;
  if (!user || needsCode) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ThemeAdmin />
        <Transitions />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* ═══ Public site with shared layout ═══ */}
            <Route element={<SiteLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/portfolio" element={<Projects />} />
              <Route path="/portfolio/:slug" element={<ProjectDetail />} />
              <Route path="/realisations" element={<Navigate to="/portfolio" replace />} />
              <Route path="/realisations/:slug" element={<Navigate to="/portfolio" replace />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="/solutions" element={<Solutions />} />
              <Route path="/a-propos" element={<About />} />
              <Route path="/a-propos/mohamed-diop" element={<Founder />} />
              <Route path="/processus" element={<Process />} />
              <Route path="/tarifs" element={<Tarifs />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<Blog />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/concours" element={<Concours />} />
              <Route path="/concours/reglement" element={<Reglement />} />
              <Route path="/boutique" element={<Boutique />} />
              <Route path="/boutique/:slug" element={<ProductDetail />} />
              <Route path="*" element={<NotFound />} />
              <Route path="/reglement" element={<Navigate to="/concours/reglement" replace />} />
            </Route>

            {/* ═══ Paiement (plein écran) ═══ */}
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/paiement" element={<PaymentReturn />} />

            {/* ═══ Admin ═══ */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin"
              element={
                <RequireAuth>
                  <AdminLayout />
                </RequireAuth>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="orders" element={<AdminOrders />} />
              <Route path="portfolio" element={<AdminPortfolio />} />
              <Route path="marketing" element={<MarketingPlanning />} />
              <Route path="marketing/analyses" element={<MarketingAnalytics />} />
              <Route path="marketing/routine" element={<MarketingRoutine />} />
              <Route path="settings" element={<AdminSettings />} />
              <Route path="security" element={<AdminSecurity />} />
              <Route path="tirage" element={<AdminTirage />} />
            </Route>

            {/* 404 */}
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
