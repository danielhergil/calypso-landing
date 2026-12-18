// Después de `vite build`: escribe la home, las guías, los tutoriales y los textos legales, en inglés y en español,
// como HTML ya renderizado. Los revisores de Google (YouTube API Services) y cualquier crawler sin JavaScript
// (los de las IA tampoco lo ejecutan) veían solo el <div id="root"> vacío de la SPA. El texto sale de los mismos
// componentes que usa el navegador, así que no hay una segunda copia que mantener.
//
// Idiomas: el inglés conserva sus URLs; el español cuelga de /es (ver src/routes.ts). Cada página con versión en los
// dos idiomas lleva <link rel="alternate" hreflang> cruzados y su propia canónica.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// `es: null` = la página solo existe en inglés (textos legales).
// `mustContain` debe aparecer SOLO en ese idioma: si el render cae al inglés por error, el build falla en vez de publicarlo.
const pages = [
  {
    key: 'home',
    en: { mustContain: 'Questions, answered' },
    es: {
      title: 'Calypso: retransmite partidos en directo desde el móvil, con marcador',
      crumb: 'Calypso',
      description: 'Retransmite tu partido desde un móvil: cámara, marcador en directo, repeticiones y gráficos, a YouTube, Facebook, Twitch o RTMP. Gratis para empezar, sin anuncios.',
      mustContain: 'Preguntas frecuentes',
    },
  },
  {
    key: 'guides',
    en: { title: 'Guides', mustContain: 'vs-prism',
      description: 'Guides to stream football, basketball and padel from your phone with a scoreboard, and how Calypso compares with PRISM and CameraFi.' },
    es: { title: 'Guías', mustContain: 'Cómo usar Calypso',
      description: 'Guías para retransmitir fútbol, baloncesto y pádel desde el móvil con marcador, y cómo se compara Calypso con PRISM y CameraFi.' },
  },
  {
    key: 'tutorials',
    en: { title: 'Video tutorials', mustContain: 'one minute at a time',
      description: 'Learn Calypso in short videos: your first stream, teams and lineups, a scoreboard for every sport, match graphics, replays and recording.' },
    es: { title: 'Tutoriales en vídeo', mustContain: 'un minuto cada vez',
      description: 'Aprende Calypso en vídeos cortos: tu primer directo, equipos y alineaciones, un marcador para cada deporte, gráficos del partido, repeticiones y grabación.' },
  },
  { key: 'privacy', en: { title: 'Privacy Policy', mustContain: 'YouTube' }, es: null },
  { key: 'terms', en: { title: 'Terms of Service', mustContain: 'YouTube' }, es: null },
  // Destino del enlace de la bio (TikTok, Instagram): sin prerender Vercel devuelve 404. Va con noindex por cabecera (vercel.json).
  {
    key: 'go',
    en: { title: 'Stream your match live from your phone', mustContain: 'Stream your match live from your phone',
      description: 'Score, clock and replays on screen. Free to start, no ads. Calypso for Android and iPhone.' },
    es: { title: 'Retransmite tu partido en directo desde el móvil', mustContain: 'Retransmite tu partido en directo desde el móvil',
      description: 'Marcador, reloj y repeticiones en pantalla. Gratis para empezar, sin anuncios. Calypso para Android y iPhone.' },
  },
  {
    key: 'camerafi',
    en: { title: 'Calypso vs CameraFi Live', mustContain: 'CameraFi',
      description: 'Calypso vs CameraFi Live for streaming sports from a phone: price to remove the watermark, ads, scoreboards and platforms compared.' },
    es: { title: 'Calypso vs CameraFi Live', mustContain: 'Marca de CameraFi',
      description: 'Calypso vs CameraFi Live para retransmitir deporte desde el móvil: precio para quitar la marca de agua, anuncios, marcadores y plataformas, comparados.' },
  },
  {
    key: 'prism',
    en: { title: 'Calypso vs PRISM Live Studio', mustContain: 'PRISM',
      description: 'Calypso vs PRISM Live Studio for streaming sports from a phone: built-in scoreboard per sport, prices, ads and watermark compared.' },
    es: { title: 'Calypso vs PRISM Live Studio', mustContain: 'Pensada para',
      description: 'Calypso vs PRISM Live Studio para retransmitir deporte desde el móvil: marcador integrado por deporte, precios, anuncios y marca de agua, comparados.' },
  },
  {
    key: 'prismScoreboard',
    en: { title: 'How to add a live scoreboard to PRISM Live Studio', mustContain: 'overlays.uno',
      description: 'Step by step: add a live scoreboard to PRISM Live Studio with overlays.uno or a web widget, and a simpler way to stream matches with the score built in.' },
    es: { title: 'Cómo añadir un marcador en directo a PRISM Live Studio', mustContain: 'Opción 1',
      description: 'Paso a paso: añade un marcador en directo a PRISM Live Studio con overlays.uno o un widget web, y una forma más sencilla de retransmitir partidos con el marcador integrado.' },
  },
  {
    key: 'football',
    en: { title: 'How to live stream a football match from your phone, with a scoreboard', mustContain: 'Football',
      description: 'Stream a football match to YouTube, Facebook or Twitch from one phone, with the score and the clock on screen: what you need, where to put the phone and how to run the scoreboard.' },
    es: { title: 'Cómo retransmitir un partido de fútbol desde el móvil, con marcador', mustContain: 'Qué necesitas',
      description: 'Retransmite un partido de fútbol a YouTube, Facebook o Twitch desde un solo móvil, con el marcador y el reloj en pantalla: qué necesitas, dónde poner el móvil y cómo llevar el marcador.' },
  },
  {
    key: 'padel',
    en: { title: 'How to live stream a padel match from your phone, with a scoreboard', mustContain: 'Padel',
      description: 'Stream a padel match to YouTube, Facebook or Twitch from one phone, with points, games and sets counted for you: what you need, where to put the phone and how to score.' },
    es: { title: 'Cómo retransmitir un partido de pádel desde el móvil, con marcador', mustContain: 'Qué necesitas',
      description: 'Retransmite un partido de pádel a YouTube, Facebook o Twitch desde un solo móvil, con los puntos, los juegos y los sets contados por ti: qué necesitas, dónde poner el móvil y cómo puntuar.' },
  },
  {
    key: 'basketball',
    en: { title: 'How to live stream a basketball game from your phone, with a scoreboard', mustContain: 'Basketball',
      description: 'Stream a basketball game to YouTube, Facebook or Twitch from one phone, with score, quarter, team fouls and a countdown clock on screen: what you need and how to run it.' },
    es: { title: 'Cómo retransmitir un partido de baloncesto desde el móvil, con marcador', mustContain: 'Qué necesitas',
      description: 'Retransmite un partido de baloncesto a YouTube, Facebook o Twitch desde un solo móvil, con marcador, cuarto, faltas de equipo y cuenta atrás en pantalla: qué necesitas y cómo llevarlo.' },
  },
];

