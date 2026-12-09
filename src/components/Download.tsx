import React from 'react';
import { StoreButtons, Reveal } from './ui';
import { useLang } from '../lang';
import { href } from '../routes';

const COPY = {
  en: { heading: 'Your next match, live.', sub: 'Free on Android and iPhone, no card. Upgrade only when your season needs more streams.', req: 'Android 6.0 and iOS 16 and up. By installing Calypso you accept the', terms: 'terms', and: 'and', privacy: 'privacy policy' },
  es: { heading: 'Tu próximo partido, en directo.', sub: 'Gratis en Android y iPhone, sin tarjeta. Mejora solo cuando tu temporada necesite más emisiones.', req: 'Android 6.0 e iOS 16 o superior. Al instalar Calypso aceptas los', terms: 'términos', and: 'y la', privacy: 'política de privacidad' },
};

const Download = () => {
  const lang = useLang();
  const c = COPY[lang];
  return (
    <section id="download" className="relative overflow-hidden" aria-labelledby="download-heading">
      <img
        src="/shots/cta-floodlights.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-[center_38%]"
      />
      <div className="absolute inset-0 bg-ink-900/42" />
      {/* Keeps the headline above AA contrast where the floodlight is brightest. */}
      <div className="absolute inset-0 bg-[radial-gradient(58%_52%_at_50%_54%,rgba(10,10,12,0.9)_0%,rgba(10,10,12,0.5)_60%,transparent_100%)]" />
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-ink-900 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-ink-900 to-transparent" />

      <div className="relative mx-auto max-w-page px-4 py-28 text-center sm:px-6 lg:px-10 lg:py-40">
        <Reveal>
          <h2
            id="download-heading"
            className="mx-auto max-w-[14ch] font-heading text-4xl font-extrabold leading-[1.0] tracking-[-0.03em] sm:text-6xl lg:text-[5.25rem]"
          >
            {c.heading}
          </h2>
          <p className="mx-auto mt-6 max-w-[44ch] text-lg leading-relaxed text-fg-muted">
            {c.sub}
          </p>
          <div className="mt-9 flex justify-center">
            <StoreButtons campaign="download" />
          </div>
          <p className="mt-6 text-sm text-fg-faint">
            {c.req}{' '}
            <a href={href('terms', lang)} className="underline underline-offset-4 transition-colors hover:text-fg">
              {c.terms}
            </a>{' '}
            {c.and}{' '}
            <a href={href('privacy', lang)} className="underline underline-offset-4 transition-colors hover:text-fg">
              {c.privacy}
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default Download;
