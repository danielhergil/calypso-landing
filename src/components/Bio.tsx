import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { AppStoreButton, PhoneFrame, PlayStoreButton, StoreButtons } from './ui';
import { useLang } from '../lang';
import { href } from '../routes';

// Destino del enlace de la bio de TikTok e Instagram: una pantalla, un botón. Sin indexar (ver vercel.json).
const COPY = {
  en: {
    h1: 'Stream your match live from your phone.',
    sub: 'Score, clock and replays on screen. Free to start, no ads.',
    points: ['Live scoreboard and clock for every sport', 'Instant replays during the match', 'Straight to YouTube, Facebook, Twitch or RTMP'],
    shot: '/shots/app-home.webp',
    alt: 'Calypso home screen on a phone',
    more: 'See everything Calypso does',
    free: 'Free on Android and iPhone. Pro and Max are bought inside the app.',
  },
  es: {
    h1: 'Retransmite tu partido en directo desde el móvil.',
    sub: 'Marcador, reloj y repeticiones en pantalla. Gratis para empezar, sin anuncios.',
    points: ['Marcador y reloj en directo para cada deporte', 'Repeticiones instantáneas durante el partido', 'Directo a YouTube, Facebook, Twitch o RTMP'],
    shot: '/shots/app-home-es.webp',
    alt: 'Pantalla de inicio de Calypso en un móvil',
    more: 'Ver todo lo que hace Calypso',
    free: 'Gratis en Android y iPhone. Pro y Max se compran dentro de la app.',
  },
};

type Platform = 'android' | 'ios' | 'other';

const Bio = () => {
  const lang = useLang();
  const c = COPY[lang];
  const [platform, setPlatform] = useState<Platform>('other');

  useEffect(() => {
    const ua = navigator.userAgent;
    setPlatform(/android/i.test(ua) ? 'android' : /iphone|ipad|ipod/i.test(ua) ? 'ios' : 'other');
  }, []);

  return (
    <main id="main-content" className="mx-auto flex max-w-md flex-col items-center px-5 pb-16 pt-8 text-center">
      <a href={href('home', lang)} aria-label="Calypso">
        <img src="/logo_calypso.png" alt="Calypso" className="h-10 w-auto" />
      </a>
      <h1 className="mt-8 font-heading text-[2rem] font-extrabold leading-[1.05] tracking-[-0.02em]">{c.h1}</h1>
      <p className="mt-4 text-lg leading-relaxed text-fg-muted">{c.sub}</p>

      {/* Un solo botón según el móvil; en ordenador, los dos. */}
      <div className="mt-7 flex w-full justify-center">
        {platform === 'android' && <PlayStoreButton campaign="bio" className="w-full" />}
        {platform === 'ios' && <AppStoreButton campaign="bio" className="w-full" />}
        {platform === 'other' && <StoreButtons campaign="bio" className="justify-center" />}
      </div>
      <p className="mt-3 text-sm text-fg-faint">{c.free}</p>

      <ul className="mt-9 w-full space-y-3 text-left">
        {c.points.map((p) => (
          <li key={p} className="flex items-start gap-3 text-fg-muted">
            <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-light" />
            <span>{p}</span>
          </li>
        ))}
      </ul>

      <PhoneFrame src={c.shot} alt={c.alt} className="mt-10 w-56" />

      <a href={href('home', lang)} className="mt-10 font-semibold text-brand-light underline-offset-4 hover:underline">
        {c.more}
      </a>
    </main>
  );
};

export default Bio;