const KEYWORDS_ES = 'retransmitir partidos, retransmitir partido en directo, app para retransmitir partidos desde el móvil, marcador en directo, repeticiones, streaming deportivo, directo en YouTube, Twitch, Facebook Live, RTMP, deporte base, calypso app';
const ES_APP_DESC = 'Calypso convierte un móvil en una retransmisión deportiva: cámara, marcador en directo, repeticiones y gráficos del partido, emitidos a YouTube, Facebook, Twitch o cualquier servidor RTMP. Gratis para empezar, sin anuncios.';
const LOCALE = { en: 'en_US', es: 'es_ES' };

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const shell = await readFile('dist/index.html', 'utf8');
  const { ROUTES, SITE } = await vite.ssrLoadModule('/src/routes.ts');
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx');

  const fileFor = (path) => (path === '/' ? 'index.html' : `${path.slice(1)}.html`);
  const attr = (v) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

  for (const page of pages) {
    const hasEs = page.es !== null;
    if (page.es !== null && ROUTES[page.key].es === null) throw new Error(`${page.key}: hay configuración en español pero la ruta no existe en src/routes.ts`);
    if (page.es === null && ROUTES[page.key].es !== null) throw new Error(`${page.key}: ruta en español sin traducir; añade su configuración o quita la ruta de src/routes.ts`);

    for (const lang of ['en', 'es']) {
      const cfg = page[lang];
      if (!cfg) continue;
      const path = ROUTES[page.key][lang];
      const url = `${SITE}${path === '/' ? '/' : path}`;
      const body = renderToStaticMarkup(createElement(App, { path }));
      if (!body.includes(cfg.mustContain)) throw new Error(`${fileFor(path)}: el render no contiene «${cfg.mustContain}»`);

      let html = shell;
      const patchMeta = !(page.key === 'home' && lang === 'en'); // la home en inglés usa tal cual las etiquetas del index.html
      if (patchMeta) {
        const fullTitle = cfg.title && page.key === 'home' ? cfg.title : `${cfg.title} | Calypso`;
        const meta = cfg.description;
        const ogTitle = page.key === 'home' ? 'Calypso: retransmite tu partido. Solo con tu móvil.' : fullTitle;
        html = html
          .replace(/<title>[^<]*<\/title>/, `<title>${attr(fullTitle)}</title>`)
          .replace(/<meta name="title" content="[^"]*"/, `<meta name="title" content="${attr(fullTitle)}"`)
          .replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${url}"`)
          .replace(/<meta name="description" content="[^"]*"/, (m) => (meta ? `<meta name="description" content="${attr(meta)}"` : m))
          .replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${url}"`)
          .replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${attr(ogTitle)}"`)
          .replace(/<meta property="og:description" content="[^"]*"/, (m) => (meta ? `<meta property="og:description" content="${attr(meta)}"` : m))
          .replace(/<meta name="twitter:url" content="[^"]*"/, `<meta name="twitter:url" content="${url}"`)
          .replace(/<meta name="twitter:title" content="[^"]*"/, `<meta name="twitter:title" content="${attr(ogTitle)}"`)
          .replace(/<meta name="twitter:description" content="[^"]*"/, (m) => (meta ? `<meta name="twitter:description" content="${attr(meta)}"` : m));
        if (page.key !== 'home') {
          const crumbs = {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Calypso', item: `${SITE}${ROUTES.home[lang] === '/' ? '/' : ROUTES.home[lang]}` },
              { '@type': 'ListItem', position: 2, name: cfg.title, item: url },
            ],
          };
          html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(crumbs)}</script>\n  </head>`);
        }
      }

      if (lang === 'es') {
        html = html
          .replace('<html lang="en">', '<html lang="es">')
          .replace(/<meta property="og:locale" content="[^"]*"/, `<meta property="og:locale" content="${LOCALE.es}"`)
          .replace(/<meta name="keywords" content="[^"]*"/, `<meta name="keywords" content="${KEYWORDS_ES}"`)
          .replace(/<meta property="og:image:alt" content="[^"]*"/, '<meta property="og:image:alt" content="Calypso: retransmite tu partido desde el móvil"')
          .replace(/<meta name="twitter:image:alt" content="[^"]*"/, '<meta name="twitter:image:alt" content="Calypso: retransmite tu partido desde el móvil"')
          .replace('"inLanguage": "en"', '"inLanguage": "es"')
          .replace(/"description": "Calypso turns one phone[^"]*"/, `"description": "${ES_APP_DESC}"`)
          .replace('href="/shots/app-home.webp"', 'href="/shots/app-home-es.webp"');
        if (!html.includes('<html lang="es">')) throw new Error(`${fileFor(path)}: no se pudo poner lang="es"`);
      }

      if (hasEs) {
        const alt = [
          `<link rel="alternate" hreflang="en" href="${SITE}${ROUTES[page.key].en === '/' ? '/' : ROUTES[page.key].en}" />`,
          `<link rel="alternate" hreflang="es" href="${SITE}${ROUTES[page.key].es}" />`,
          `<link rel="alternate" hreflang="x-default" href="${SITE}${ROUTES[page.key].en === '/' ? '/' : ROUTES[page.key].en}" />`,
        ].join('\n    ');
        html = html.replace('</head>', `${alt}\n  </head>`);
      }

      html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
      const out = `dist/${fileFor(path)}`;
      await mkdir(dirname(out), { recursive: true });
      await writeFile(out, html);
      console.log(`prerender: ${out}`);
    }
  }
} finally {
  await vite.close();
}
