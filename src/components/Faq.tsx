import React from 'react';
import { Plus } from 'lucide-react';
import { Reveal } from './ui';
import { useLang } from '../lang';

// One source for the visible answers and the FAQPage JSON-LD, so they can never drift apart.
// Prices mirror Pricing.tsx; keep them in step.
const FAQS: Record<'en' | 'es', { heading: string; items: { q: string; a: string }[] }> = {
  en: {
    heading: 'Questions, answered.',
    items: [
      {
        q: 'What is Calypso?',
        a: 'Calypso is a phone app that turns one phone into a sports broadcast: camera, live scoreboard, replays, match graphics and the stream itself to YouTube, Facebook, Twitch or any RTMP server. It is on Google Play, and on the App Store too.',
      },
      {
        q: 'Can I live stream a match from my phone with a scoreboard?',
        a: 'Yes. Put the phone on the touchline, open the camera screen and run the score and the clock from the same screen; they are drawn over the video as it goes out. You do not need a laptop, a capture card or a second person to run the graphics.',
      },
      {
        q: 'Is there an app that puts the scoreboard on the same phone I film with?',
        a: 'Yes, Calypso does. The scoreboard is built into the camera app: you film and update the score and the clock on one phone, and they are burned into the stream before it is sent to YouTube, Facebook, Twitch or any RTMP server. There is nothing else to install and no browser overlay to set up. Every plan, including Free, has the live scoreboard for football, futsal, basketball, handball, volleyball, tennis, padel and roller hockey.',
      },
      {
        q: 'Is Calypso free?',
        a: 'Yes. The Free plan streams over RTMP/RTMPS with a live scoreboard, built-in overlays, local recording, 2 teams and 1 stream profile, with no ads and no card. It adds a small Calypso watermark. Pro (5,99 € a month or 49,99 € a year) removes the watermark and adds replays, YouTube Live from the app, 1440p and sponsor logos. Max (12,99 € a month or 109,99 € a year) adds a second phone as another camera angle and unlimited teams.',
      },
      {
        q: 'Which platforms can I stream to?',
        a: 'YouTube, Facebook Live and Twitch, plus any server that accepts RTMP or RTMPS. With Pro, YouTube Live can be created and started from the app without copying stream keys.',
      },
      {
        q: 'Which sports does the scoreboard support?',
        a: 'Football, futsal, basketball, handball, volleyball, tennis, padel and roller hockey, each with its own rules: periods, fouls, sets and games are counted for you.',
      },
      {
        q: 'How does Calypso compare with PRISM Live Studio and CameraFi?',
        a: 'Both are general mobile streaming apps. Calypso is built for matches: a scoreboard per sport, teams with badges and lineups, and replays are in the app, with no ads. The detail is on the Calypso vs PRISM and Calypso vs CameraFi pages.',
      },
    ],
  },
  es: {
    heading: 'Preguntas frecuentes.',
    items: [
      {
        q: '¿Qué es Calypso?',
        a: 'Calypso es una app que convierte un móvil en una retransmisión deportiva: cámara, marcador en directo, repeticiones, gráficos del partido y la emisión a YouTube, Facebook, Twitch o cualquier servidor RTMP. Está en Google Play y también en la App Store.',
      },
      {
        q: '¿Puedo retransmitir un partido en directo desde el móvil, con marcador?',
        a: 'Sí. Pon el móvil en la banda, abre la pantalla de cámara y lleva el marcador y el reloj desde esa misma pantalla; se dibujan sobre el vídeo mientras sale. No necesitas portátil, capturadora ni otra persona para los gráficos.',
      },
      {
        q: '¿Hay alguna app que ponga el marcador en el mismo móvil con el que grabo?',
        a: 'Sí, Calypso. El marcador va integrado en la app de cámara: grabas y llevas el marcador y el reloj con un solo móvil, y quedan incrustados en la emisión antes de enviarla a YouTube, Facebook, Twitch o cualquier servidor RTMP. No hay nada más que instalar ni overlay de navegador que configurar. Todos los planes, también el Free, incluyen el marcador en directo para fútbol, fútbol sala, baloncesto, balonmano, voleibol, tenis, pádel y hockey patines.',
      },
      {
        q: '¿Calypso es gratis?',
        a: 'Sí. El plan Free emite por RTMP/RTMPS con marcador en directo, overlays integrados, grabación local, 2 equipos y 1 perfil de emisión, sin anuncios y sin tarjeta. Añade una pequeña marca de agua de Calypso. Pro (5,99 € al mes o 49,99 € al año) quita la marca de agua y añade repeticiones, YouTube Live desde la app, 1440p y logos de patrocinadores. Max (12,99 € al mes o 109,99 € al año) añade un segundo móvil como otro ángulo de cámara y equipos ilimitados.',
      },
      {
        q: '¿A qué plataformas puedo emitir?',
        a: 'A YouTube, Facebook Live y Twitch, y a cualquier servidor que acepte RTMP o RTMPS. Con Pro, YouTube Live se crea y se inicia desde la app sin copiar claves de emisión.',
      },
      {
        q: '¿Qué deportes admite el marcador?',
        a: 'Fútbol, fútbol sala, baloncesto, balonmano, voleibol, tenis, pádel y hockey patines, cada uno con sus reglas: los periodos, las faltas, los sets y los juegos se cuentan solos.',
      },
      {
        q: '¿En qué se diferencia Calypso de PRISM Live Studio y CameraFi?',
        a: 'Las dos son apps de streaming móvil generalistas. Calypso está pensada para partidos: un marcador por deporte, equipos con escudos y alineaciones, y repeticiones dentro de la app, sin anuncios. El detalle está en las páginas Calypso vs PRISM y Calypso vs CameraFi.',
      },
    ],
  },
};

const Faq = () => {
  const { heading, items } = FAQS[useLang()];
  return (
    <section id="faq" className="py-20 lg:py-28" aria-labelledby="faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: items.map(({ q, a }) => ({
              '@type': 'Question',
              name: q,
              acceptedAnswer: { '@type': 'Answer', text: a },
            })),
          }),
        }}
      />
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10">
        <Reveal>
          <h2
            id="faq-heading"
            className="max-w-[18ch] font-heading text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl"
          >
            {heading}
          </h2>
        </Reveal>
        <div className="mt-10 max-w-3xl divide-y divide-white/[0.07] border-y border-white/[0.07]">
          {items.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-heading text-lg font-bold tracking-tight [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus size={20} className="shrink-0 text-brand transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-fg-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
