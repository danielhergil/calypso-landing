import React from 'react';
import Versus, { Row } from './Versus';
import { useLang } from '../lang';

// Datos de PRISM: guía oficial (guide.prismlive.com, «PRISM Plus» y «Using overlays.uno scoreboard»)
// y fichas de las tiendas, consultadas el 20-oct-2026. Revisar antes de cambiar precios.
const CHECKED = { en: 'October 2026', es: 'octubre de 2026' };

const DATA: Record<'en' | 'es', { rival: string; intro: string; rows: Row[]; why: string[]; when: string[]; footnote: (d: string) => string }> = {
  en: {
    rival: 'PRISM Live Studio',
    intro: 'PRISM is an all-round streaming app for games, IRL and VTubing. Calypso does one thing: stream your match from a phone with your sport’s scoreboard already inside, so there is no second account or web widget to set up.',
    rows: [
      { label: 'Made for', calypso: { text: 'Streaming sports matches from the sideline', good: true }, rival: { text: 'Camera, games, screencast, IRL and VTubing', good: true } },
      { label: 'Scoreboard', calypso: { text: 'Built in, one per sport: football, futsal, basketball, handball, volleyball, tennis, padel, roller hockey and a universal score', good: true }, rival: { text: '130+ designs through overlays.uno, a partner service with its own account' } },
      { label: 'Price to remove the watermark', calypso: { text: '5,99 €/month or 49,99 €/year (Pro)', good: true }, rival: { text: '$9.99/month or $79.99/year (Plus)' } },
      { label: 'Ads in the free plan', calypso: { text: 'None', good: true }, rival: { text: 'Yes' } },
      { label: 'Watermark in the free plan', calypso: { text: 'Small Calypso mark' }, rival: { text: 'PRISM watermark and outro' } },
      { label: 'YouTube Live without copying stream keys', calypso: { text: 'Yes, in Pro', good: true }, rival: { text: 'Yes, free', good: true } },
      { label: 'Several platforms at once', calypso: { text: 'One destination per stream' }, rival: { text: 'Up to 6 channels with Plus', good: true } },
      { label: 'Phones', calypso: { text: 'Android and iOS', good: true }, rival: { text: 'Android and iOS', good: true } },
    ],
    why: [
      'The scoreboard is part of the app and knows your sport: tennis and padel count 15-30-40 and tie-breaks by themselves.',
      'Teams with badges, lineups, cover and lower third, ready before kick-off.',
      'Replays of the last play during the live stream (Pro).',
      'No ads on the free plan, and Pro costs less than PRISM Plus.',
    ],
    when: [
      'You stream to several platforms at the same time.',
      'You stream games, IRL or as a VTuber, not matches.',
      'You want YouTube without stream keys on a free plan.',
    ],
    footnote: (d) => `PRISM information comes from its official guide (guide.prismlive.com) and store listings, checked in ${d}. Prices are in US dollars, can change and vary by country. PRISM Live Studio is a trademark of NAVER Corp.; Calypso is not affiliated with it. overlays.uno is a trademark of its owner.`,
  },
  es: {
    rival: 'PRISM Live Studio',
    intro: 'PRISM es una app de streaming generalista para juegos, IRL y VTubing. Calypso hace una sola cosa: retransmitir tu partido desde el móvil con el marcador de tu deporte ya dentro, sin segunda cuenta ni widget web que configurar.',
    rows: [
      { label: 'Pensada para', calypso: { text: 'Retransmitir partidos desde la banda', good: true }, rival: { text: 'Cámara, juegos, screencast, IRL y VTubing', good: true } },
      { label: 'Marcador', calypso: { text: 'Integrado, uno por deporte: fútbol, fútbol sala, baloncesto, balonmano, voleibol, tenis, pádel, hockey patines y un marcador universal', good: true }, rival: { text: 'Más de 130 diseños mediante overlays.uno, un servicio asociado con su propia cuenta' } },
      { label: 'Precio para quitar la marca de agua', calypso: { text: '5,99 €/mes o 49,99 €/año (Pro)', good: true }, rival: { text: '9,99 $/mes o 79,99 $/año (Plus)' } },
      { label: 'Anuncios en el plan gratuito', calypso: { text: 'Ninguno', good: true }, rival: { text: 'Sí' } },
      { label: 'Marca de agua en el plan gratuito', calypso: { text: 'Pequeña marca de Calypso' }, rival: { text: 'Marca de agua y cierre de PRISM' } },
      { label: 'YouTube Live sin copiar claves de emisión', calypso: { text: 'Sí, en Pro', good: true }, rival: { text: 'Sí, gratis', good: true } },
      { label: 'Varias plataformas a la vez', calypso: { text: 'Un destino por emisión' }, rival: { text: 'Hasta 6 canales con Plus', good: true } },
      { label: 'Móviles', calypso: { text: 'Android y iOS', good: true }, rival: { text: 'Android y iOS', good: true } },
    ],
    why: [
      'El marcador forma parte de la app y conoce tu deporte: el tenis y el pádel cuentan 15-30-40 y los tie-breaks solos.',
      'Equipos con escudos, alineaciones, portada y rótulo, listos antes del saque inicial.',
      'Repeticiones de la última jugada durante el directo (Pro).',
      'Sin anuncios en el plan gratuito, y Pro cuesta menos que PRISM Plus.',
    ],
    when: [
      'Emites a varias plataformas a la vez.',
      'Retransmites juegos, IRL o como VTuber, no partidos.',
      'Quieres YouTube sin claves de emisión en un plan gratuito.',
    ],
    footnote: (d) => `La información de PRISM sale de su guía oficial (guide.prismlive.com) y de las fichas de las tiendas, consultadas en ${d}. Los precios están en dólares estadounidenses, pueden cambiar y varían según el país. PRISM Live Studio es marca de NAVER Corp.; Calypso no está afiliada a ella. overlays.uno es marca de su propietario.`,
  },
};

const VsPrism = () => {
  const lang = useLang();
  const d = DATA[lang];
  return (
    <Versus
      rival={d.rival}
      intro={d.intro}
      rows={d.rows}
      whyCalypso={d.why}
      whenRival={d.when}
      campaign="vs-prism"
      footnote={d.footnote(CHECKED[lang])}
    />
  );
};

export default VsPrism;
