/* Rend le texte des pages publiques côté Node, pour scripts/prerender.mjs. */
import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Home from '../src/pages/Home';
import Projects from '../src/pages/Projects';
import Services from '../src/pages/Services';
import ServiceDetail from '../src/pages/ServiceDetail';
import Solutions from '../src/pages/Solutions';
import Tarifs from '../src/pages/Tarifs';
import About from '../src/pages/About';
import Founder from '../src/pages/Founder';
import Process from '../src/pages/Process';
import Blog from '../src/pages/Blog';
import Contact from '../src/pages/Contact';
import Concours from '../src/pages/Concours';
import Reglement from '../src/pages/Reglement';
import Boutique from '../src/pages/Boutique';
import { SITE, titrePage } from '../src/data/content';

export { NAV_STATIQUE, PIED_STATIQUE, SEO_ROUTES } from '../src/data/seoRoutes';

interface Balises { title: string; description: string; image?: string; type?: string; jsonLd?: object | object[] }

export function rendre(path: string): { html: string; head: Balises } {
  let head: Balises | undefined;
  (globalThis as { __gmHead?: (p: Balises) => void }).__gmHead = (p) => { head = p; };
  const html = renderToStaticMarkup(
    <QueryClientProvider client={new QueryClient()}>
      <StaticRouter location={path}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Projects />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/tarifs" element={<Tarifs />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="/a-propos/mohamed-diop" element={<Founder />} />
          <Route path="/processus" element={<Process />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/concours" element={<Concours />} />
          <Route path="/concours/reglement" element={<Reglement />} />
          <Route path="/boutique" element={<Boutique />} />
        </Routes>
      </StaticRouter>
    </QueryClientProvider>,
  );
  if (!head?.title || !head.description) throw new Error(`titre ou description absent : ${path}`);
  return { html, head: { ...head, title: titrePage(head.title), image: head.image || `${SITE.url}/partage-graphique-motion.jpg` } };
}
