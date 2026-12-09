import React from 'react';
import Guide from './Guide';
import { useLang } from '../lang';
import { href, type RouteKey } from '../routes';

// Índice de comparativas y guías: el pie solo enlaza aquí, para no alargarse con cada página.
const PAGES: { key: RouteKey; en: { title: string; text: string }; es: { title: string; text: string } }[] = [
  { key: 'football', en: { title: 'Stream a football match', text: 'Score and clock on screen from one phone.' }, es: { title: 'Retransmitir un partido de fútbol', text: 'Marcador y reloj en pantalla desde un solo móvil.' } },
  { key: 'basketball', en: { title: 'Stream a basketball game', text: 'Points, team fouls, quarters and a countdown clock.' }, es: { title: 'Retransmitir un partido de baloncesto', text: 'Puntos, faltas de equipo, cuartos y cuenta atrás.' } },
  { key: 'padel', en: { title: 'Stream a padel match', text: 'Points, games and sets counted for you.' }, es: { title: 'Retransmitir un partido de pádel', text: 'Puntos, juegos y sets contados por ti.' } },
  { key: 'prismScoreboard', en: { title: 'Add a scoreboard to PRISM Live Studio', text: 'With overlays.uno or a web widget, and a simpler way.' }, es: { title: 'Añadir un marcador a PRISM Live Studio', text: 'Con overlays.uno o un widget web, y una forma más sencilla.' } },
  { key: 'prism', en: { title: 'Calypso vs PRISM Live Studio', text: 'Side by side for streaming sports from a phone.' }, es: { title: 'Calypso vs PRISM Live Studio', text: 'Cara a cara para retransmitir deporte desde el móvil.' } },
  { key: 'camerafi', en: { title: 'Calypso vs CameraFi Live', text: 'Prices, ads, watermark and sports compared.' }, es: { title: 'Calypso vs CameraFi Live', text: 'Precios, anuncios, marca de agua y deportes, comparados.' } },
];

const TEXT = {
  en: { title: 'Guides', intro: 'How to use Calypso, how to stream your matches from a phone, and how Calypso compares with other streaming apps.', badge: 'New', tut: 'Video tutorials', tutText: 'Learn every part of Calypso in short videos, one minute at a time.' },
  es: { title: 'Guías', intro: 'Cómo usar Calypso, cómo retransmitir tus partidos desde el móvil y cómo se compara Calypso con otras apps de streaming.', badge: 'Nuevo', tut: 'Tutoriales en vídeo', tutText: 'Aprende cada parte de Calypso en vídeos cortos, de uno en uno.' },
};

const Guides = () => {
  const lang = useLang();
  const t = TEXT[lang];
  return (
    <Guide title={t.title} intro={t.intro} campaign="guides">
      <a
        href={href('tutorials', lang)}
        className="mt-10 flex items-center justify-between gap-6 rounded-card border border-brand/40 bg-brand/[0.08] p-6 transition-colors hover:bg-brand/[0.14]"
      >
        <span>
          <span className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-brand-light">{t.badge}</span>
          <span className="mt-1 block font-heading text-xl font-bold text-white">{t.tut}</span>
          <span className="mt-1 block text-fg-muted">{t.tutText}</span>
        </span>
        <span aria-hidden="true" className="font-heading text-2xl text-brand-light">&rarr;</span>
      </a>

      <ul className="mt-6 divide-y divide-white/[0.07] rounded-card border border-white/[0.07]">
        {PAGES.map((page) => (
          <li key={page.key}>
            <a href={href(page.key, lang)} className="block p-5 transition-colors hover:bg-ink-800">
              <span className="font-heading text-lg font-bold text-white">{page[lang].title}</span>
              <span className="mt-1 block text-fg-muted">{page[lang].text}</span>
            </a>
          </li>
        ))}
      </ul>
    </Guide>
  );
};

export default Guides;
