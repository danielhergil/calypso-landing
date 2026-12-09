import React from 'react';
import LanguageSwitch from './LanguageSwitch';
import { useLang } from '../lang';
import { href } from '../routes';

const COPY = {
  en: {
    tagline: 'Live sports streaming from your phone. Camera, scoreboard and broadcast in one app.',
    product: 'Product', productLabel: 'Product',
    features: 'Features', pricing: 'Pricing', demo: 'Demo', download: 'Download', guides: 'Guides',
    support: 'Support', supportLabel: 'Support and legal',
    privacy: 'Privacy Policy', terms: 'Terms of Service', manage: 'Manage subscription',
    rights: 'All rights reserved.',
  },
  es: {
    tagline: 'Retransmisión deportiva en directo desde tu móvil. Cámara, marcador y emisión en una sola app.',
    product: 'Producto', productLabel: 'Producto',
    features: 'Funciones', pricing: 'Precios', demo: 'Demo', download: 'Descargar', guides: 'Guías',
    support: 'Ayuda', supportLabel: 'Ayuda y legal',
    privacy: 'Política de privacidad (en inglés)', terms: 'Términos del servicio (en inglés)', manage: 'Gestionar suscripción',
    rights: 'Todos los derechos reservados.',
  },
};

const Footer = () => {
  const lang = useLang();
  const c = COPY[lang];
  const home = href('home', lang);
  const currentYear = new Date().getFullYear();
  const link = 'text-fg-muted transition-colors hover:text-fg';

  return (
    <footer className="border-t border-white/[0.07] bg-ink-900">
      <div className="mx-auto max-w-page px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href={home} className="inline-flex items-center gap-2.5">
              <img src="/shots/logo.png" alt="Calypso" className="h-9 w-9 object-contain" />
              <span className="font-heading text-lg font-bold tracking-tight">Calypso</span>
            </a>
            <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-fg-muted">{c.tagline}</p>
          </div>

          <nav aria-label={c.productLabel}>
            <h2 className="text-sm font-semibold text-fg">{c.product}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href={`${home}#features`} className={link}>{c.features}</a></li>
              <li><a href={`${home}#pricing`} className={link}>{c.pricing}</a></li>
              <li><a href={`${home}#video`} className={link}>{c.demo}</a></li>
              <li><a href={`${home}#download`} className={link}>{c.download}</a></li>
              <li><a href={href('guides', lang)} className={link}>{c.guides}</a></li>
            </ul>
          </nav>

          <nav aria-label={c.supportLabel}>
            <h2 className="text-sm font-semibold text-fg">{c.support}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="mailto:calypso.sport.stream@gmail.com" className={link}>
                  calypso.sport.stream@gmail.com
                </a>
              </li>
              <li><a href={href('privacy', lang)} className={link}>{c.privacy}</a></li>
              <li><a href={href('terms', lang)} className={link}>{c.terms}</a></li>
              <li>
                <a href="https://play.google.com/store/account/subscriptions" target="_blank" rel="noreferrer" className={link}>
                  {c.manage}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-8 text-sm text-fg-faint">
          <p>
            © {currentYear} Calypso Sports Streaming. {c.rights}
          </p>
          <LanguageSwitch />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
