import React, { useEffect, useState } from 'react';
import { Play, X } from 'lucide-react';
import { Reveal } from './ui';
import { useLang } from '../lang';

const YOUTUBE_ID = 'dgZtXBVLy1k';

const COPY = {
  en: { heading: 'Three minutes, kickoff to stream.', sub: 'The full run-through: set up the teams, go live, and run the scoreboard from the camera.', play: 'Play the Calypso demo video', alt: 'A phone on a tripod filming a floodlit match from the touchline', dialog: 'Calypso demo video', close: 'Close video', title: 'Calypso demo' },
  es: { heading: 'Tres minutos, del saque al directo.', sub: 'El recorrido completo: prepara los equipos, sal en directo y lleva el marcador desde la cámara.', play: 'Reproducir el vídeo de demostración de Calypso', alt: 'Un móvil en un trípode grabando un partido iluminado desde la banda', dialog: 'Vídeo de demostración de Calypso', close: 'Cerrar vídeo', title: 'Demo de Calypso' },
};

const VideoSection = () => {
  const c = COPY[useLang()];
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen]);

  return (
    <section id="video" className="py-20 lg:py-28" aria-labelledby="video-heading">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10">
        <Reveal>
          <h2
            id="video-heading"
            className="max-w-[18ch] font-heading text-4xl font-extrabold leading-[1.02] tracking-[-0.025em] sm:text-5xl lg:text-6xl"
          >
            {c.heading}
          </h2>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-fg-muted">
            {c.sub}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <button
            onClick={() => setIsOpen(true)}
            aria-label={c.play}
            className="group relative block aspect-video w-full overflow-hidden rounded-card border border-white/[0.07]"
          >
            <img
              src="/shots/demo-stage.webp"
              alt={c.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-ink-900/35 transition-colors duration-300 group-hover:bg-ink-900/20" />
            <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-2xl transition-transform duration-300 group-hover:scale-110 group-active:scale-95">
              <Play size={30} className="ml-1 fill-current" />
            </span>
          </button>
        </Reveal>
      </div>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={c.dialog}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/95 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setIsOpen(false)}
              aria-label={c.close}
              className="absolute -top-12 right-0 rounded-full border border-white/15 p-2 text-fg transition-colors hover:border-brand hover:text-brand-light"
            >
              <X size={20} />
            </button>
            <iframe
              title={c.title}
              src={`https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0`}
              className="aspect-video w-full rounded-card"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default VideoSection;
