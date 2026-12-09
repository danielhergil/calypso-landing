import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { StoreButtons } from './ui';
import LanguageSwitch from './LanguageSwitch';
import { useLang } from '../lang';
import { href } from '../routes';

const COPY = {
  en: { nav: ['Features', 'Pricing', 'Demo', 'Download'], tutorials: 'Tutorials', open: 'Open menu', close: 'Close menu' },
  es: { nav: ['Funciones', 'Precios', 'Demo', 'Descargar'], tutorials: 'Tutoriales', open: 'Abrir menú', close: 'Cerrar menú' },
};
const NAV_IDS = ['features', 'pricing', 'video', 'download'];

const Header = () => {
  const lang = useLang();
  const c = COPY[lang];
  const NAV = NAV_IDS.map((id, i) => ({ id, label: c.nav[i] }));
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  // The hero already carries the download CTA, so the nav only shows its own
  // copy once the hero has scrolled away.
  const [showCta, setShowCta] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => {
    setIsScrolled(y > 24);
    setShowCta(y > 520);
  });

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        isScrolled ? 'bg-ink-900/85 backdrop-blur-xl border-b border-white/[0.07]' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-page items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-10">
        <a href={href('home', lang)} className="flex items-center gap-2.5">
          <img src="/shots/logo.png" alt="Calypso" className="h-9 w-9 object-contain" />
          <span className="font-heading text-lg font-bold tracking-tight text-fg">Calypso</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-sm text-fg-muted transition-colors duration-200 hover:text-fg"
            >
              {item.label}
            </button>
          ))}
          <a href={href('tutorials', lang)} className="text-sm text-fg-muted transition-colors duration-200 hover:text-fg">
            {c.tutorials}
          </a>
          <LanguageSwitch />
          {showCta && <StoreButtons campaign="header" size="md" />}
        </nav>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? c.close : c.open}
          aria-expanded={isMenuOpen}
          className="rounded-full border border-white/15 p-2 text-fg md:hidden"
        >
          {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="border-t border-white/[0.07] bg-ink-900/95 backdrop-blur-xl md:hidden"
        >
          <div className="space-y-1 px-4 py-4">
            {NAV.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full rounded-card px-3 py-3 text-left text-base text-fg-muted hover:bg-white/5 hover:text-fg"
              >
                {item.label}
              </button>
            ))}
            <a
              href={href('tutorials', lang)}
              className="block w-full rounded-card px-3 py-3 text-left text-base text-fg-muted hover:bg-white/5 hover:text-fg"
            >
              {c.tutorials}
            </a>
            <LanguageSwitch className="px-3 py-3 text-base" />
            <StoreButtons campaign="header-menu" size="md" className="mt-2 w-full" />
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Header;
