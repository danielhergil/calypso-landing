import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Reveal } from './ui';
import { useLang } from '../lang';

const SRC = ['/shots/signup.webp', '/shots/scoreboard.webp', '/shots/teams.webp', '/shots/schedule.webp', '/shots/youtube.webp', '/shots/keys.webp'];

const COPY = {
  en: {
    heading: 'Every screen, on the touchline.',
    prev: 'Previous screens',
    next: 'More screens',
    captions: [
      'Sign up free, or continue with Google.',
      'Score, fouls and periods from the camera screen.',
      'Badges, players and lineups per team.',
      'Schedule the broadcast before kickoff.',
      'The YouTube stream starts when the video arrives.',
      'Stream keys created and copied in-app.',
    ],
  },
  es: {
    heading: 'Cada pantalla, en la banda.',
    prev: 'Pantallas anteriores',
    next: 'Más pantallas',
    captions: [
      'Regístrate gratis o continúa con Google.',
      'Marcador, faltas y periodos desde la pantalla de cámara.',
      'Escudos, jugadores y alineaciones por equipo.',
      'Programa la retransmisión antes del saque inicial.',
      'El directo de YouTube empieza cuando llega el vídeo.',
      'Claves de emisión creadas y copiadas desde la app.',
    ],
  },
};

const Screenshots = () => {
  const c = COPY[useLang()];
  const railRef = useRef<HTMLUListElement>(null);

  const scrollRail = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({ left: direction * (rail.clientWidth * 0.8), behavior: 'smooth' });
  };

  return (
    <section id="screenshots" className="overflow-hidden py-20 lg:py-28" aria-labelledby="screenshots-heading">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10">
        <Reveal className="flex items-end justify-between gap-6">
          <h2
            id="screenshots-heading"
            className="max-w-[16ch] font-heading text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl"
          >
            {c.heading}
          </h2>

          <div className="hidden shrink-0 gap-2 sm:flex">
            <button
              onClick={() => scrollRail(-1)}
              aria-label={c.prev}
              className="rounded-full border border-white/15 p-3 text-fg transition-colors hover:border-brand hover:text-brand-light active:translate-y-[1px]"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              onClick={() => scrollRail(1)}
              aria-label={c.next}
              className="rounded-full border border-white/15 p-3 text-fg transition-colors hover:border-brand hover:text-brand-light active:translate-y-[1px]"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <ul
          ref={railRef}
          className="rail mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:px-6 lg:mt-14 lg:px-10"
        >
          {SRC.map((src, i) => (
            <li key={src} className="w-[260px] shrink-0 snap-start sm:w-[300px]">
              <img
                src={src}
                alt={c.captions[i]}
                loading="lazy"
                className="aspect-[9/16] w-full rounded-card border border-white/[0.07] object-cover"
              />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
};

export default Screenshots;
