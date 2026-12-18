// Tabla única de rutas: la usan App (cliente), el selector de idioma, los enlaces internos y el prerender.
// El inglés conserva sus URLs de siempre; el español cuelga de /es con slugs en español.
export type Lang = 'en' | 'es';

export const SITE = 'https://www.calypso-app.es';

export type RouteKey =
  | 'home' | 'guides' | 'tutorials' | 'football' | 'padel' | 'basketball'
  | 'prism' | 'camerafi' | 'prismScoreboard' | 'privacy' | 'terms' | 'go';

// es = null: la página solo existe en inglés (los textos legales no se traducen).
export const ROUTES: Record<RouteKey, { en: string; es: string | null }> = {
  home: { en: '/', es: '/es' },
  guides: { en: '/guides', es: '/es/guias' },
  tutorials: { en: '/tutorials', es: '/es/tutoriales' },
  football: { en: '/stream-football-match', es: '/es/retransmitir-partido-futbol' },
  padel: { en: '/stream-padel-match', es: '/es/retransmitir-partido-padel' },
  basketball: { en: '/stream-basketball-game', es: '/es/retransmitir-partido-baloncesto' },
  prism: { en: '/vs-prism', es: '/es/calypso-vs-prism' },
  camerafi: { en: '/vs-camerafi', es: '/es/calypso-vs-camerafi' },
  prismScoreboard: { en: '/prism-scoreboard', es: '/es/marcador-en-prism' },
  privacy: { en: '/privacy', es: null },
  terms: { en: '/terms', es: null },
  go: { en: '/go', es: '/es/go' }, // destino del enlace de la bio (TikTok, Instagram); no se indexa
};

const clean = (path: string) => (path.length > 1 ? path.replace(/\/+$/, '') : path) || '/';

export function langFromPath(path: string): Lang {
  const p = clean(path);
  return p === '/es' || p.startsWith('/es/') ? 'es' : 'en';
}

/** Ruta conocida (y su idioma) para un pathname, o null si no existe. */
export function routeFromPath(path: string): { key: RouteKey; lang: Lang } | null {
  const p = clean(path);
  for (const key of Object.keys(ROUTES) as RouteKey[]) {
    if (ROUTES[key].en === p) return { key, lang: 'en' };
    if (ROUTES[key].es === p) return { key, lang: 'es' };
  }
  return null;
}

/** Enlace interno: si la página no existe en ese idioma (textos legales), enlaza a la versión en inglés. */
export function href(key: RouteKey, lang: Lang): string {
  return ROUTES[key][lang] ?? ROUTES[key].en;
}

export function hasLang(key: RouteKey, lang: Lang): boolean {
  return ROUTES[key][lang] !== null;
}
