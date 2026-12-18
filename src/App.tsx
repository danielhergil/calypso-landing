import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CameraStory from './components/CameraStory';
import Features from './components/Features';
import Production from './components/Production';
import VideoSection from './components/VideoSection';
import Screenshots from './components/Screenshots';
import Pricing from './components/Pricing';
import Faq from './components/Faq';
import Wishlist from './components/Wishlist';
import Download from './components/Download';
import Footer from './components/Footer';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import VsCameraFi from './components/VsCameraFi';
import VsPrism from './components/VsPrism';
import PrismScoreboard from './components/PrismScoreboard';
import FootballGuide from './components/FootballGuide';
import PadelGuide from './components/PadelGuide';
import BasketballGuide from './components/BasketballGuide';
import Guides from './components/Guides';
import Tutorials from './components/Tutorials';
import Bio from './components/Bio';
import { LangProvider } from './lang';
import { langFromPath, routeFromPath, type RouteKey } from './routes';

// Páginas interiores por clave de ruta; la home se compone aparte.
const PAGES: Record<Exclude<RouteKey, 'home'>, React.ComponentType> = {
  guides: Guides,
  tutorials: Tutorials,
  football: FootballGuide,
  padel: PadelGuide,
  basketball: BasketballGuide,
  prism: VsPrism,
  camerafi: VsCameraFi,
  prismScoreboard: PrismScoreboard,
  privacy: PrivacyPolicy,
  terms: TermsOfService,
  go: Bio,
};

/** `path` solo lo pasa el prerender (en el servidor no hay `window`); en el navegador sale de la URL. */
function App({ path: initialPath }: { path?: string }) {
  const [path, setPath] = useState(initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/'));

  useEffect(() => {
    const syncPath = () => setPath(window.location.pathname);
    window.addEventListener('popstate', syncPath);
    return () => window.removeEventListener('popstate', syncPath);
  }, []);

  const route = routeFromPath(path);
  const lang = route?.lang ?? langFromPath(path);
  const key: RouteKey = route?.key ?? 'home';

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  if (key !== 'home') {
    const Page = PAGES[key];
    return (
      <LangProvider lang={lang} route={key}>
        <div className="min-h-[100dvh] bg-ink-900 text-fg">
          <Page />
          <Footer />
        </div>
      </LangProvider>
    );
  }

  return (
    <LangProvider lang={lang} route="home">
      <div className="min-h-[100dvh] overflow-x-hidden bg-ink-900 text-fg">
        <Header />
        <main id="main-content">
          <Hero />
          <CameraStory />
          <Features />
          <Production />
          <VideoSection />
          <Screenshots />
          <Pricing />
          <Faq />
          <Wishlist />
          <Download />
        </main>
        <Footer />
      </div>
    </LangProvider>
  );
}

export default App;
