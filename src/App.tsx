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

function App() {
  const [path, setPath] = useState(typeof window !== 'undefined' ? window.location.pathname : '/');

  useEffect(() => {
    const syncPath = () => setPath(window.location.pathname);
    window.addEventListener('popstate', syncPath);
    return () => window.removeEventListener('popstate', syncPath);
  }, []);

  if (path === '/privacy' || path === '/privacy/') {
    return (
      <div className="min-h-[100dvh] bg-ink-900 text-fg">
        <PrivacyPolicy />
        <Footer />
      </div>
    );
  }

  if (path === '/vs-camerafi' || path === '/vs-camerafi/') {
    return (
      <div className="min-h-[100dvh] bg-ink-900 text-fg">
        <VsCameraFi />
        <Footer />
      </div>
    );
  }

  if (path === '/vs-prism' || path === '/vs-prism/') {
    return (
      <div className="min-h-[100dvh] bg-ink-900 text-fg">
        <VsPrism />
        <Footer />
      </div>
    );
  }

  if (path === '/prism-scoreboard' || path === '/prism-scoreboard/') {
    return (
      <div className="min-h-[100dvh] bg-ink-900 text-fg">
        <PrismScoreboard />
        <Footer />
      </div>
    );
  }

  if (path === '/stream-football-match' || path === '/stream-football-match/') {
    return (
      <div className="min-h-[100dvh] bg-ink-900 text-fg">
        <FootballGuide />
        <Footer />
      </div>
    );
  }

  if (path === '/stream-padel-match' || path === '/stream-padel-match/') {
    return (
      <div className="min-h-[100dvh] bg-ink-900 text-fg">
        <PadelGuide />
        <Footer />
      </div>
    );
  }

  if (path === '/stream-basketball-game' || path === '/stream-basketball-game/') {
    return (
      <div className="min-h-[100dvh] bg-ink-900 text-fg">
        <BasketballGuide />
        <Footer />
      </div>
    );
  }

  if (path === '/tutorials' || path === '/tutorials/') {
    return (
      <div className="min-h-[100dvh] bg-ink-900 text-fg">
        <Tutorials />
        <Footer />
      </div>
    );
  }

  if (path === '/guides' || path === '/guides/') {
    return (
      <div className="min-h-[100dvh] bg-ink-900 text-fg">
        <Guides />
        <Footer />
      </div>
    );
  }

  if (path === '/terms' || path === '/terms/') {
    return (
      <div className="min-h-[100dvh] bg-ink-900 text-fg">
        <TermsOfService />
        <Footer />
      </div>
    );
  }

  return (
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
  );
}

export default App;
