import React from 'react';
import Versus, { Row } from './Versus';
import { useLang } from '../lang';

// Datos de CameraFi: ficha de Google Play y web oficial, consultadas en octubre de 2026
// (docs/CONVERSION_VS_CAMERAFI.md en calypso-rootencoder). Revisar antes de cambiar precios.
const CHECKED = { en: 'October 2026', es: 'octubre de 2026' };

const DATA: Record<'en' | 'es', { rival: string; intro: string; rows: Row[]; why: string[]; when: string[]; footnote: (d: string) => string }> = {
  en: {
    rival: 'CameraFi Live',
    intro: 'Both apps turn a phone into a sports broadcast with a live scoreboard. The difference is what you pay to make it look like your club’s stream, and what you put up with on the free plan.',
    rows: [
      { label: 'Price to remove the watermark', calypso: { text: '5,99 €/month or 49,99 €/year (Pro)', good: true }, rival: { text: '$10.99/month on Android' } },
      { label: 'Ads in the free plan', calypso: { text: 'None', good: true }, rival: { text: 'Yes' } },
      { label: 'Watermark in the free plan', calypso: { text: 'Small Calypso mark' }, rival: { text: 'CameraFi mark' } },
      { label: 'Where you can stream', calypso: { text: 'Any RTMP/RTMPS server: YouTube, Facebook, Twitch and more', good: true }, rival: { text: 'RTMP, SRT, YouTube, Facebook, Twitch', good: true } },
      { label: 'YouTube Live without copying stream keys', calypso: { text: 'Yes, in Pro', good: true }, rival: { text: 'Yes', good: true } },
      { label: 'Replays during the live stream', calypso: { text: 'Yes, in Pro', good: true }, rival: { text: 'Yes', good: true } },
      { label: 'Sport-specific scoreboards', calypso: { text: 'Football, futsal, basketball, handball, volleyball, tennis, padel, roller hockey and a universal score', good: true }, rival: { text: '30+ sports', good: true } },
      { label: 'Phones', calypso: { text: 'Android and iOS', good: true }, rival: { text: 'Android and iOS', good: true } },
    ],
    why: [
      'No ads on the free plan, ever.',
      'Removing the watermark costs about half as much.',
      'TV-style lineup, cover and lower third (Arena and HUD) with your team badges.',
      'Create the YouTube broadcast and go live from the app with one tap.',
    ],
    when: ['You need SRT.', 'Your sport isn’t one of the eight Calypso covers yet.'],
    footnote: (d) => `CameraFi information comes from its public Google Play listing and website, checked in ${d}. Prices can change and vary by country. CameraFi and CameraFi Live are trademarks of their owner; Calypso is not affiliated with them.`,
  },
  es: {
    rival: 'CameraFi Live',
    intro: 'Las dos apps convierten un móvil en una retransmisión deportiva con marcador en directo. La diferencia está en lo que pagas para que parezca la emisión de tu club y en lo que aguantas en el plan gratuito.',
    rows: [
      { label: 'Precio para quitar la marca de agua', calypso: { text: '5,99 €/mes o 49,99 €/año (Pro)', good: true }, rival: { text: '10,99 $/mes en Android' } },
      { label: 'Anuncios en el plan gratuito', calypso: { text: 'Ninguno', good: true }, rival: { text: 'Sí' } },
      { label: 'Marca de agua en el plan gratuito', calypso: { text: 'Pequeña marca de Calypso' }, rival: { text: 'Marca de CameraFi' } },
      { label: 'Dónde puedes emitir', calypso: { text: 'Cualquier servidor RTMP/RTMPS: YouTube, Facebook, Twitch y más', good: true }, rival: { text: 'RTMP, SRT, YouTube, Facebook, Twitch', good: true } },
      { label: 'YouTube Live sin copiar claves de emisión', calypso: { text: 'Sí, en Pro', good: true }, rival: { text: 'Sí', good: true } },
      { label: 'Repeticiones durante el directo', calypso: { text: 'Sí, en Pro', good: true }, rival: { text: 'Sí', good: true } },
      { label: 'Marcadores específicos por deporte', calypso: { text: 'Fútbol, fútbol sala, baloncesto, balonmano, voleibol, tenis, pádel, hockey patines y un marcador universal', good: true }, rival: { text: 'Más de 30 deportes', good: true } },
      { label: 'Móviles', calypso: { text: 'Android y iOS', good: true }, rival: { text: 'Android y iOS', good: true } },
    ],
    why: [
      'Sin anuncios en el plan gratuito, nunca.',
      'Quitar la marca de agua cuesta aproximadamente la mitad.',
      'Alineación, portada y rótulo al estilo televisión (Arena y HUD) con los escudos de tus equipos.',
      'Crea la retransmisión de YouTube y sal en directo desde la app con un toque.',
    ],
    when: ['Necesitas SRT.', 'Tu deporte no es uno de los ocho que Calypso cubre todavía.'],
    footnote: (d) => `La información de CameraFi sale de su ficha pública de Google Play y de su web, consultadas en ${d}. Los precios pueden cambiar y varían según el país. CameraFi y CameraFi Live son marcas de su propietario; Calypso no está afiliada a ellas.`,
  },
};

const VsCameraFi = () => {
  const lang = useLang();
  const d = DATA[lang];
  return (
    <Versus
      rival={d.rival}
      intro={d.intro}
      rows={d.rows}
      whyCalypso={d.why}
      whenRival={d.when}
      campaign="vs-camerafi"
      footnote={d.footnote(CHECKED[lang])}
    />
  );
};

export default VsCameraFi;
